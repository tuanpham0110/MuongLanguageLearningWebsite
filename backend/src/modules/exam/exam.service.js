import crypto from 'node:crypto';
import jwt from 'jsonwebtoken';
import { env } from '../../config/env.js';
import { conflict, notFound } from '../../lib/errors.js';
import { prisma } from '../../lib/prisma.js';
import { getContent } from '../content/content.service.js';
import { findLesson, lessonItemIds, statuses } from '../learning/rules.js';
import { addToReview, loadState } from '../learning/state.js';
import { learnerTransaction } from '../learning/transaction.js';
import { PAPER_COUNT, SECTIONS, SKILLS, describePaper, gradeQuestion, paperLevel, paperQuestions } from './papers.js';

const ISSUER = 'muonglab-exam';
const HISTORY = 50;
const expired = (message = 'Đề đã hết hạn. Hãy bắt đầu đề mới.') => conflict(message, { code: 'exam-expired' });

const toSummary = (a) => ({
    id: a.id,
    key: a.key,
    level: paperLevel(a.key),
    title: a.title,
    at: a.createdAt.getTime(),
    score: a.score,
    passed: a.passed,
    correct: a.correct,
    total: a.total,
    durationSec: a.durationSec,
    sections: a.sections,
});
const toResult = (a, C) => ({ ...toSummary(a), threshold: C.PASS_THRESHOLD, results: a.results, reviewAdded: a.results.filter((r) => r.review).length });
const isFull = (sections) => SKILLS.every((s) => sections.some((x) => (x.key ?? x) === s));

/** Exercises of the lessons this learner has opened: "word:pa" → { itemId, lessonId }. */
async function reviewableEntries(C, userId) {
    const status = statuses(C, await loadState(userId, prisma, { journeyOnly: true }));
    const map = new Map();
    for (const id of Object.keys(status)) {
        if (status[id] !== 'done' && status[id] !== 'current') continue;
        for (const itemId of lessonItemIds(findLesson(C, id).lesson)) {
            const save = C.ITEMS[itemId]?.save;
            const entry = save && `${save.type}:${save.ref}`;
            if (entry && !map.has(entry)) map.set(entry, { itemId, lessonId: Number(id) });
        }
    }
    return map;
}

export const examService = {
    /** The catalogue. `best` only looks at full papers: one easy part must not count as the paper. */
    async list(userId) {
        const [C, attempts] = await Promise.all([
            getContent(),
            prisma.examAttempt.findMany({ where: { userId }, select: { key: true, score: true, passed: true, sections: true } }),
        ]);
        const stats = new Map();
        for (const a of attempts) {
            if (!isFull(a.sections)) continue;
            const s = stats.get(a.key) ?? { best: 0, passed: false, attempts: 0 };
            stats.set(a.key, { best: Math.max(s.best, a.score ?? 0), passed: s.passed || a.passed, attempts: s.attempts + 1 });
        }
        return Array.from({ length: PAPER_COUNT }, (_, i) => describePaper(C, i + 1))
            .filter((p) => p.questions)
            .map((p) => ({ ...p, best: null, passed: false, attempts: 0, ...stats.get(p.key) }));
    },

    async history(userId) {
        const rows = await prisma.examAttempt.findMany({ where: { userId }, orderBy: { createdAt: 'desc' }, take: HISTORY, omit: { results: true } });
        return rows.map(toSummary);
    },

    async result(userId, id) {
        const row = await prisma.examAttempt.findFirst({ where: { id, userId } });
        if (!row) throw notFound('Không tìm thấy bài luyện.');
        return toResult(row, await getContent());
    },

    /** The questions plus a signed list of their ids. Nothing is stored until the paper is submitted. */
    async start(userId, key, sections) {
        const C = await getContent();
        const parts = SECTIONS.filter((s) => sections.includes(s));
        const questions = paperQuestions(C, key, parts);
        if (!questions.length) throw conflict('Đề này chưa có phần bạn chọn.', { code: 'exam-empty' });
        const { title, minutes } = describePaper(C, key);
        const token = jwt.sign({ typ: 'exam', sub: userId, key: String(key), title, at: Date.now(), q: questions.map((q) => q.id) }, env.JWT_SECRET, {
            issuer: ISSUER,
            jwtid: crypto.randomUUID(),
            expiresIn: '7d', // a paused paper can be continued for a week
            algorithm: 'HS256',
        });
        return { key: String(key), title, level: paperLevel(key), minutes, sections: parts, questions, token };
    },

    async submit(userId, token, answers, durationSec) {
        let paper;
        try {
            paper = jwt.verify(token, env.JWT_SECRET, { issuer: ISSUER, algorithms: ['HS256'] });
        } catch {
            throw expired();
        }
        if (paper.typ !== 'exam' || paper.sub !== userId) throw expired('Đề không thuộc tài khoản này.');
        const C = await getContent();
        const before = await prisma.examAttempt.findFirst({ where: { id: paper.jti, userId } });
        if (before) return toResult(before, C);

        const graded = paper.q.map((id) => gradeQuestion(C, id, Object.hasOwn(answers, id) ? answers[id] : null));
        if (graded.some((r) => !r)) throw expired('Học liệu đã thay đổi. Hãy bắt đầu đề mới.');

        const reviewable = await reviewableEntries(C, userId);
        const results = graded.map((r) => {
            const card = !r.self && !r.correct ? reviewable.get(r.entry) : null;
            return card ? { ...r, review: card.itemId } : r;
        });
        const scored = results.filter((r) => !r.self);
        const correct = scored.filter((r) => r.correct).length;
        const score = scored.length ? Math.round((correct / scored.length) * 100) : null;
        const sections = SECTIONS.map((key) => {
            const rows = results.filter((r) => r.section === key);
            const self = key === 'speak' ? { self: true, practiced: rows.filter((r) => r.given).length } : {};
            return { key, total: rows.length, correct: rows.filter((r) => r.correct).length, ...self };
        }).filter((s) => s.total);

        const elapsed = Math.max(0, Math.round((Date.now() - paper.at) / 1000));
        const row = await learnerTransaction(userId, async (tx) => {
            const saved = await tx.examAttempt.findFirst({ where: { id: paper.jti, userId } });
            if (saved) return saved;
            const cards = new Map(results.filter((r) => r.review).map((r) => [r.review, reviewable.get(r.entry).lessonId]));
            for (const [itemId, lessonId] of cards) await addToReview(tx, userId, { itemId, part: C.ITEMS[itemId].part, lessonId });
            return tx.examAttempt.create({
                data: {
                    id: paper.jti,
                    userId,
                    key: paper.key,
                    title: paper.title,
                    score,
                    passed: isFull(sections) && score != null && score >= C.PASS_THRESHOLD,
                    correct,
                    total: scored.length,
                    // The client knows about pauses, but cannot claim more time than has passed.
                    durationSec: Math.min(elapsed, durationSec ?? elapsed),
                    sections,
                    results,
                },
            });
        });
        return toResult(row, C);
    },
};

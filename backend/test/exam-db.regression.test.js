/** Opt-in database checks for practice papers (RUN_DB_TESTS=true + TEST_DATABASE_URL ending in _test). */
import { after, before, test } from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';

const dedicated = (value) => {
    try {
        return /(?:^|[_-])test$/i.test(new URL(value).pathname.slice(1));
    } catch {
        return false;
    }
};

if (process.env.RUN_DB_TESTS !== 'true' || !dedicated(process.env.TEST_DATABASE_URL)) {
    test('exam database checks require explicit opt-in and a dedicated *_test DB', { skip: true }, () => {});
} else {
    process.env.NODE_ENV = 'test';
    process.env.DATABASE_URL = process.env.TEST_DATABASE_URL;
    process.env.JWT_SECRET = crypto.randomBytes(48).toString('hex');
    const { prisma } = await import('../src/lib/prisma.js');
    const { examService } = await import('../src/modules/exam/exam.service.js');
    const { SECTIONS, gradeQuestion } = await import('../src/modules/exam/papers.js');
    const { getContent } = await import('../src/modules/content/content.service.js');
    const users = [];

    before(async () => {
        for (const name of ['Người học', 'Người khác']) {
            users.push((await prisma.user.create({ data: { email: `exam-${crypto.randomUUID()}@test.local`, name, passwordHash: 'no-login', verified: true } })).id);
        }
    });
    after(async () => {
        await prisma.user.deleteMany({ where: { id: { in: users } } });
        await prisma.$disconnect();
    });

    const answersFor = async (questions) => {
        const C = await getContent();
        return Object.fromEntries(questions.filter((q) => q.kind !== 'pairs').map((q) => {
            if (q.kind === 'speak') return [q.id, 'good'];
            const { answer } = gradeQuestion(C, q.id, null);
            return [q.id, q.kind === 'order' ? q.item.tokens.sort((a, b) => answer.indexOf(a) - answer.indexOf(b)) : answer];
        }));
    };

    test('a full paper is graded once, stored, and listed as the best result', async () => {
        const paper = await examService.start(users[0], 1, SECTIONS.slice(0, 4));
        const answers = await answersFor(paper.questions);
        const [a, b] = await Promise.all([examService.submit(users[0], paper.token, answers, 30), examService.submit(users[0], paper.token, {}, 30)]);
        assert.equal(a.id, b.id);
        assert.equal(a.score, b.score);
        assert.equal(await prisma.examAttempt.count({ where: { userId: users[0] } }), 1);
        assert.equal((await examService.list(users[0]))[0].attempts, 1);
        assert.equal((await examService.history(users[0]))[0].id, a.id);
        assert.equal('results' in (await examService.history(users[0]))[0], false);
    });

    test('one easy part does not count as the whole paper', async () => {
        const paper = await examService.start(users[0], 2, ['speak']);
        const r = await examService.submit(users[0], paper.token, await answersFor(paper.questions));
        assert.deepEqual([r.score, r.passed], [null, false]);
        assert.equal((await examService.list(users[0]))[1].attempts, 0);
    });

    test('papers and results stay with their owner', async () => {
        const paper = await examService.start(users[0], 1, ['read']);
        await assert.rejects(examService.submit(users[1], paper.token, {}), { status: 409 });
        const [mine] = await examService.history(users[0]);
        await assert.rejects(examService.result(users[1], mine.id), { status: 404 });
    });

    test('a wrong answer on an opened lesson becomes a review card', async () => {
        const paper = await examService.start(users[1], 1, SECTIONS);
        const r = await examService.submit(users[1], paper.token, {});
        const cards = await prisma.reviewCard.count({ where: { userId: users[1] } });
        assert.equal(cards, new Set(r.results.filter((x) => x.review).map((x) => x.review)).size);
        assert.equal(r.correct, 0);
    });
}

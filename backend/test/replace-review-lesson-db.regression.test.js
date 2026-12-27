import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { VERIFIED_SENTENCES, WORD_GROUPS, verifiedLessons } from '../prisma/data/verified-content.js';

const roles = verifiedLessons().at(-1);

test('the role-switch lesson has 10 answerable questions that each save a verified word', () => {
    const words = new Map(WORD_GROUPS.flatMap((g) => g.words).map((w) => [w.id, w.word]));
    assert.equal(roles.title, 'Đổi vai trong giao tiếp gia đình');
    assert.equal(roles.items.length, 10);
    for (const item of roles.items) {
        assert.equal(words.get(item.save.ref), item.answer);
        for (const option of item.options) assert.ok([...words.values()].includes(option), option);
    }
});

const dedicated = (value) => {
    try {
        return /(?:^|[_-])test$/i.test(new URL(value).pathname.slice(1));
    } catch {
        return false;
    }
};
if (process.env.RUN_DB_TESTS === 'true' && dedicated(process.env.TEST_DATABASE_URL)) {
    process.env.NODE_ENV = 'test';
    process.env.DATABASE_URL = process.env.TEST_DATABASE_URL;
    process.env.JWT_SECRET = crypto.randomBytes(48).toString('hex');
    const { prisma } = await import('../src/lib/prisma.js');
    const { OLD_TITLE, replaceReviewLesson } = await import('../prisma/replace-review-lesson.js');
    after(() => prisma.$disconnect());

    test('PostgreSQL: replacing the lesson keeps its id, learner results and old exercises, and runs once', async () => {
        const undo = new Error('rollback');
        await assert.rejects(prisma.$transaction(async (tx) => {
            // The database as it was before the update.
            const { id, position } = await tx.lesson.findFirstOrThrow({ where: { stageId: 2, title: { in: [OLD_TITLE, roles.title] } } });
            const oldIds = [...WORD_GROUPS.map((g) => `${g.words[0].id}-meaning`), ...VERIFIED_SENTENCES.map((s) => `${s.id}-order`)];
            await tx.item.deleteMany({ where: { id: { in: roles.items.map((i) => i.id) } } });
            await tx.lessonItem.deleteMany({ where: { lessonId: id } });
            await tx.lessonItem.createMany({ data: oldIds.map((itemId, i) => ({ lessonId: id, itemId, part: 'build', position: i })) });
            await tx.lesson.update({ where: { id }, data: { title: OLD_TITLE } });

            const users = [];
            for (const name of ['finished', 'half-way']) {
                users.push((await tx.user.create({ data: { email: `${name}-${crypto.randomUUID()}@test.local`, name, passwordHash: 'test-fixture-no-login', verified: true } })).id);
            }
            const [finished, halfWay] = users;
            await tx.lessonProgress.create({ data: { userId: finished, lessonId: id, best: 92, passed: true, attempts: 3, lastAt: new Date() } });
            await tx.attempt.create({ data: { userId: finished, lessonId: id, stageId: 2, title: OLD_TITLE, score: 92, passed: true, parts: {}, durationSec: 60 } });
            await tx.reviewCard.create({ data: { userId: finished, itemId: oldIds[0], part: 'build', lessonId: id } });
            await tx.lessonSession.create({ data: { userId: halfWay, lessonId: id, step: 5, answers: { [oldIds[0]]: { correct: true, response: 'x', attempts: 1 } } } });
            const learner = async () => ({
                progress: await tx.lessonProgress.findMany({ where: { userId: { in: users } } }),
                attempts: await tx.attempt.findMany({ where: { userId: { in: users } } }),
                cards: await tx.reviewCard.findMany({ where: { userId: { in: users } } }),
            });
            const before = await learner();

            const db = { $transaction: (work) => work(tx) };
            const result = await replaceReviewLesson(db);
            assert.equal(result.replaced, true);
            assert.equal(result.lessonId, id);
            const lesson = await tx.lesson.findUniqueOrThrow({ where: { id }, include: { items: { orderBy: { position: 'asc' } } } });
            assert.equal(lesson.title, roles.title);
            assert.equal(lesson.position, position);
            assert.deepEqual(lesson.goals, roles.goals);
            assert.deepEqual(lesson.items.map((l) => l.itemId), roles.items.map((i) => i.id));
            assert.deepEqual(await learner(), before);
            assert.equal(await tx.item.count({ where: { id: { in: oldIds } } }), oldIds.length);
            assert.equal((await tx.lessonSession.findUniqueOrThrow({ where: { userId_lessonId: { userId: halfWay, lessonId: id } } })).step, 0);

            // Later deploys leave administrator edits alone.
            await tx.lesson.update({ where: { id }, data: { minutes: 12 } });
            assert.deepEqual(await replaceReviewLesson(db), { replaced: false });
            assert.equal((await tx.lesson.findUniqueOrThrow({ where: { id } })).minutes, 12);
            throw undo;
        }, { timeout: 30_000 }), undo);
    });
}

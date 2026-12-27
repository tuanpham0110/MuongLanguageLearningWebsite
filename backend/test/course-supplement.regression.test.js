import { after, test } from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';
import { ITEMS, STAGES } from '../prisma/data/content.js';
import { SUPPLEMENT_ITEMS, SUPPLEMENT_LESSONS } from '../prisma/data/course-supplement.js';
import { TEXTBOOK_SENTENCES, TEXTBOOK_SOURCE, TEXTBOOK_WORDS } from '../prisma/data/textbook-entries.js';

test('every supplement lesson targets an empty lesson of the starting course and is answerable', () => {
    for (const lesson of SUPPLEMENT_LESSONS) {
        const target = STAGES.find((s) => s.id === lesson.stageId).lessons.find((l) => l.title === lesson.title);
        assert.ok(target && !target.published && !target.parts, lesson.title);
        for (const [part, ids] of Object.entries(lesson.parts)) {
            for (const id of ids) {
                const item = SUPPLEMENT_ITEMS[id] ?? ITEMS[id];
                assert.equal(item?.part, part, id);
                if (item.options) assert.equal(item.options.filter((o) => o === item.answer).length, 1, id);
                if (item.options) assert.equal(new Set(item.options).size, item.options.length, id);
            }
        }
    }
});

test('textbook entries name their source and have unique ids', () => {
    const all = [...TEXTBOOK_WORDS, ...TEXTBOOK_SENTENCES];
    assert.equal(new Set(all.map((e) => e.id)).size, all.length);
    assert.ok(TEXTBOOK_SOURCE.source && TEXTBOOK_SOURCE.dialect);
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
    const { installCourseSupplement } = await import('../prisma/import-course-supplement.js');
    after(() => prisma.$disconnect());

    // Runs the import inside a transaction that is always rolled back.
    const dryRun = async (prepare, check) => {
        const undo = new Error('rollback');
        await assert.rejects(prisma.$transaction(async (tx) => {
            await tx.handbookArticle.deleteMany({ where: { id: 'sources-gt-phu-tho-v1' } });
            await tx.vocabulary.deleteMany({ where: { pending: true } });
            await tx.sentence.deleteMany({ where: { pending: true } });
            for (const { stageId, title } of SUPPLEMENT_LESSONS) {
                const lesson = await tx.lesson.findFirstOrThrow({ where: { stageId, title } });
                await tx.lessonItem.deleteMany({ where: { lessonId: lesson.id } });
                await tx.lesson.update({ where: { id: lesson.id }, data: { published: false } });
            }
            await prepare(tx);
            const db = { $transaction: (work) => work(tx) };
            await check(tx, await installCourseSupplement(db), db);
            throw undo;
        }, { timeout: 30_000 }), undo);
    };

    test('the supplement fills empty lessons once and keeps the stage review last', () => dryRun(async () => {}, async (tx, result, db) => {
        assert.equal(result.lessonIds.length, SUPPLEMENT_LESSONS.length);
        assert.equal(await tx.lesson.count({ where: { published: false } }), 0);
        const stage2 = await tx.lesson.findMany({ where: { stageId: 2 }, orderBy: { position: 'asc' } });
        assert.equal(stage2.at(-1).title, 'Ôn tập chặng 2');
        assert.equal(await tx.vocabulary.count({ where: { pending: true } }), TEXTBOOK_WORDS.length);
        assert.equal((await installCourseSupplement(db)).installed, false);
    }));

    test('lessons an admin renamed, wrote or published are left alone', () => dryRun(async (tx) => {
        const [renamed, written] = await Promise.all(SUPPLEMENT_LESSONS.slice(0, 2).map(({ stageId, title }) => tx.lesson.findFirst({ where: { stageId, title } })));
        await tx.lesson.update({ where: { id: renamed.id }, data: { title: 'Tên do quản trị viên đặt' } });
        await tx.lessonItem.create({ data: { lessonId: written.id, itemId: 'l1-ep-em', part: 'listen', position: 0 } });
    }, async (tx, result) => {
        assert.equal(result.lessonIds.length, SUPPLEMENT_LESSONS.length - 2);
        assert.equal(await tx.lesson.count({ where: { published: false } }), 2);
    }));
} else test('supplement import checks require RUN_DB_TESTS and a dedicated *_test DB', { skip: true }, () => {});

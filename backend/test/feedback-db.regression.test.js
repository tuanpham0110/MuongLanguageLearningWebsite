/** Opt-in database checks for feedback and saved articles (RUN_DB_TESTS=true + TEST_DATABASE_URL ending in _test). */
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
    test('feedback database checks require explicit opt-in and a dedicated *_test DB', { skip: true }, () => {});
} else {
    process.env.NODE_ENV = 'test';
    process.env.DATABASE_URL = process.env.TEST_DATABASE_URL;
    process.env.JWT_SECRET = crypto.randomBytes(48).toString('hex');
    const { prisma } = await import('../src/lib/prisma.js');
    const { feedbackService } = await import('../src/modules/feedback/feedback.service.js');
    const { savedArticlesService } = await import('../src/modules/articles/articles.service.js');
    const { PUBLIC_KNOWLEDGE_ARTICLES } = await import('../src/modules/content/public-resources.js');
    let author, reader;

    before(async () => {
        const create = (name) => prisma.user.create({ data: { email: `feedback-${crypto.randomUUID()}@test.local`, name, passwordHash: 'no-login', verified: true } });
        [author, reader] = (await Promise.all([create('Tác giả'), create('Người đọc')])).map((u) => u.id);
    });
    after(async () => {
        await prisma.user.deleteMany({ where: { id: { in: [author, reader] } } });
        await prisma.$disconnect();
    });

    test('feedback stays private until approved and returns to moderation when edited', async () => {
        const visible = async () => (await feedbackService.list(reader)).items.some((f) => f.name === 'Tác giả');
        await feedbackService.save(author, { rating: 5, body: 'Bài học ngắn và dễ nhớ.' });
        assert.equal(await visible(), false);
        const entry = (await feedbackService.adminList()).find((f) => f.user.id === author);
        await feedbackService.setStatus(entry.id, 'approved', entry.at);
        assert.equal(await visible(), true);
        await feedbackService.save(author, { rating: 1, body: 'Nội dung đã sửa sau khi duyệt.' });
        assert.equal(await visible(), false);
        await assert.rejects(feedbackService.setStatus(entry.id, 'approved', entry.at), { status: 404 });
    });

    test('saved articles are idempotent, per learner, and must exist', async () => {
        const { id } = PUBLIC_KNOWLEDGE_ARTICLES[0];
        await savedArticlesService.save(author, id);
        assert.deepEqual(await savedArticlesService.save(author, id), [id]);
        assert.deepEqual(await savedArticlesService.list(reader), []);
        await assert.rejects(savedArticlesService.save(author, 'khong-co'), { status: 404 });
        assert.deepEqual(await savedArticlesService.remove(author, id), []);
    });
}

import { notFound } from '../../lib/errors.js';
import { prisma } from '../../lib/prisma.js';
import { getContent } from '../content/content.service.js';
import { publicHandbook } from '../content/public-resources.js';

const articleIds = async () => new Set(publicHandbook(await getContent()).articles.map((a) => a.id));

/** Every call returns the saved ids, newest first, without articles that were withdrawn since. */
export const savedArticlesService = {
    async list(userId) {
        const [ids, rows] = await Promise.all([
            articleIds(),
            prisma.savedArticle.findMany({ where: { userId }, orderBy: [{ savedAt: 'desc' }, { articleId: 'asc' }] }),
        ]);
        return rows.map((r) => r.articleId).filter((id) => ids.has(id));
    },
    async save(userId, articleId) {
        if (!(await articleIds()).has(articleId)) throw notFound('Không tìm thấy bài viết.');
        await prisma.savedArticle.upsert({ where: { userId_articleId: { userId, articleId } }, create: { userId, articleId }, update: {} });
        return this.list(userId);
    },
    async remove(userId, articleId) {
        await prisma.savedArticle.deleteMany({ where: { userId, articleId } });
        return this.list(userId);
    },
};

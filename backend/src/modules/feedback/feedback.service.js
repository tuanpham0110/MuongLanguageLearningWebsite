import { notFound } from '../../lib/errors.js';
import { prisma } from '../../lib/prisma.js';

const PUBLIC_LIMIT = 12;
const newest = [{ updatedAt: 'desc' }, { id: 'desc' }];
const own = (f) => (f ? { rating: f.rating, body: f.body, status: f.status, at: f.updatedAt.getTime() } : null);

export const feedbackService = {
    /** Approved feedback, the average rating, and the learner's own entry whatever its status. */
    async list(userId) {
        const [rows, stats, mine] = await Promise.all([
            prisma.feedback.findMany({ where: { status: 'approved' }, orderBy: newest, take: PUBLIC_LIMIT, include: { user: { select: { name: true } } } }),
            prisma.feedback.aggregate({ where: { status: 'approved' }, _avg: { rating: true }, _count: { _all: true } }),
            prisma.feedback.findUnique({ where: { userId } }),
        ]);
        return {
            total: stats._count._all,
            average: stats._avg.rating == null ? null : Math.round(stats._avg.rating * 10) / 10,
            items: rows.map((f) => ({ id: f.id, name: f.user.name, rating: f.rating, body: f.body, at: f.updatedAt.getTime(), mine: f.userId === userId })),
            mine: own(mine),
        };
    },

    /** An edited entry goes back to moderation. */
    async save(userId, { rating, body }) {
        const data = { rating, body, status: 'pending' };
        return own(await prisma.feedback.upsert({ where: { userId }, create: { userId, ...data }, update: data }));
    },

    async remove(userId) {
        await prisma.feedback.deleteMany({ where: { userId } });
        return { ok: true };
    },

    async adminList() {
        const rows = await prisma.feedback.findMany({ orderBy: newest, take: 200, include: { user: { select: { id: true, name: true, email: true } } } });
        return rows.map((f) => ({ id: f.id, rating: f.rating, body: f.body, status: f.status, at: f.updatedAt.getTime(), user: f.user }));
    },

    /** `at` is the version the admin read: text edited in the meantime must be read again first. */
    async setStatus(id, status, at) {
        const updatedAt = new Date(at);
        const { count } = await prisma.feedback.updateMany({ where: { id, updatedAt }, data: { status, updatedAt } });
        if (!count) throw notFound('Góp ý này vừa được người học sửa hoặc xoá. Hãy tải lại danh sách.');
        return { ok: true };
    },
};

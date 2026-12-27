import { prisma } from '../../lib/prisma.js';
import { notFound } from '../../lib/errors.js';
import { ms } from '../../lib/time.js';
import { getContent } from '../content/content.service.js';
import { allEntries, lessonLookup } from '../content/dictionary.js';

const toEntry = (n) => ({
    id: n.entryId,
    favorite: n.favorite,
    savedAt: ms(n.savedAt),
    reviews: n.reviews,
    known: n.known ?? undefined,
    lastReviewAt: ms(n.lastReviewAt) ?? undefined,
});

export const notebookService = {
    async catalog(userId) {
        const [C, rows] = await Promise.all([getContent(), prisma.notebookEntry.findMany({ where: { userId } })]);
        const saved = new Map(rows.map((r) => [r.entryId, r]));
        return allEntries(C, { pending: true }).map((e) => ({ ...e, saved: saved.has(e.id), favorite: !!saved.get(e.id)?.favorite }));
    },

    async list(userId) {
        const [C, rows] = await Promise.all([getContent(), prisma.notebookEntry.findMany({ where: { userId }, orderBy: { savedAt: 'desc' } })]);
        const cat = new Map(allEntries(C, { pending: true }).map((e) => [e.id, e]));
        const lessonOf = lessonLookup(C);
        return rows.filter((r) => cat.has(r.entryId)).map((r) => ({ ...cat.get(r.entryId), lesson: lessonOf(cat.get(r.entryId)), ...toEntry(r) }));
    },

    /**
     * Verified words/sentences for the practice modes, with how much each one needs practice:
     * `weak` adds the wrong answers on exercises that teach it (review cards still open count double)
     * and the flashcards the learner marked "Chưa nhớ". No answer key is involved: these are the same
     * public word lists as the handbook. `unmastered` marks what is still open in either place.
     */
    async practice(userId) {
        const [C, cards, notes] = await Promise.all([
            getContent(),
            prisma.reviewCard.findMany({ where: { userId }, select: { itemId: true, wrong: true, mastered: true } }),
            prisma.notebookEntry.findMany({ where: { userId, known: false }, select: { entryId: true } }),
        ]);
        const weak = new Map();
        const unmastered = new Set();
        const bump = (key, n) => weak.set(key, (weak.get(key) ?? 0) + n);
        for (const c of cards) {
            const save = C.ITEMS[c.itemId]?.save;
            if (!save) continue;
            bump(`${save.type}:${save.ref}`, c.wrong + (c.mastered ? 0 : c.wrong));
            if (!c.mastered) unmastered.add(`${save.type}:${save.ref}`);
        }
        for (const n of notes) {
            bump(n.entryId, 1);
            unmastered.add(n.entryId);
        }
        return allEntries(C).map((e) => ({ ...e, weak: weak.get(e.id) ?? 0, unmastered: unmastered.has(e.id) }));
    },

    async save(userId, { type, ref }) {
        const C = await getContent();
        const entryId = `${type}:${ref}`;
        if (!allEntries(C, { pending: true }).some((e) => e.id === entryId)) throw notFound('Không tìm thấy mục cần lưu.');
        const row = await prisma.notebookEntry.upsert({
            where: { userId_entryId: { userId, entryId } },
            update: {},
            create: { userId, entryId },
        });
        return toEntry(row);
    },

    async remove(userId, entryId) {
        await prisma.notebookEntry.deleteMany({ where: { userId, entryId } });
        return true;
    },

    async toggleFavorite(userId, entryId) {
        const row = await prisma.notebookEntry.findUnique({ where: { userId_entryId: { userId, entryId } } });
        if (!row) throw notFound('Mục này chưa có trong sổ tay.');
        const updated = await prisma.notebookEntry.update({ where: { userId_entryId: { userId, entryId } }, data: { favorite: !row.favorite } });
        return toEntry(updated);
    },

    async markCard(userId, entryId, known) {
        const row = await prisma.notebookEntry.findUnique({ where: { userId_entryId: { userId, entryId } } });
        if (!row) return null;
        const updated = await prisma.notebookEntry.update({
            where: { userId_entryId: { userId, entryId } },
            data: { reviews: { increment: 1 }, known, lastReviewAt: new Date() },
        });
        return toEntry(updated);
    },
};

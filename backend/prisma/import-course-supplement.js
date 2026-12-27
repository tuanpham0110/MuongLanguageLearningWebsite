import { HANDBOOK } from './data/content.js';
import { SUPPLEMENT_ITEMS, SUPPLEMENT_LESSONS } from './data/course-supplement.js';
import { TEXTBOOK_ARTICLE, TEXTBOOK_PACK_ID, TEXTBOOK_SENTENCES, TEXTBOOK_SOURCE, TEXTBOOK_WORDS } from './data/textbook-entries.js';

const STAGE_REVIEW = 'Ôn tập chặng 2';
/** Short starter guides now covered by the sourced articles in public-articles.js. */
const SUPERSEDED = ['bat-dau', 'shadowing', 'phat-am', 'tu-vung', 'mau-cau'];
const PARTS = ['listen', 'build', 'shadow'];

/**
 * Fills the lessons that were announced without exercises and adds the unconfirmed textbook entries.
 * Runs once, in one transaction; the (draft) textbook article is the receipt. A lesson is only
 * filled while it is unpublished, empty and still carries its original title, so nothing an admin
 * wrote, published or renamed is touched, and learner history is never changed.
 */
export async function installCourseSupplement(db) {
    return db.$transaction(async (tx) => {
        await tx.$executeRaw`SELECT pg_advisory_xact_lock(741920261115::bigint)`;
        if (await tx.handbookArticle.findUnique({ where: { id: TEXTBOOK_PACK_ID } })) return { installed: false, pack: TEXTBOOK_PACK_ID };

        const lessons = await tx.lesson.findMany({ include: { items: { select: { itemId: true } } }, orderBy: { position: 'asc' } });
        const known = new Set((await tx.item.findMany({ select: { id: true } })).map((i) => i.id));
        const filled = [];
        for (const supplement of SUPPLEMENT_LESSONS) {
            const lesson = lessons.find((l) => l.stageId === supplement.stageId && l.title === supplement.title);
            if (!lesson || lesson.published || lesson.items.length) continue;
            const ids = PARTS.flatMap((part) => supplement.parts[part]);
            // An exercise an admin deleted from the original course is not brought back.
            if (ids.some((id) => !known.has(id) && !SUPPLEMENT_ITEMS[id])) continue;
            const missing = ids.filter((id) => !known.has(id));
            await tx.item.createMany({
                data: missing.map((id) => {
                    const { part, kind, answer, explain, translation, ...data } = SUPPLEMENT_ITEMS[id];
                    return { id, part, kind, data, answer: answer ?? undefined, explain: explain ?? null, translation: translation ?? null };
                }),
            });
            missing.forEach((id) => known.add(id));
            await tx.lessonItem.createMany({ data: PARTS.flatMap((part) => supplement.parts[part].map((itemId, position) => ({ lessonId: lesson.id, itemId, part, position }))) });
            await tx.lesson.update({ where: { id: lesson.id }, data: { published: true, goals: supplement.goals } });
            filled.push(lesson.id);
        }

        // The stage review belongs after the lessons it reviews.
        const review = lessons.find((l) => l.stageId === 2 && l.title === STAGE_REVIEW);
        const last = Math.max(...lessons.filter((l) => l.stageId === 2).map((l) => l.position));
        if (review && filled.includes(review.id) && review.position < last) await tx.lesson.update({ where: { id: review.id }, data: { position: last + 1 } });

        const next = async (model) => ((await model.aggregate({ _max: { position: true } }))._max.position ?? -1) + 1;
        const [word, sentence, article] = [await next(tx.vocabulary), await next(tx.sentence), await next(tx.handbookArticle)];
        await tx.vocabulary.createMany({ data: TEXTBOOK_WORDS.map((w, i) => ({ ...w, ...TEXTBOOK_SOURCE, pending: true, position: word + i })) });
        await tx.sentence.createMany({ data: TEXTBOOK_SENTENCES.map((s, i) => ({ ...s, ...TEXTBOOK_SOURCE, pending: true, position: sentence + i })) });
        await tx.handbookArticle.create({ data: { ...TEXTBOOK_ARTICLE, position: article } });

        for (const { id, title } of HANDBOOK.filter((a) => SUPERSEDED.includes(a.id))) await tx.handbookArticle.updateMany({ where: { id, title }, data: { draft: true } });
        return { installed: true, pack: TEXTBOOK_PACK_ID, lessonIds: filled, words: TEXTBOOK_WORDS.length, sentences: TEXTBOOK_SENTENCES.length };
    }, { maxWait: 10_000, timeout: 30_000 });
}

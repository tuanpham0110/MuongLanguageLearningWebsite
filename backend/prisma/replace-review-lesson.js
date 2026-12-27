import { verifiedLessons } from './data/verified-content.js';

export const OLD_TITLE = 'Ôn tập: xưng hô và gia đình theo tư liệu';

/**
 * Turns the family review lesson of an existing database into "Đổi vai trong giao tiếp gia đình".
 *
 * The lesson keeps its id, so scores, completion, attempts and unlocked lessons stay as they are.
 * The old exercises belong to the earlier lessons and are only unlinked, never deleted: review
 * cards keep working. A lesson that was left half-way restarts at the first question, because its
 * answers were for other questions. Once the title has changed there is nothing left to do, so
 * later deploys never overwrite what an administrator edits.
 */
export async function replaceReviewLesson(db) {
    return db.$transaction(async (tx) => {
        await tx.$executeRaw`SELECT pg_advisory_xact_lock(741920261115::bigint)`;
        const lesson = await tx.lesson.findFirst({ where: { stageId: 2, title: OLD_TITLE } });
        if (!lesson) return { replaced: false };

        const { title, minutes, goals, items } = verifiedLessons().find((l) => l.key === 'doi-vai');
        await tx.item.createMany({
            data: items.map(({ id, part, kind, answer, explain, ...data }) => ({ id, part, kind, answer, explain, data })),
        });
        await tx.lessonItem.deleteMany({ where: { lessonId: lesson.id } });
        await tx.lessonItem.createMany({ data: items.map(({ id, part }, position) => ({ lessonId: lesson.id, itemId: id, part, position })) });
        await tx.lesson.update({ where: { id: lesson.id }, data: { title, minutes, goals } });
        const { count } = await tx.lessonSession.updateMany({ where: { lessonId: lesson.id }, data: { step: 0 } });
        return { replaced: true, lessonId: lesson.id, title, exercises: items.length, restarted: count };
    }, { maxWait: 10_000, timeout: 30_000 });
}

/** Numbers behind the practice history page. Days are whole days in the learner's own time zone. */
import { PARTS } from './parts.js';

export const DAY = 86400000;
export function dayOf(at) {
    const date = new Date(at);
    return Date.UTC(date.getFullYear(), date.getMonth(), date.getDate()) / DAY;
}
export const dayLabel = (day) => new Date(day * DAY).toLocaleDateString('vi-VN', { timeZone: 'UTC', day: '2-digit', month: '2-digit' });

export const MODES = ['Cả đề', 'Đề mix', 'Một kỹ năng'];
export const modeOf = (sections) => (sections.length === PARTS.length ? MODES[0] : sections.length === 1 ? MODES[2] : MODES[1]);

/** Speaking is self-assessed: it has its own rate over the rated sentences and is left out of the total. */
export function scoreOf(sections, part = '') {
    const rows = sections.filter((s) => (part ? s.key === part : !s.self));
    const total = rows.reduce((sum, s) => sum + (s.self ? s.practiced : s.total), 0);
    const correct = rows.reduce((sum, s) => sum + s.correct, 0);
    return { total, correct, percent: total ? Math.round((correct * 100) / total) : null };
}

/** One point per day with graded answers, oldest first. */
export function pointsOf(sessions, part = '') {
    const days = new Map();
    for (const { day, sections } of sessions) days.set(day, [...(days.get(day) ?? []), ...sections]);
    return [...days]
        .map(([day, sections]) => ({ day, ...scoreOf(sections, part) }))
        .filter((p) => p.total)
        .sort((a, b) => a.day - b.day);
}

export function trendOf(points) {
    if (!points.length) return 'Chưa luyện';
    if (points.length === 1) return 'Mới có 1 ngày';
    const change = points.at(-1).percent - points[0].percent;
    return change ? `${change > 0 ? '↑' : '↓'} ${Math.abs(change)} điểm %` : 'Không đổi';
}

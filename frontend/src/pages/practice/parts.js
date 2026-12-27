/** Shared by the Luyện đề pages. */
export const PART_LABELS = { listen: 'Nghe', speak: 'Nói', read: 'Đọc', write: 'Viết', vocab: 'Từ vựng', grammar: 'Ngữ pháp' };
export const PARTS = Object.keys(PART_LABELS);
export const PART_ICONS = { listen: 'headphones', speak: 'mic', read: 'book-text', write: 'pencil', vocab: 'translate', grammar: 'puzzle' };
/** Hardest first, the order of the catalogue. */
export const LEVELS = ['Nâng cao', 'Trung bình', 'Cơ bản'];

export const partList = (parts) => parts.map((part) => PART_LABELS[part]).join(', ');
export const coverOf = (key) => `/assets/exams/paper-${String(key).padStart(2, '0')}.webp`;

/** Parts asked for in the address: ?mix=read,write or a former ?tab= link. */
export function partsFromParams(params) {
    const tab = params.get('tab') ?? '';
    const asked = params.get('mix') || (['cards', 'weak', 'drills', 'quiz'].includes(tab) ? 'vocab' : tab);
    const parts = PARTS.filter((part) => asked.split(',').includes(part));
    return parts.length ? parts : PARTS;
}

/** The latest attempt at a paper with exactly these parts. */
export const lastAttempt = (history, key, parts) =>
    history.find((a) => a.key === key && a.sections.length === parts.length && a.sections.every((s) => parts.includes(s.key)));

/* The unfinished paper stays on this device until it is handed in. */
const storageKey = (userId) => `muonglab.exam.${userId}`;
export function readRun(userId) {
    try {
        const run = JSON.parse(localStorage.getItem(storageKey(userId)));
        return run?.token && run.questions?.[run.index] ? run : null;
    } catch {
        return null;
    }
}
export function writeRun(userId, run) {
    try {
        if (run) localStorage.setItem(storageKey(userId), JSON.stringify(run));
        else localStorage.removeItem(storageKey(userId));
        return true;
    } catch {
        return false;
    }
}
/** Time spent on the paper without the pauses. */
export const elapsedMs = (run, now = Date.now()) => (run.elapsed ?? 0) + (run.started ? now - run.started : 0);

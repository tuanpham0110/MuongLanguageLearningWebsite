/**
 * Ôn tập – quick review by skill. Pure functions: which entries fit the chosen setup, how a
 * question is built and how answers move a session forward. Nothing here touches the DOM.
 */
import { normalizeAnswer } from '../../utils/learning.js';

/** Order of the cards on the page. `key` also picks the skill badge and the exercise. */
export const SKILLS = [
    { key: 'vocab', title: 'Từ vựng', desc: 'Học thêm từ mới', task: 'Từ này có nghĩa là gì?', hint: 'Chọn một đáp án.' },
    { key: 'grammar', title: 'Ngữ pháp', desc: 'Ghép từ thành câu', task: 'Ghép các cụm từ thành câu' },
    {
        key: 'listen',
        title: 'Nghe',
        desc: 'Nghe và nhận biết từ',
        task: 'Nghe âm thanh và chọn đáp án đúng',
        hint: 'Bấm nút phát để nghe lại.',
    },
    { key: 'speak', title: 'Nói', desc: 'Nhại theo câu mẫu', task: 'Nghe và nhắc lại theo mẫu', hint: 'Đọc to rồi tự đánh giá.' },
    { key: 'read', title: 'Đọc', desc: 'Đọc hiểu câu ngắn', task: 'Chọn nghĩa phù hợp', hint: 'Đọc và chọn một đáp án.' },
    {
        key: 'write',
        title: 'Viết',
        desc: 'Viết từ và câu',
        task: 'Viết từ tiếng Mường tương ứng',
        hint: 'Nhập câu trả lời vào ô bên dưới.',
    },
];
export const skillOf = (key) => SKILLS.find((s) => s.key === key) ?? SKILLS[0];

export const ALL_TOPICS = 'Tất cả chủ đề';
export const TOPICS = [ALL_TOPICS, 'Gia đình', 'Số đếm', 'Đại từ và xưng hô', 'Thiên nhiên', 'Vật nuôi', 'Hỏi han'];
const FAMILY = ['Ông bà và bố mẹ', 'Anh chị em', 'Họ hàng', 'Con và cháu', 'Câu mẫu gia đình'];
const PRONOUNS = ['Đại từ', 'Xưng hô'];
export const topicOf = (entry) =>
    FAMILY.includes(entry.topic) ? 'Gia đình' : PRONOUNS.includes(entry.topic) ? 'Đại từ và xưng hô' : entry.topic;

export const SCOPES = [
    { key: 'suggested', title: 'Đề xuất cho bạn', hint: 'Ưu tiên kiến thức đã học và các câu bạn hay nhầm.' },
    { key: 'learned', title: 'Đã học', hint: 'Chỉ ôn nội dung trong các bài bạn đã học.' },
    { key: 'weak', title: 'Chưa nhớ', hint: 'Luyện lại những câu sai và từ chưa nhớ.' },
    { key: 'extend', title: 'Mở rộng', hint: 'Làm quen với từ mới trước khi thực hành.' },
];
export const LEVELS = ['Cơ bản', 'Trung bình', 'Nâng cao'];
export const COUNTS = [5, 10, 15];
export const DEFAULT_SETUP = { skill: 'vocab', scope: 'suggested', topic: ALL_TOPICS, level: 0, lesson: 0, count: 5 };
export const minutesFor = (count) => Math.ceil(count * 0.55);

/** How an answered question counts: right at once, right after a hint, or still to review. */
export const FIRST_TRY = 0;
export const AFTER_HINT = 1;
export const TO_REVIEW = 2;

/** Entries a session can use. Unconfirmed ones are never tested. */
export const usableEntries = (catalog) => catalog.filter((e) => !e.pending && e.text && e.meaning);

/** The latest session decides; without one, the server's list of words still open does. */
export function isMissed(entry, { recent = [], weak = new Set() }) {
    for (const session of recent) {
        const item = session.items.find((i) => i.id === entry.id);
        if (item) return item.status !== FIRST_TRY;
    }
    return weak.has(entry.id);
}

/** Ids of the entries that fit the setup, best ones first. */
export function poolFor(entries, setup, { learned = new Set(), recent = [], weak = new Set() } = {}) {
    const { skill, scope, topic, level, lesson } = setup;
    const missed = (e) => isMissed(e, { recent, weak });
    let pool = entries.filter(
        (e) =>
            (skill === 'grammar' ? e.type === 'sentence' && chunksOf(e).length > 1 : skill === 'vocab' ? e.type !== 'sentence' : true) &&
            (topic === ALL_TOPICS || topicOf(e) === topic) &&
            (scope !== 'learned' || (learned.has(e.lessonId) && (!lesson || lesson === e.lessonId))) &&
            (scope !== 'weak' || missed(e))
    );
    if (scope === 'extend') {
        pool.sort((a, b) => a.text.length - b.text.length);
        if (level === 1) {
            const third = Math.floor(pool.length / 3);
            pool = [...pool.slice(third), ...pool.slice(0, third)];
        } else if (level === 2) pool.reverse();
    }
    if (scope === 'suggested') {
        pool.sort((a, b) => Number(missed(b)) - Number(missed(a)) || Number(learned.has(b.lessonId)) - Number(learned.has(a.lessonId)));
    }
    if (skill === 'read' && scope !== 'weak') pool.sort((a, b) => Number(b.type === 'sentence') - Number(a.type === 'sentence'));
    return pool.map((e) => e.id);
}

/* ───────────── Questions ───────────── */
const hash = (text) => {
    let h = 2166136261;
    for (let i = 0; i < text.length; i++) h = Math.imul(h ^ text.charCodeAt(i), 16777619);
    return h >>> 0;
};
/** The same order every time for the same seed, so a paused question looks the same afterwards. */
const seeded = (list, seed, key = (x) => x) => [...list].sort((a, b) => hash(seed + key(a)) - hash(seed + key(b)));

/** Four meanings: the right one plus others of the same kind. */
export function optionsFor(entries, entry) {
    const others = entries.filter(
        (e) => normalizeAnswer(e.meaning) !== normalizeAnswer(entry.meaning) && normalizeAnswer(e.text) !== normalizeAnswer(entry.text)
    );
    const sameKind = seeded(others, entry.id, (e) => e.id).sort((a, b) => Number(b.type === entry.type) - Number(a.type === entry.type));
    const wrong = [...new Set(sameKind.map((e) => e.meaning))].slice(0, 3);
    return seeded([entry.meaning, ...wrong], `options:${entry.id}`);
}

/** Phrases that belong together stay one piece. */
const CHUNKS = { 's-con-cui': ['Nhà ja', 'chiếm từ', 'con cúi', 'chẵng?'] };
export function chunksOf(entry) {
    const parts = CHUNKS[entry.ref];
    return parts?.join(' ') === entry.text ? parts : entry.text.split(/\s+/).filter(Boolean);
}
/** Pieces of the sentence as indexes into `chunksOf`, never already in the right order. */
export function tilesFor(entry) {
    const n = chunksOf(entry).length;
    return Array.from({ length: n }, (_, i) => (i + (n > 2 ? 2 : 1)) % n);
}

/** `response` is the chosen meaning, the typed text or the ordered tile positions. */
export function isCorrect(entries, entry, skill, response) {
    if (skill === 'grammar') {
        const chunks = chunksOf(entry);
        const tiles = tilesFor(entry);
        return (response ?? []).map((i) => chunks[tiles[i]]).join(' ') === chunks.join(' ');
    }
    if (skill === 'write') {
        // Two words with the same meaning are both right.
        const given = normalizeAnswer(response);
        return entries.some((e) => normalizeAnswer(e.meaning) === normalizeAnswer(entry.meaning) && normalizeAnswer(e.text) === given);
    }
    return response === entry.meaning;
}
export const hasResponse = (entry, skill, response) =>
    skill === 'grammar' ? response?.length === chunksOf(entry).length : typeof response === 'string' && response.trim() !== '';

/* ───────────── Session ─────────────
 * stage: learn → question → correct | wrong → (question) → correct | explain
 */
const newStep = (session) => ({
    stage: session.scope === 'extend' && !session.retry ? 'learn' : 'question',
    response: null,
    mistake: false,
});

export function createSession(setup, queue, { retry = false } = {}) {
    const session = { ...setup, retry, queue, index: 0, steps: [] };
    return { ...session, steps: [newStep(session)] };
}
export const currentStep = (session) => session.steps[session.index];
export const patchStep = (session, patch) => ({
    ...session,
    steps: session.steps.map((s, i) => (i === session.index ? { ...s, ...patch } : s)),
});

/** Records an answer. A sentence is explained at once, everything else gets a second try. */
export function answerStep(session, correct) {
    const { mistake } = currentStep(session);
    if (correct) return patchStep(session, { stage: 'correct' });
    return patchStep(session, { stage: mistake || session.skill === 'grammar' ? 'explain' : 'wrong', mistake: true });
}

const statusOf = (step) =>
    step.stage === 'explain' || step.stage === 'wrong' || step.again ? TO_REVIEW : step.mistake ? AFTER_HINT : FIRST_TRY;
export const isLast = (session) => session.index + 1 === session.queue.length;

export function nextStep(session, patch = {}) {
    const moved = patchStep(session, patch);
    const index = session.index + 1;
    return { ...moved, index, steps: moved.steps[index] ? moved.steps : [...moved.steps, newStep(moved)] };
}
export const previousStep = (session) => (session.index ? { ...session, index: session.index - 1 } : session);

/** The finished session as it is kept in the history. */
export function finishSession(session, patch = {}) {
    const { queue, steps, skill, topic } = patchStep(session, patch);
    return { at: Date.now(), skill, topic, items: queue.map((id, i) => ({ id, status: statusOf(steps[i]) })) };
}
export const sessionTitle = ({ skill, topic }) => `${skillOf(skill).title} · ${topic}`;
export const toReview = (record) => record.items.filter((i) => i.status === TO_REVIEW).map((i) => i.id);

/* ───────────── Storage (this device only) ───────────── */
const HISTORY = 50;
const storageKey = (userId) => `muonglab.review.${userId}`;

/** Drops a paused session whose entries were removed from the course since. */
export function readBoard(userId, entries) {
    try {
        const { recent, active } = JSON.parse(localStorage.getItem(storageKey(userId))) ?? {};
        const known = new Set(entries.map((e) => e.id));
        const usable = active?.queue?.length && active.steps?.[active.index] && active.queue.every((id) => known.has(id));
        return { recent: Array.isArray(recent) ? recent : [], active: usable ? active : null };
    } catch {
        return { recent: [], active: null };
    }
}
export function writeBoard(userId, { recent, active }) {
    try {
        localStorage.setItem(storageKey(userId), JSON.stringify({ recent: recent.slice(0, HISTORY), active }));
        return true;
    } catch {
        return false;
    }
}

/**
 * Practice papers (Luyện đề) – pure functions, no database access.
 *
 * Twenty papers in three levels are built from the verified words and sentences. A paper is
 * deterministic for a given content, so the server can grade it from the question ids alone:
 * answers never have to be sent to (or trusted from) the browser.
 *
 * A question id is `<form>:<entry>`, e.g. `write:word:pa`. Vocabulary and grammar questions are
 * prefixed with their section (`vocab:read:word:pa`), the matching exercise is `pairs:<paper>`.
 */
import { bareText } from '../content/dictionary.js';
import { seededRandom, shuffled } from '../learning/rules.js';

/** Skills of a full paper, in display order. */
export const SKILLS = ['listen', 'speak', 'read', 'write'];
/** Optional parts a learner can add to any paper. */
export const EXTRAS = ['vocab', 'grammar'];
export const SECTIONS = [...SKILLS, ...EXTRAS];
export const PAPER_COUNT = 20;
const OPTIONS = 4;

const LEVELS = [
    { key: 'basic', title: 'Cơ bản', to: 7, perSkill: 4, minutes: 12, extras: 2, audience: 'Người mới học, từ và cụm từ ngắn' },
    { key: 'medium', title: 'Trung bình', to: 14, perSkill: 5, minutes: 16, extras: 3, audience: 'Người đã xong chặng 1, thêm nghe viết và câu ngắn' },
    { key: 'advanced', title: 'Nâng cao', to: PAPER_COUNT, perSkill: 6, minutes: 20, extras: 4, audience: 'Người đã học hết từ vựng, có đủ câu hoàn chỉnh' },
];
const levelFor = (n) => LEVELS.find((l) => n <= l.to);
export function paperLevel(key) {
    const n = Number(key);
    if (!Number.isInteger(n) || n < 1 || n > PAPER_COUNT) return null;
    const { key: id, title } = levelFor(n);
    return { key: id, title };
}
export const paperTitle = (n) => `Đề tổng hợp ${String(n).padStart(2, '0')}`;

/** What each question form trains and which field of the entry is the answer. */
const FORMS = {
    listen: { skill: 'listen', field: 'text', label: 'Nghe và chọn' },
    listenmean: { skill: 'listen', field: 'meaning', label: 'Nghe và chọn nghĩa' },
    speak: { skill: 'speak', label: 'Nói lại theo mẫu' },
    read: { skill: 'read', field: 'meaning', label: 'Chọn nghĩa tiếng Việt' },
    readback: { skill: 'read', field: 'text', label: 'Chọn cách nói tiếng Mường' },
    write: { skill: 'write', field: 'text', label: 'Viết bằng tiếng Mường' },
    dictation: { skill: 'write', field: 'text', label: 'Nghe và viết lại' },
    gap: { skill: 'write', field: 'text', label: 'Viết từ còn thiếu' },
    order: { skill: 'write', field: 'text', label: 'Sắp xếp thành câu' },
};

/** Spelling is compared without case, spacing or closing punctuation; tone marks always count. */
const norm = (s) =>
    String(s ?? '').normalize('NFC').toLowerCase().replace(/[\s,;]+/g, ' ').trim().replace(/[?!.…]+$/u, '').trim();
const tokensOf = (text) => text.replace(/[?!.…]+$/u, '').split(/\s+/).filter(Boolean);

export function examEntries(C) {
    const entry = (type, e, text) => ({ key: `${type}:${e.id}`, type, text, meaning: e.meaning, topic: e.topic, lessonId: e.lessonId ?? null, audioUrl: e.audioUrl ?? null });
    return [...C.VOCABULARY.map((v) => entry('word', v, v.word)), ...C.SENTENCES.map((s) => entry('sentence', s, s.text))];
}

/** Wrong options from the same kind and topic first; never another right answer. */
function optionsFor(entry, pool, field, rand) {
    const asked = field === 'meaning' ? 'text' : 'meaning';
    const used = new Set(pool.filter((e) => norm(e[asked]) === norm(entry[asked])).map((e) => norm(e[field])));
    used.add(norm(entry[field]));
    const closeness = (e) => Number(e.type === entry.type) * 2 + Number(e.topic === entry.topic);
    const wrong = [];
    for (const e of shuffled(pool, rand).sort((a, b) => closeness(b) - closeness(a))) {
        if (wrong.length === OPTIONS - 1) break;
        if (used.has(norm(e[field]))) continue;
        used.add(norm(e[field]));
        wrong.push(e[field]);
    }
    return wrong;
}

/** The missing word of a "gap" question: always the same one for the same sentence. */
function gapOf(entry) {
    const tokens = tokensOf(entry.text);
    const i = Math.floor(seededRandom(`gap:${entry.key}`)() * tokens.length);
    return { word: tokens[i], before: tokens.slice(0, i).join(' '), after: tokens.slice(i + 1).join(' ') };
}
const withBlank = (gap) => [gap.before, '____', gap.after].filter(Boolean).join(' ');

/** A question as the learner sees it – no answer, no explanation. */
function publicQuestion(form, entry, pool, rand) {
    const base = { id: `${form}:${entry.key}`, section: FORMS[form].skill, form };
    const isSentence = entry.type === 'sentence';
    const audio = { audioText: entry.text, audioUrl: entry.audioUrl };
    // The final shuffle is unseeded: the right option must not sit at a predictable place.
    const options = () => shuffled([entry[FORMS[form].field], ...optionsFor(entry, pool, FORMS[form].field, rand)]);
    switch (form) {
        case 'listen':
            return { ...base, kind: 'choice', prompt: isSentence ? 'Nghe và chọn câu bạn nghe được' : 'Nghe và chọn từ bạn nghe được', ...audio, options: options() };
        case 'listenmean':
            return { ...base, kind: 'choice', prompt: 'Nghe và chọn nghĩa tiếng Việt đúng', ...audio, options: options() };
        case 'speak':
            return {
                ...base,
                kind: 'speak',
                prompt: isSentence ? 'Nghe mẫu rồi nói lại cả câu' : 'Nghe mẫu rồi nói lại',
                item: { id: base.id, part: 'shadow', kind: 'shadow', text: entry.text, meaning: entry.meaning, audioUrl: entry.audioUrl },
            };
        case 'read':
            return { ...base, kind: 'choice', prompt: `Chọn nghĩa tiếng Việt của ${isSentence ? 'câu' : 'từ'} sau`, text: entry.text, options: options() };
        case 'readback':
            return { ...base, kind: 'choice', prompt: 'Chọn cách nói đúng bằng tiếng Mường', text: `“${entry.meaning}”`, options: options() };
        case 'write':
            return { ...base, kind: 'type', prompt: isSentence ? 'Viết câu này bằng tiếng Mường' : 'Viết từ này bằng tiếng Mường', text: `“${entry.meaning}”` };
        case 'dictation':
            return { ...base, kind: 'type', prompt: 'Nghe và viết lại', ...audio };
        case 'gap':
            return { ...base, kind: 'type', prompt: 'Viết từ còn thiếu trong câu', text: withBlank(gapOf(entry)), hint: `Nghĩa cả câu: “${entry.meaning}”` };
        default: {
            const answer = tokensOf(entry.text);
            let tokens = shuffled(answer);
            for (let i = 0; i < 5 && tokens.join(' ') === answer.join(' '); i++) tokens = shuffled(answer);
            return { ...base, kind: 'order', prompt: `Sắp xếp thành câu: “${entry.meaning}”`, item: { id: base.id, part: 'build', kind: 'order', tokens } };
        }
    }
}

/** Question form for the n-th question of a skill: harder forms appear at higher levels. */
function formFor(skill, level, n, entry) {
    if (skill === 'speak') return 'speak';
    const alternate = level === 'basic' ? n % 4 === 3 : n % 2 === 1;
    if (skill === 'listen') return alternate ? 'listenmean' : 'listen';
    if (skill === 'read') return alternate ? 'readback' : 'read';
    if (entry.type === 'sentence') return level === 'advanced' ? 'order' : 'gap';
    return alternate ? 'dictation' : 'write';
}

const cache = new WeakMap();
/** All papers for this content. Later papers reach further into the course and prefer unused words. */
function papers(C) {
    if (cache.has(C)) return cache.get(C);
    const lessonOrder = new Map(C.STAGES.flatMap((s) => s.lessons).map((l, i) => [l.id, i]));
    const far = 1e6;
    const pool = examEntries(C)
        .map((e, i) => ({ ...e, i }))
        .sort((a, b) => (lessonOrder.get(a.lessonId) ?? far) - (lessonOrder.get(b.lessonId) ?? far) || a.i - b.i);
    const words = pool.filter((e) => e.type === 'word');
    const sentences = pool.filter((e) => e.type === 'sentence');
    const uses = new Map();
    const used = (k) => uses.get(k) ?? 0;

    const list = Array.from({ length: PAPER_COUNT }, (_, i) => {
        const n = i + 1;
        const level = levelFor(n);
        const rand = seededRandom(`muonglab-paper-${n}`);
        const reachable = words.slice(0, Math.min(words.length, 4 * level.perSkill + 2 + i * 4));
        const taken = new Set();
        const picked = [];
        const pick = (skill, from, position) => {
            // Reading or writing a word spelled the same in both languages would test nothing.
            const free = from.filter((e) => !taken.has(e.key) && (skill === 'listen' || skill === 'speak' || norm(e.text) !== norm(e.meaning)));
            const entry = shuffled(free, rand).sort((a, b) => used(`${skill}|${a.key}`) - used(`${skill}|${b.key}`) || used(a.key) - used(b.key))[0];
            if (!entry) return false;
            taken.add(entry.key);
            for (const k of [`${skill}|${entry.key}`, entry.key]) uses.set(k, used(k) + 1);
            picked.push({ skill, form: formFor(skill, level.key, position, entry), entry });
            return true;
        };
        const left = Object.fromEntries(SKILLS.map((s) => [s, level.perSkill]));
        const withSentence = level.key === 'basic' ? [] : level.key === 'medium' ? [SKILLS[n % 4]] : ['write', SKILLS[n % 3], SKILLS[(n + 1) % 3]];
        for (const skill of withSentence) if (pick(skill, sentences, 0)) left[skill]--;
        for (const skill of ['write', 'read', 'listen', 'speak']) for (let q = 0; q < left[skill]; q++) pick(skill, reachable, q);
        return { n, level, slots: SKILLS.flatMap((s) => picked.filter((p) => p.skill === s)) };
    });
    cache.set(C, list);
    return list;
}
const paper = (C, key) => papers(C)[Number(key) - 1];

/** Vocabulary and grammar slots of a paper: { section, form, entry } plus one matching exercise. */
function extraSlots(C, key) {
    const { level, slots } = paper(C, key);
    const words = slots.map((s) => s.entry).filter((e) => e.type === 'word' && norm(e.text) !== norm(e.meaning));
    const sentences = examEntries(C)
        .filter((e) => e.type === 'sentence' && tokensOf(e.text).length >= 2)
        .sort((a, b) => tokensOf(a.text).length - tokensOf(b.text).length);
    const n = level.extras;
    const start = (Number(key) - 1) % Math.max(1, sentences.length);
    const list = words.slice(0, n - 1).map((entry, i) => ({ section: 'vocab', form: i % 2 ? 'readback' : 'read', entry }));
    const pairs = words.slice(n - 1, n + 2);
    if (pairs.length > 1) list.push({ section: 'vocab', pairs });
    [...sentences.slice(start), ...sentences.slice(0, start)]
        .slice(0, n)
        .forEach((entry, i) => list.push({ section: 'grammar', form: i % 2 || level.key === 'advanced' ? 'order' : 'gap', entry }));
    return list;
}

/** Questions of a paper for the chosen sections, safe to send to the browser. */
export function paperQuestions(C, key, sections = SKILLS) {
    const pool = examEntries(C);
    const rand = (s) => seededRandom(`${key}:${s.form}:${s.entry.key}`);
    const main = paper(C, key).slots.filter((s) => sections.includes(s.skill)).map((s) => publicQuestion(s.form, s.entry, pool, rand(s)));
    const extra = extraSlots(C, key)
        .filter((s) => sections.includes(s.section))
        .map((s) => {
            if (!s.pairs) {
                const q = publicQuestion(s.form, s.entry, pool, rand(s));
                return { ...q, section: s.section, id: `${s.section}:${q.id}` };
            }
            return {
                id: `pairs:${key}`,
                section: s.section,
                kind: 'pairs',
                prompt: 'Ghép mỗi từ tiếng Mường với nghĩa tiếng Việt',
                pairs: s.pairs.map((e) => ({ key: e.key, text: e.text })),
                options: shuffled([...new Set(s.pairs.map((e) => e.meaning))]),
            };
        });
    return [...main, ...extra];
}

export function describePaper(C, key) {
    const { n, level, slots } = paper(C, key);
    const topics = new Map();
    for (const { entry } of slots) topics.set(entry.topic, (topics.get(entry.topic) ?? 0) + 1);
    const extras = slots.length ? extraSlots(C, key) : [];
    return {
        key: String(n),
        title: paperTitle(n),
        level: { key: level.key, title: level.title, audience: level.audience },
        questions: slots.length,
        minutes: Math.max(1, Math.ceil((level.minutes * slots.length) / (SKILLS.length * level.perSkill))),
        sections: SECTIONS.map((s) => ({ key: s, total: slots.filter((x) => x.skill === s).length + extras.filter((x) => x.section === s).length })).filter((s) => s.total),
        topics: [...topics].sort((a, b) => b[1] - a[1]).map(([t]) => t),
        threshold: C.PASS_THRESHOLD,
    };
}

const WRONG_TONE = 'Bạn viết đúng chữ nhưng sai dấu thanh.';
/** Says what the wrong answer actually means, when it is a known word. */
function mistakeOf(pool, entry, field, given) {
    if (!given) return null;
    if (field === 'text' && given !== norm(entry.text) && bareText(given) === bareText(entry.text)) return WRONG_TONE;
    const other = pool.find((e) => e.key !== entry.key && norm(e[field]) === given);
    if (!other) return null;
    return field === 'text' ? `“${other.text}” nghĩa là “${other.meaning}”.` : `“${other.meaning}” là nghĩa của “${other.text}”.`;
}
const RATINGS = { good: 'Giống mẫu', ok: 'Gần giống', again: 'Cần luyện thêm' };

function gradePairs(C, id, response) {
    const n = Number(id.slice('pairs:'.length));
    const slot = paperLevel(n) && extraSlots(C, n).find((s) => s.pairs);
    if (!slot) return null;
    let given = {};
    try {
        given = (typeof response === 'string' && JSON.parse(response)) || {};
    } catch {
        /* an unreadable answer is a wrong answer */
    }
    // A meaning shared by two words is right for both of them.
    const correct = slot.pairs.every((e) => norm(given[e.key]) === norm(e.meaning));
    const line = (e, meaning) => `${e.text} = ${meaning}`;
    return {
        id,
        section: 'vocab',
        prompt: 'Ghép từ với nghĩa',
        correct,
        given: slot.pairs.some((e) => given[e.key]) ? slot.pairs.map((e) => line(e, given[e.key] ? String(given[e.key]).slice(0, 300) : '…')).join('; ') : null,
        mistake: null,
        text: null,
        answer: slot.pairs.map((e) => line(e, e.meaning)).join('; '),
        explain: null,
    };
}

/** Grades one answer. Returns null when the question no longer exists in the content. */
export function gradeQuestion(C, id, response) {
    if (id.startsWith('pairs:')) return gradePairs(C, id, response);
    const extra = EXTRAS.find((s) => id.startsWith(`${s}:`));
    const [form, ...rest] = (extra ? id.slice(extra.length + 1) : id).split(':');
    const spec = Object.hasOwn(FORMS, form) ? FORMS[form] : null;
    const pool = examEntries(C);
    const entry = spec && pool.find((e) => e.key === rest.join(':'));
    if (!entry) return null;
    const base = { id, section: extra ?? spec.skill, prompt: spec.label, entry: entry.key, topic: entry.topic, lessonId: entry.lessonId };
    const meaning = `“${entry.text}” nghĩa là “${entry.meaning}”.`;

    if (form === 'speak') {
        const rating = typeof response === 'string' && Object.hasOwn(RATINGS, response) ? response : null;
        return { ...base, self: true, correct: rating === 'good' || rating === 'ok', given: rating && RATINGS[rating], mistake: null, text: entry.text, answer: entry.meaning, explain: null };
    }
    const raw = Array.isArray(response) ? response.join(' ') : typeof response === 'string' ? response : null;
    const given = norm(raw);
    if (form === 'gap') {
        const gap = gapOf(entry);
        const correct = !!given && given === norm(gap.word);
        return { ...base, correct, given: raw, mistake: !correct && given && bareText(given) === bareText(gap.word) ? WRONG_TONE : null, text: withBlank(gap), answer: gap.word, explain: meaning };
    }
    const { field } = spec;
    const heard = form === 'listen' || form === 'dictation';
    const asked = field === 'text' ? 'meaning' : 'text';
    // Two words with the same meaning are both right, unless the learner heard one of them.
    const accepted = heard ? [entry] : pool.filter((e) => norm(e[asked]) === norm(entry[asked]));
    const correct = !!given && accepted.some((e) => norm(e[field]) === given);
    return {
        ...base,
        correct,
        given: raw,
        mistake: correct ? null : mistakeOf(pool, entry, field, given),
        text: heard ? null : form === 'listenmean' ? entry.text : field === 'text' ? `“${entry.meaning}”` : entry.text,
        answer: entry[field],
        explain: heard ? meaning : null,
    };
}

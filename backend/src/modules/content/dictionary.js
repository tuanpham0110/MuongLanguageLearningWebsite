/**
 * Mường ↔ Việt dictionary over the stored vocabulary and sentences.
 * Nothing is translated or generated: a query either matches stored entries or returns nothing.
 * Entries a native speaker has not confirmed yet are returned with `pending: true`.
 *
 * Ranking (higher first): exact → starts with → whole word → contains, on the exact spelling;
 * then the same on the spelling without tone marks / diacritics ("gần đúng"), so "pon" finds "pổn"
 * but is flagged as an approximate match because the tone changes the meaning.
 */
const lower = (s) => String(s ?? '').normalize('NFC').toLowerCase().replace(/\s+/g, ' ').trim();
export const bareText = (s) => lower(s).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd').replace(/[^\p{L}\p{N} ]/gu, ' ').replace(/\s+/g, ' ').trim();
/** Words with their tone marks, punctuation removed. */
const wordsOnly = (s) => lower(s).replace(/[^\p{L}\p{M}\p{N} ]/gu, ' ').replace(/\s+/g, ' ').trim();

function rank(field, q) {
    if (!field || !q) return 0;
    if (field === q) return 4;
    if (field.startsWith(q)) return 3;
    if (` ${field} `.includes(` ${q} `)) return 2;
    if (field.includes(q)) return 1;
    return 0;
}

/** 0 = no match; exact-spelling matches score 10+, approximate ones 1–4. */
function score(texts, q, qBare) {
    let best = 0;
    for (const t of texts) {
        const exact = rank(lower(t), q);
        if (exact) best = Math.max(best, 10 + exact);
        else best = Math.max(best, rank(bareText(t), qBare));
    }
    return best;
}

const toEntry = (type, e) => ({
    id: `${type}:${e.id}`,
    type,
    ref: e.id,
    text: type === 'word' ? e.word : e.text,
    meaning: e.meaning,
    topic: e.topic,
    note: e.note ?? null,
    pronunciation: e.pronunciation ?? null,
    dialect: e.dialect ?? null,
    source: e.source ?? null,
    audioUrl: e.audioUrl ?? null,
    lessonId: e.lessonId ?? null,
    pending: !!e.pending,
});
/** All entries in one shape; `pending` ones only when asked for. */
export function allEntries(C, { pending = false } = {}) {
    const words = pending ? [...C.VOCABULARY, ...(C.PENDING?.VOCABULARY ?? [])] : C.VOCABULARY;
    const sentences = pending ? [...C.SENTENCES, ...(C.PENDING?.SENTENCES ?? [])] : C.SENTENCES;
    return [...words.map((v) => toEntry('word', v)), ...sentences.map((s) => toEntry('sentence', s))];
}

/** The published lesson that teaches an entry, with the number learners see. */
export function lessonLookup(C) {
    const lessons = new Map(C.STAGES.flatMap((s) => s.lessons).map((l) => [l.id, l]));
    return (entry) => {
        const l = lessons.get(entry.lessonId);
        return l?.published ? { id: l.id, number: l.number, title: l.title } : null;
    };
}

/** First letter without its tone but with ă, â, đ, ê, ô, ơ, ư – the way a Vietnamese index is ordered. */
const TONES = /[\u0300\u0301\u0303\u0309\u0323]/g;
const initial = (s) => (lower(s).normalize('NFD').replace(TONES, '').normalize('NFC').match(/\p{L}/u)?.[0] ?? '#').toLocaleUpperCase('vi');

/**
 * Without a query the result is an A–Z list and `index` says where each letter starts.
 * @param {object} C   content (getContent)
 * @param {{ q?: string, dir?: 'all'|'mtq'|'vi', type?: 'all'|'word'|'sentence', lesson?: number, topic?: string, limit?: number, offset?: number }} opts
 */
export function searchDictionary(C, { q = '', dir = 'all', type = 'all', lesson, topic, limit = 30, offset = 0 } = {}) {
    const lessonOf = lessonLookup(C);
    const entries = allEntries(C, { pending: true });
    const inScope = entries.filter((e) => (type === 'all' || e.type === type) && (lesson == null || e.lessonId === lesson) && (!topic || e.topic === topic));
    const query = lower(q).replace(/[?!.,…]+$/u, '');
    const qBare = bareText(query);

    let hits;
    const index = [];
    if (!query) {
        const field = dir === 'vi' ? 'meaning' : 'text';
        // Grouped by letter first: a plain collation would scatter words that share an initial.
        const letterOrder = (a, b) => a.localeCompare(b, 'vi');
        hits = inScope
            .map((e) => ({ e, s: 0, letter: initial(e[field]) }))
            .sort((a, b) => letterOrder(a.letter, b.letter) || a.e[field].localeCompare(b.e[field], 'vi') || a.e.id.localeCompare(b.e.id));
        hits.forEach(({ letter }, i) => {
            if (index.at(-1)?.letter !== letter) index.push({ letter, offset: i });
        });
    } else {
        hits = inScope
            .map((e) => ({ e, s: score(dir === 'vi' ? [e.meaning] : dir === 'mtq' ? [e.text] : [e.text, e.meaning], query, qBare) }))
            .filter((h) => h.s > 0)
            .sort((a, b) => b.s - a.s || Number(b.e.type === 'word') - Number(a.e.type === 'word') || a.e.text.localeCompare(b.e.text, 'vi') || a.e.id.localeCompare(b.e.id));
    }

    const sentences = entries.filter((e) => e.type === 'sentence');
    const byMeaning = new Map();
    for (const e of entries) if (e.type === 'word') byMeaning.set(lower(e.meaning), [...(byMeaning.get(lower(e.meaning)) ?? []), e]);
    const page = hits.slice(offset, offset + limit).map(({ e, s }) => {
        // Exact spelling: "pa" (three) must not bring up a sentence with "pà".
        const word = wordsOnly(e.text);
        return {
            ...e,
            approximate: !!query && s < 10,
            lesson: lessonOf(e),
            // other words with the same meaning, often from another dialect
            same: e.type === 'word' ? [...new Set(byMeaning.get(lower(e.meaning)).map((x) => x.text))].filter((t) => lower(t) !== lower(e.text)).slice(0, 4) : [],
            examples: e.type === 'word' ? sentences.filter((x) => ` ${wordsOnly(x.text)} `.includes(` ${word} `)).slice(0, 3).map((x) => ({ text: x.text, meaning: x.meaning })) : [],
        };
    });
    return {
        total: hits.length,
        items: page,
        index,
        lessonIds: [...new Set(entries.map((e) => e.lessonId).filter((id) => id != null))],
        topics: [...new Set(entries.map((e) => e.topic))].sort((a, b) => a.localeCompare(b, 'vi')),
    };
}

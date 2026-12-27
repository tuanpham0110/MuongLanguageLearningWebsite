import test from 'node:test';
import assert from 'node:assert/strict';
import { allEntries, lessonLookup, searchDictionary } from '../src/modules/content/dictionary.js';

const word = (id, text, meaning, more = {}) => ({ id, word: text, meaning, topic: 'Khác', lessonId: null, ...more });
const C = {
    STAGES: [{ id: 1, lessons: [{ id: 1, title: 'Số đếm', published: true }, { id: 2, title: 'Nháp', published: false }] }],
    VOCABULARY: [word('pa', 'pa', 'ba', { topic: 'Số đếm', lessonId: 1 }), word('em', 'ếm', 'tôi', { lessonId: 2 }), word('eng', 'eeng', 'bố'), word('dda', 'đác', 'nước')],
    SENTENCES: [{ id: 's1', text: 'Pa con cúi.', meaning: 'Ba con lợn.', topic: 'Số đếm', lessonId: 1 }, { id: 's2', text: 'Pà ti.', meaning: 'Bà đi.', topic: 'Khác', lessonId: null }],
    PENDING: { VOCABULARY: [word('ho2', 'hò', 'tôi', { pending: true })], SENTENCES: [] },
};

test('browsing is alphabetical and the index points at each letter', () => {
    const { items, index, total } = searchDictionary(C, { type: 'word' });
    assert.equal(total, 5);
    assert.equal(new Set(index.map((x) => x.letter)).size, index.length);
    for (const { letter, offset } of index) assert.equal(items[offset].text[0].normalize('NFD').replace(/[\u0300\u0301\u0303\u0309\u0323]/g, '').normalize('NFC').toLocaleUpperCase('vi'), letter);
    assert.deepEqual(index.map((x) => x.letter), ['Đ', 'E', 'Ê', 'H', 'P']);
});

test('unconfirmed entries can be found but are flagged and left out of teaching lists', () => {
    const hit = searchDictionary(C, { q: 'hò' }).items[0];
    assert.deepEqual([hit.text, hit.pending], ['hò', true]);
    assert.equal(allEntries(C).some((e) => e.pending), false);
    assert.equal(allEntries(C, { pending: true }).length, 7);
});

test('filters combine, and drafts are not linked', () => {
    assert.deepEqual(searchDictionary(C, { lesson: 1, type: 'sentence' }).items.map((e) => e.ref), ['s1']);
    assert.deepEqual(searchDictionary(C, { topic: 'Số đếm', type: 'word' }).items.map((e) => e.ref), ['pa']);
    assert.equal(searchDictionary(C, { q: 'ếm' }).items[0].lesson, null);
    const lessonOf = lessonLookup({ STAGES: [{ lessons: [{ id: 15, number: 10, title: 'Xưng hô', published: true }, { id: 16, number: 11, title: 'Nháp', published: false }] }] });
    assert.deepEqual(lessonOf({ lessonId: 15 }), { id: 15, number: 10, title: 'Xưng hô' }, 'the number follows the course order, not the id');
    assert.equal(lessonOf({ lessonId: 16 }), null);
    assert.equal(lessonOf({ lessonId: null }), null);
});

test('examples respect tone marks and same-meaning words are listed', () => {
    const pa = searchDictionary(C, { q: 'pa' }).items.find((e) => e.ref === 'pa');
    assert.deepEqual(pa.examples.map((x) => x.text), ['Pa con cúi.']);
    assert.deepEqual(searchDictionary(C, { q: 'ếm' }).items[0].same, ['hò']);
});

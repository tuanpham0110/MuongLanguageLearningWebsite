import test from 'node:test';
import assert from 'node:assert/strict';
import * as board from '../src/pages/review/board.js';

const word = (id, text, meaning, extra = {}) => ({ id, ref: id, type: 'word', text, meaning, topic: 'Số đếm', lessonId: 1, ...extra });
const entries = [
    word('w1', 'mốch', 'một'),
    word('w2', 'hal', 'hai'),
    word('w3', 'pa', 'ba', { lessonId: 2 }),
    word('w4', 'pổn', 'bốn', { lessonId: 2 }),
    word('w5', 'ếm', 'tôi', { topic: 'Đại từ' }),
    { id: 's1', ref: 's-1', type: 'sentence', text: 'Ếm là Lan', meaning: 'Tôi là Lan', topic: 'Hỏi han', lessonId: 3 },
];
const setup = (patch) => ({ ...board.DEFAULT_SETUP, ...patch });

test('unconfirmed or incomplete entries are never used in a review', () => {
    const catalog = [...entries, word('p', 'chưa rõ', 'x', { pending: true }), word('e', 'trống', '')];
    assert.deepEqual(board.usableEntries(catalog).map((e) => e.id), entries.map((e) => e.id));
});

test('the setup decides which entries fit and puts missed ones first', () => {
    const weak = new Set(['w4']);
    const learned = new Set([1]);
    assert.equal(board.poolFor(entries, setup({}), { weak, learned })[0], 'w4');
    assert.deepEqual(board.poolFor(entries, setup({ scope: 'weak' }), { weak }), ['w4']);
    assert.deepEqual(board.poolFor(entries, setup({ scope: 'learned' }), { learned }), ['w1', 'w2', 'w5']);
    assert.deepEqual(board.poolFor(entries, setup({ skill: 'grammar' })), ['s1']);
    assert.deepEqual(board.poolFor(entries, setup({ topic: 'Đại từ và xưng hô' })), ['w5']);
    const recent = [{ items: [{ id: 'w4', status: board.FIRST_TRY }] }];
    assert.deepEqual(board.poolFor(entries, setup({ scope: 'weak' }), { weak, recent }), [], 'the latest session wins');
});

test('options hold the answer once and stay the same when a question is reopened', () => {
    const options = board.optionsFor(entries, entries[0]);
    assert.equal(options.length, 4);
    assert.equal(new Set(options).size, 4);
    assert.equal(options.filter((o) => o === 'một').length, 1);
    assert.deepEqual(board.optionsFor(entries, entries[0]), options);
});

test('answers are checked by skill', () => {
    const sentence = entries.at(-1);
    const tiles = board.tilesFor(sentence);
    const order = board.chunksOf(sentence).map((_, i) => tiles.indexOf(i));
    assert.notDeepEqual(tiles, [0, 1, 2], 'the pieces never start in the right order');
    assert.equal(board.isCorrect(entries, sentence, 'grammar', order), true);
    assert.equal(board.isCorrect(entries, sentence, 'grammar', [0, 1, 2]), false);
    assert.equal(board.isCorrect(entries, entries[0], 'write', ' Mốch '), true);
    assert.equal(board.isCorrect(entries, entries[0], 'write', 'moch'), false, 'tone marks matter');
    assert.equal(board.isCorrect(entries, entries[1], 'vocab', 'hai'), true);
    assert.equal(board.hasResponse(entries[0], 'write', '  '), false);
});

test('a session records first tries, answers after a hint and entries to review again', () => {
    let session = board.createSession(setup({ count: 3 }), ['w1', 'w2', 'w3']);
    session = board.nextStep(board.answerStep(session, true));
    session = board.answerStep(session, false);
    assert.equal(board.currentStep(session).stage, 'wrong');
    session = board.answerStep(board.patchStep(session, { stage: 'question' }), true);
    session = board.nextStep(session);
    session = board.answerStep(board.answerStep(session, false), false);
    assert.equal(board.currentStep(session).stage, 'explain');
    assert.equal(board.isLast(session), true);
    const record = board.finishSession(session);
    assert.deepEqual(record.items.map((i) => i.status), [board.FIRST_TRY, board.AFTER_HINT, board.TO_REVIEW]);
    assert.deepEqual(board.toReview(record), ['w3']);
    assert.equal(board.previousStep(session).index, 1);
});

test('a paused session survives a reload but not the removal of its entries', () => {
    const store = new Map();
    globalThis.localStorage = { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v) };
    try {
        const active = board.createSession(setup({}), ['w1', 'w2']);
        assert.equal(board.writeBoard('u', { recent: [], active }), true);
        assert.deepEqual(board.readBoard('u', entries).active, active);
        assert.equal(board.readBoard('u', entries.slice(1)).active, null);
        assert.equal(board.readBoard('other', entries).active, null);
        store.set('muonglab.review.u', '{broken');
        assert.deepEqual(board.readBoard('u', entries), { recent: [], active: null });
    } finally {
        delete globalThis.localStorage;
    }
});

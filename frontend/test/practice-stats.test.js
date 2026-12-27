import test from 'node:test';
import assert from 'node:assert/strict';
import { PARTS, elapsedMs, lastAttempt, partsFromParams, readRun, writeRun } from '../src/pages/practice/parts.js';
import { MODES, modeOf, pointsOf, scoreOf, trendOf } from '../src/pages/practice/stats.js';
import { newMilestones } from '../src/utils/learning.js';

const read = { key: 'read', total: 4, correct: 3 };
const vocab = { key: 'vocab', total: 6, correct: 3 };
const speak = { key: 'speak', self: true, total: 5, practiced: 2, correct: 1 };

test('speaking is self-assessed and never changes the total score', () => {
    assert.deepEqual(scoreOf([read, vocab, speak]), { total: 10, correct: 6, percent: 60 });
    assert.deepEqual(scoreOf([read, vocab, speak], 'speak'), { total: 2, correct: 1, percent: 50 });
    assert.equal(scoreOf([], 'read').percent, null);
});

test('the chart has one point per day with graded answers, oldest first', () => {
    const points = pointsOf([{ day: 12, sections: [vocab] }, { day: 10, sections: [read] }, { day: 12, sections: [read] }, { day: 11, sections: [speak] }]);
    assert.deepEqual(points.map((p) => [p.day, p.percent]), [[10, 75], [12, 60]]);
    assert.equal(trendOf(points), '↓ 15 điểm %');
    assert.equal(trendOf(points.slice(1)), 'Mới có 1 ngày');
    assert.equal(trendOf([]), 'Chưa luyện');
});

test('an attempt is a full paper, a mix or a single skill', () => {
    assert.equal(modeOf(PARTS.map((key) => ({ key }))), MODES[0]);
    assert.equal(modeOf([read, vocab]), MODES[1]);
    assert.equal(modeOf([read]), MODES[2]);
});

test('skills in the address are checked and former links still work', () => {
    const parts = (query) => partsFromParams(new URLSearchParams(query));
    assert.deepEqual(parts('mix=read,write,unknown'), ['read', 'write']);
    assert.deepEqual(parts('tab=quiz'), ['vocab']);
    assert.deepEqual(parts('mix=unknown'), PARTS);
    assert.deepEqual(parts(''), PARTS);
});

test('a paper shows the latest attempt with exactly the chosen skills', () => {
    const history = [{ id: 3, key: '01', sections: [read] }, { id: 2, key: '01', sections: [read, vocab] }, { id: 1, key: '01', sections: [read, vocab] }];
    assert.equal(lastAttempt(history, '01', ['vocab', 'read']).id, 2);
    assert.equal(lastAttempt(history, '02', ['read']), undefined);
});

test('an unfinished paper is kept on the device and pauses do not count', () => {
    const store = new Map();
    globalThis.localStorage = { getItem: (k) => store.get(k) ?? null, setItem: (k, v) => store.set(k, v), removeItem: (k) => store.delete(k) };
    try {
        const run = { token: 't', index: 0, questions: [{ id: 'q' }], elapsed: 4000, started: 10000 };
        assert.equal(writeRun('u', run), true);
        assert.deepEqual(readRun('u'), run);
        assert.equal(readRun('other'), null);
        assert.equal(elapsedMs(run, 13000), 7000);
        assert.equal(elapsedMs({ ...run, started: null }, 99999), 4000);
        writeRun('u', null);
        assert.equal(readRun('u'), null);
    } finally {
        delete globalThis.localStorage;
    }
});

test('milestones are announced once and never on the first visit', () => {
    const overview = (answered, earned) => ({
        stats: { today: { answered, goal: 10 }, week: [{ day: '2026-12-26' }, { day: '2026-12-27' }], streak: 3 },
        badges: [{ id: 'first', title: 'Bước đầu', desc: 'Xong bài đầu tiên', earned }],
    });
    const first = newMilestones(null, overview(12, true));
    assert.deepEqual(first.messages, []);
    const before = newMilestones(null, overview(2, false)).now;
    const reached = newMilestones(before, overview(10, true));
    assert.equal(reached.messages.length, 2);
    assert.deepEqual(newMilestones(reached.now, overview(14, true)).messages, []);
});

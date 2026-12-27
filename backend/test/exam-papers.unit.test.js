import test from 'node:test';
import assert from 'node:assert/strict';
import crypto from 'node:crypto';

process.env.NODE_ENV = 'test';
process.env.DATABASE_URL ||= 'postgresql://unit:unit@database.invalid/unit_test';
process.env.JWT_SECRET ||= crypto.randomBytes(48).toString('hex');
const { PAPER_COUNT, SECTIONS, SKILLS, describePaper, examEntries, gradeQuestion, paperQuestions } = await import('../src/modules/exam/papers.js');

const topics = ['Số đếm', 'Gia đình', 'Thiên nhiên'];
const C = {
    PASS_THRESHOLD: 80,
    STAGES: [{ id: 1, lessons: [{ id: 1 }, { id: 2 }] }],
    VOCABULARY: Array.from({ length: 40 }, (_, i) => ({ id: `w${i}`, word: `mường${i}`, meaning: `nghĩa ${i}`, topic: topics[i % 3], lessonId: 1 + (i % 2) })),
    SENTENCES: Array.from({ length: 5 }, (_, i) => ({ id: `s${i}`, text: `Mạng tang nố cơm${i}.`, meaning: `Mẹ đang nấu cơm ${i}.`, topic: 'Gia đình', lessonId: 2 })),
};
const rightAnswer = (q) => {
    const { answer } = gradeQuestion(C, q.id, null);
    if (q.kind !== 'pairs') return q.kind === 'order' ? answer.replace(/[?.]/g, '').split(' ') : answer;
    return JSON.stringify(Object.fromEntries(q.pairs.map((p) => [p.key, C.VOCABULARY.find((v) => `word:${v.id}` === p.key).meaning])));
};

test('every paper is complete and accepts its own right answers', () => {
    for (let n = 1; n <= PAPER_COUNT; n++) {
        const info = describePaper(C, n);
        const questions = paperQuestions(C, n, SECTIONS);
        assert.equal(new Set(questions.map((q) => q.id)).size, questions.length, `paper ${n} repeats a question`);
        assert.deepEqual(info.sections.map((s) => s.key), SECTIONS);
        for (const s of info.sections) assert.equal(questions.filter((q) => q.section === s.key).length, s.total);
        for (const q of questions.filter((x) => x.kind !== 'speak')) {
            const r = gradeQuestion(C, q.id, rightAnswer(q));
            assert.equal(r.correct, true, `${q.id} rejects its answer`);
            assert.equal(r.section, q.section);
            assert.equal(gradeQuestion(C, q.id, null).correct, false);
            if (q.options && q.kind === 'choice') assert.equal(q.options.filter((o) => gradeQuestion(C, q.id, o).correct).length, 1, `${q.id} needs exactly one right option`);
        }
    }
});

test('questions never carry the answer', () => {
    for (const q of paperQuestions(C, 20, SECTIONS)) {
        assert.equal('answer' in q || 'explain' in q || 'correct' in q, false);
        if (q.kind === 'pairs') for (const p of q.pairs) assert.deepEqual(Object.keys(p), ['key', 'text']);
    }
});

test('only the chosen sections are asked', () => {
    assert.deepEqual([...new Set(paperQuestions(C, 3, ['read']).map((q) => q.section))], ['read']);
    assert.deepEqual([...new Set(paperQuestions(C, 3).map((q) => q.section))], SKILLS);
});

test('a wrong tone mark is wrong, and says so', () => {
    const word = { id: 'pon', word: 'pổn', meaning: 'bốn', topic: 'Số đếm', lessonId: 1 };
    const content = { ...C, VOCABULARY: [...C.VOCABULARY, word] };
    const r = gradeQuestion(content, 'write:word:pon', 'pón');
    assert.equal(r.correct, false);
    assert.match(r.mistake, /sai dấu thanh/);
    assert.equal(gradeQuestion(content, 'write:word:pon', '  PỔN ').correct, true);
});

test('speaking is self-assessed and unknown questions are refused', () => {
    const { key } = examEntries(C)[0];
    assert.deepEqual([gradeQuestion(C, `speak:${key}`, 'good').correct, gradeQuestion(C, `speak:${key}`, 'again').correct], [true, false]);
    assert.equal(gradeQuestion(C, `speak:${key}`, 'constructor').given, null);
    for (const id of ['read:word:missing', 'constructor:word:w1', 'pairs:99', 'pairs:x']) assert.equal(gradeQuestion(C, id, 'x'), null);
    const pairs = paperQuestions(C, 1, ['vocab']).find((q) => q.kind === 'pairs');
    for (const bad of ['{', 'null', '[]', '{"word:w1":5}']) assert.equal(gradeQuestion(C, pairs.id, bad).correct, false);
});

import test from 'node:test';
import assert from 'node:assert/strict';
import { hookHarness, nodes, textOf } from './helpers/hooks.js';

const flush = async () => { for (let i = 0; i < 8; i++) await Promise.resolve(); };
const deferred = () => {
    let resolve;
    const promise = new Promise((yes) => { resolve = yes; });
    return { promise, resolve };
};
function dictionaryHarness(dictionary) {
    const timers = new Map();
    let id = 0;
    let params = new URLSearchParams();
    const h = hookHarness('../../src/pages/notebook/DictionaryBook.jsx', {
        'react-router-dom': { useSearchParams: () => [params, (next) => { params = new URLSearchParams(next); }] },
        '../../services/api.js': { content: { dictionary }, notebook: { list: async () => [] } },
        '../../context/ToastContext.jsx': { useToast: () => () => {} },
        './book.js': { PAGE_SIZE: 2 },
    }, {
        AbortController,
        setTimeout(fn) { timers.set(++id, fn); return id; },
        clearTimeout(key) { timers.delete(key); },
    });
    return {
        ...h,
        async search() {
            for (const [key, fn] of [...timers]) { timers.delete(key); fn(); }
            await flush();
        },
    };
}
const book = (tree) => nodes(tree, (n) => n.type === 'Book')[0].props;
const item = (id) => ({ id, text: id, type: 'word', meaning: id });

test('dictionary retry fetches the same query again after a network error', async () => {
    let calls = 0;
    const h = dictionaryHarness(async () => {
        if (++calls === 1) throw new Error('offline');
        return { total: 1, items: [item('found')] };
    });
    h.render({});
    await h.search();
    let tree = h.render({});
    nodes(tree, (n) => n.type === 'ErrorState')[0].props.onRetry();
    h.render({});
    await h.search();
    tree = h.render({});
    assert.equal(calls, 2);
    assert.equal(nodes(tree, (n) => n.type === 'ErrorState').length, 0);
    assert.deepEqual(book(tree).items.map((e) => e.id), ['found']);
    h.unmount();
});

test('a late page cannot replace the results of a newer dictionary query', async () => {
    const pending = deferred();
    const offsets = [];
    let pageSignal;
    const h = dictionaryHarness(async (query, signal) => {
        offsets.push(query.offset);
        if (query.offset) { pageSignal = signal; return pending.promise; }
        return query.q === 'new'
            ? { total: 1, items: [item('new')] }
            : { total: 4, items: [item('old')] };
    });
    h.render({});
    await h.search();
    let tree = h.render({});
    book(tree).onSpread(1);
    h.render({});
    await h.search();
    tree = h.render({});
    assert.deepEqual(offsets, [0, 2]);
    nodes(tree, (n) => n.type === 'input')[0].props.onChange({ target: { value: 'new' } });
    h.render({});
    assert.equal(pageSignal.aborted, true);
    await h.search();
    pending.resolve({ total: 4, items: [item('stale')] });
    await flush();
    tree = h.render({});
    assert.deepEqual(offsets, [0, 2, 0], 'a new query starts at the first page');
    assert.deepEqual(book(tree).items.map((e) => e.id), ['new']);
    h.unmount();
});

import test from 'node:test';
import assert from 'node:assert/strict';
import * as articles from '../src/pages/handbook/articles.js';
import { hookHarness, nodes, textOf } from './helpers/hooks.js';

const resource = {
    id: 'public-lesson', title: 'Bài học tiếng Mường', provider: 'Đài địa phương',
    type: 'Bài học', url: 'https://example.org/bai-hoc', description: 'Học từ bài giảng công khai.',
    dialect: 'Mường Bi', access: 'Xem miễn phí',
};
const article = {
    id: 'learn-with-sources', category: 'Kiến thức', title: 'Học cùng nguồn công khai',
    excerpt: 'Đọc và đối chiếu tài liệu.', minutes: 3, body: [{ p: 'Ghi rõ vùng tiếng khi học.' }],
};
const flush = async () => { for (let i = 0; i < 8; i++) await Promise.resolve(); };

function handbookHarness(query = '', { saved = [], ...overrides } = {}) {
    let params = new URLSearchParams(query);
    const state = {
        data: { resources: [resource, { ...resource, id: 'dictionary', title: 'Từ vựng so sánh', type: 'Tra cứu', provider: 'Tư liệu nghiên cứu', dialect: '30 thổ ngữ' }], articles: [article], vocabulary: [], sentences: [] },
        error: null, loading: false, reload: () => {}, ...overrides,
    };
    const calls = [];
    const h = hookHarness('../../src/pages/Handbook.jsx', {
        'react-router-dom': { useSearchParams: () => [params, (next) => { params = new URLSearchParams(next); }] },
        './handbook/articles.js': { ...articles, readingPlaces: () => ({}) },
        '../context/ToastContext.jsx': { useToast: () => () => {} },
        '../services/api.js': { learning: {
            savedArticles: async () => saved,
            saveArticle: async (id) => { calls.push(['save', id]); return [id, ...saved]; },
            unsaveArticle: async (id) => { calls.push(['remove', id]); return []; },
        } },
        '../hooks/useAsync.js': { __esModule: true, default: () => state },
    }, { window: { scrollY: 0, scrollTo() {} } });
    const library = nodes(h.render({}), (n) => typeof n.type === 'function')[0].type;
    return { ...h, params: () => params, state, calls, page: () => h.render({}, library) };
}
const all = (tree, type) => nodes(tree, (n) => n.type === type);
const search = (h, text) => all(h.page(), 'SearchField')[0].props.change(text);

test('public resources can be opened directly and searched without accents', () => {
    const h = handbookHarness('muc=hoc-lieu');
    assert.equal(all(h.page(), 'ResourceItem').length, 2, 'the former address of the catalog still works');
    assert.match(textOf(h.page()), /2 tài liệu/);
    search(h, 'DAI DIA PHUONG');
    assert.deepEqual(all(h.page(), 'ResourceItem').map((n) => n.props.resource.id), ['public-lesson']);
    search(h, '30 tho ngu');
    assert.deepEqual(all(h.page(), 'ResourceItem').map((n) => n.props.resource.id), ['dictionary']);
    h.unmount();
});

test('an article opens from its address and goes back to the list it was opened from', () => {
    const h = handbookHarness(`q=doi+chieu&bai=${article.id}`);
    const reader = all(h.page(), 'QuickReader')[0];
    assert.equal(reader.props.article.id, article.id);
    assert.equal(reader.props.backLabel, 'Kết quả tìm kiếm');
    reader.props.back();
    assert.equal(h.params().toString(), 'q=doi+chieu');
    assert.deepEqual(all(h.page(), 'ArticleRow').map((n) => n.props.article.id), [article.id]);
    h.unmount();
});

test('saved articles come from the account and can be removed', async () => {
    const h = handbookHarness('muc=da-luu', { saved: [article.id] });
    assert.equal(all(h.page(), 'Skeleton').length, 1, 'waits for the saved list');
    await flush();
    const row = all(h.page(), 'ArticleRow')[0];
    assert.equal(row.props.saved, true);
    row.props.onToggle(article);
    await flush();
    assert.deepEqual(h.calls, [['remove', article.id]]);
    assert.equal(all(h.page(), 'EmptyState')[0].props.title, 'Bạn chưa lưu bài viết nào');
    h.unmount();
});

test('resources show their attribution and only link to HTTPS sources', () => {
    const h = hookHarness('../../src/pages/handbook/parts.jsx', { './articles.js': articles, './quickReads.js': { QUICK_READS: {} } });
    const link = all(h.render({ resource }, 'ResourceItem'), 'a')[0];
    assert.equal(link.props.href, resource.url);
    assert.equal(link.props.target, '_blank');
    assert.equal(link.props.rel, 'noopener noreferrer');
    assert.match(link.props['aria-label'], /tab mới/);
    const text = textOf(h.render({ resource }, 'ResourceItem'));
    assert.match(text, /Đài địa phương/);
    assert.match(text, /Mường Bi/);
    for (const url of ['javascript:alert(1)', 'data:text/html,test', 'http://example.org', 'invalid']) {
        assert.equal(all(h.render({ resource: { ...resource, url } }, 'ResourceItem'), 'a').length, 0, url);
    }
    h.unmount();
});

test('the catalog reports no results, loading and recoverable fetch errors clearly', () => {
    const h = handbookHarness('muc=nguon');
    search(h, 'not-a-source');
    const tree = h.page();
    assert.equal(all(tree, 'ResourceItem').length, 0);
    assert.equal(all(tree, 'EmptyState')[0].props.title, 'Không tìm thấy tài liệu');
    h.state.loading = true;
    assert.equal(all(h.page(), 'Skeleton').length, 1);
    let retries = 0;
    h.state.loading = false;
    h.state.error = new Error('offline');
    h.state.reload = () => { retries++; };
    all(h.page(), 'ErrorState')[0].props.onRetry();
    assert.equal(retries, 1);
    h.unmount();
});

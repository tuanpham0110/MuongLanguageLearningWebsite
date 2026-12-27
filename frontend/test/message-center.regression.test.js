import test from 'node:test';
import assert from 'node:assert/strict';
import { hookHarness, nodes, textOf } from './helpers/hooks.js';

test('the bell lists unread support messages and opening it never clears them', () => {
    const counts = { support: 2, admin: 4 };
    const stored = new Map();
    const user = { id: 'u', role: 'admin' };
    const h = hookHarness('../../src/components/NotificationBell.jsx', {
        'react-router-dom': { Link: 'Link', useLocation: () => ({ key: 'here' }) },
        '../context/MessageNotificationsContext.jsx': { useMessageNotifications: () => counts },
    }, {
        document: new EventTarget(),
        localStorage: { getItem: (key) => stored.get(key) ?? null, setItem: (key, value) => stored.set(key, value) },
    });
    const count = () => textOf(nodes(h.render({ user }), (node) => node.props.className === 'icon-btn__count'));
    const links = () => nodes(h.render({ user }), (node) => node.type === 'Link');
    const toggle = () => nodes(h.render({ user }), (node) => node.props.title === 'Thông báo')[0].props.onClick();
    assert.equal(count(), '5');
    toggle();
    assert.deepEqual(links().slice(0, 2).map((node) => node.props.to), ['/ho-tro', '/quan-tri?tab=support']);
    assert.match(textOf(links()[0]), /2 tin nhắn/);
    assert.match(textOf(links()[1]), /4 tin nhắn/);

    nodes(h.render({ user }), (node) => node.type === 'button' && textOf(node) === 'Đọc tất cả')[0].props.onClick();
    assert.equal(count(), '2', 'only the news is marked as read');
    links()[0].props.onClick();
    assert.equal(links().length, 0, 'choosing an entry closes the list');
    assert.equal(count(), '2', 'a message stays unread until its conversation is read');

    user.role = 'user';
    assert.equal(count(), '1', 'learners never see the admin inbox');
    counts.support = 0;
    assert.equal(count(), '');
    h.unmount();
});

test('unread badges hide at zero and stop counting at 99', () => {
    const h = hookHarness('../../src/components/UnreadBadge.jsx');
    assert.equal(textOf(h.render({ count: 120 })), '99+');
    assert.equal(textOf(h.render({ count: 8 })), '8');
    assert.equal(h.render({ count: 0 }), null);
});

test('the notification provider refreshes on support/community reads and removes listeners on unmount', () => {
    const document = new EventTarget();
    const window = new EventTarget();
    let reloads = 0;
    const h = hookHarness('../../src/context/MessageNotificationsContext.jsx', {
        './AuthContext.jsx': { useAuth: () => ({ user: { id: 'u', role: 'user' } }) },
        '../services/api.js': { messages: {} },
        '../hooks/usePolling.js': { __esModule: true, default: (_load, options) => {
            assert.equal(options.restartOnReload, true);
            return { data: { community: 3, support: 1, admin: 0, total: 4 }, reload() { reloads++; } };
        } },
        '../utils/support.js': { SUPPORT_READ_EVENT: 'support-read' },
    }, { document, window });
    const provider = h.render({ children: 'child' }, 'MessageNotificationsProvider');
    const value = h.render(provider.props, provider.type).props.value;
    assert.equal(value.total, 4);
    window.dispatchEvent(new Event('support-read'));
    window.dispatchEvent(new Event('muonglab:messages-changed'));
    assert.equal(reloads, 2);
    h.unmount();
    window.dispatchEvent(new Event('support-read'));
    assert.equal(reloads, 2);
});

test('community marks read only while focused, visible, at the bottom and on screen', async () => {
    const document = new EventTarget();
    const window = new EventTarget();
    let focused = false, bottom = 500;
    document.visibilityState = 'visible';
    document.hasFocus = () => focused;
    window.innerHeight = 800;
    const frames = new Map();
    let frameId = 0, notified = 0;
    const requests = [];
    const flush = async () => { for (let i = 0; i < 8; i++) await Promise.resolve(); };
    const animate = async () => { const pending = [...frames.values()]; frames.clear(); for (const fn of pending) fn(); await flush(); };
    const listRef = { current: { getBoundingClientRect: () => ({ top: 100, bottom: 600 }), querySelector: () => ({ getBoundingClientRect: () => ({ bottom }) }) } };
    const nearBottom = { current: true };
    const h = hookHarness('../../src/hooks/useCommunityRead.js', {
        '../services/api.js': { community: { markRead(id, signal) { let resolve; const promise = new Promise((yes) => { resolve = yes; }); requests.push({ id, signal, resolve }); return promise; } } },
        '../context/MessageNotificationsContext.jsx': { notifyMessagesChanged() { notified++; } },
    }, { document, window, AbortController, requestAnimationFrame(fn) { frames.set(++frameId, fn); return frameId; }, cancelAnimationFrame(id) { frames.delete(id); } });
    h.render({ messages: [{ id: 'm1' }], listRef, nearBottom });
    await animate();
    assert.equal(requests.length, 0);
    focused = true;
    document.visibilityState = 'hidden';
    window.dispatchEvent(new Event('focus'));
    await animate();
    assert.equal(requests.length, 0);
    document.visibilityState = 'visible';
    nearBottom.current = false;
    window.dispatchEvent(new Event('scroll'));
    await animate();
    assert.equal(requests.length, 0);
    nearBottom.current = true;
    bottom = 900;
    window.dispatchEvent(new Event('scroll'));
    await animate();
    assert.equal(requests.length, 0);
    bottom = 500;
    window.dispatchEvent(new Event('scroll'));
    await animate();
    assert.equal(requests.length, 1);
    assert.equal(requests[0].id, 'm1');
    h.render({ messages: [{ id: 'm1' }, { id: 'm2' }], listRef, nearBottom });
    await animate();
    assert.equal(requests.length, 1, 'never overlaps acknowledgements');
    requests[0].resolve({ unread: 1 });
    await flush();
    assert.equal(h.render({ messages: [{ id: 'm1' }, { id: 'm2' }], listRef, nearBottom }).unread, 1);
    await animate();
    assert.equal(requests[1].id, 'm2');
    assert.equal(notified, 1);
    h.unmount();
    assert.equal(requests[1].signal.aborted, true);
    requests[1].resolve({ unread: 0 });
    await flush();
    assert.equal(notified, 1);
});

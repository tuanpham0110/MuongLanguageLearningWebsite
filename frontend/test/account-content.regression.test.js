import test from 'node:test';
import assert from 'node:assert/strict';
import { hookHarness, nodes, textOf } from './helpers/hooks.js';

const meta = { supportEmail: 'configured@example.invalid', passwordReset: false };
const mocks = {
    'react-router-dom': { Link: 'Link', useNavigate: () => () => {}, useLocation: () => ({ pathname: '/' }), NavLink: 'NavLink', Outlet: 'Outlet' },
    '../components/ui.jsx': { Button: 'Button', Logo: 'Logo' },
    '../hooks/useMeta.js': { __esModule: true, default: () => meta },
};

test('both legal pages use configured support contact', () => {
    const h = hookHarness('../../src/pages/Legal.jsx', mocks);
    for (const name of ['Terms', 'Privacy']) {
        const tree = h.render({}, name);
        const mail = nodes(tree, (n) => n.props.href?.startsWith('mailto:'));
        assert.equal(mail[0].props.href, 'mailto:configured@example.invalid');
    }
});

test('legal pages link to in-app support without publishing a fallback mailbox', () => {
    const h = hookHarness('../../src/pages/Legal.jsx', {
        ...mocks, '../hooks/useMeta.js': { __esModule: true, default: () => ({ supportEmail: null }) },
    });
    for (const name of ['Terms', 'Privacy']) {
        const tree = h.render({}, name);
        assert.equal(nodes(tree, (n) => n.props.href?.startsWith('mailto:')).length, 0);
        assert.equal(nodes(tree, (n) => n.props.to === '/ho-tro').length, 1);
        assert.doesNotMatch(textOf(tree), /@/);
    }
});

test('forgot password shows a contact only when a public mailbox is configured', () => {
    const config = { ...meta };
    const h = hookHarness('../../src/pages/auth/ForgotPassword.jsx', {
        'react-router-dom': mocks['react-router-dom'],
        '../../components/ui.jsx': { Button: 'Button', TextField: 'TextField' },
        '../../components/Icon.jsx': { __esModule: true, default: 'Icon' },
        '../../services/api.js': { auth: {} },
        '../../hooks/useMeta.js': { __esModule: true, default: () => config },
        './shared.jsx': { FormAlert: 'FormAlert', isEmail: () => true },
    });
    assert.match(textOf(h.render({})), /configured@example.invalid/);
    config.supportEmail = null;
    assert.doesNotMatch(textOf(h.render({})), /@|liên hệ quản trị viên qua/);
});

test('cross-tab session change drops tab session/chat and reloads learner state', () => {
    const storage = new Map([['muonglab.session', 'old'], ['muonglab.chat', 'old chat'], ['unrelated', 'keep']]);
    let reloaded = 0;
    const window = new EventTarget();
    window.location = { reload: () => { reloaded++; } };
    const localStorage = {};
    const h = hookHarness('../../src/context/AuthContext.jsx', {
        'react-router-dom': mocks['react-router-dom'],
        '../services/api.js': {
            SESSION_KEY: 'muonglab.session', CHAT_KEY: 'muonglab.chat', UNAUTHORIZED_EVENT: 'unauthorized',
            auth: { currentSession: () => null },
        },
    }, { window, localStorage, sessionStorage: { removeItem: (key) => storage.delete(key) } });
    h.render({ children: 'learner' }, 'AuthProvider');
    const event = new Event('storage');
    Object.assign(event, { key: 'muonglab.session', storageArea: localStorage, oldValue: 'account-A', newValue: 'account-B' });
    window.dispatchEvent(event);
    assert.equal(reloaded, 1);
    assert.equal(storage.has('muonglab.session'), false);
    assert.equal(storage.has('muonglab.chat'), false);
    assert.equal(storage.get('unrelated'), 'keep');
    h.unmount();
    window.dispatchEvent(event);
    assert.equal(reloaded, 1);
});

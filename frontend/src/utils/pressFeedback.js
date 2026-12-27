/**
 * Pressed look on touch screens: `:active` appears late or not at all there, so the control under
 * the finger carries `data-ml-down` until it is released. Styled together with `:active` in the CSS.
 */
const CONTROLS = [
    '.goal-pick .chip',
    '.question-step167',
    '.hb-card .hb-save',
    '.hb-save.hb-save--named',
    '.feedback .save-btn',
    '.be .speak-btn:not(.is-playing)',
    '.be .be__save',
    '.auth12 .field__action',
    '.account .field__action',
    '.topbar__toggle',
    '.topbar .bell13 .icon-btn',
    '.support__chat .support__topics button',
    '.stage .feedback-sound',
    '.player-main .player__rate',
    '.p12-work .player__rate',
    '.v-library .v-tabs button',
    '.hist .chip',
    '.original-book .book__tabs .book__tab',
    '.p12-numbers button',
    '.account .acct-goal',
    '.wc__actions .speak-btn--text',
    '.support__chat .convo__send',
    '.be .speak-btn.is-playing',
    '.dash .more-link',
    '.today__edit',
    '.rec15-focus a',
    '.title16 a',
    '.auth12 .link',
    '.auth12 .auth-back',
    '.stage .choice',
    '.p12-work .choice',
    '.hb-card .hb-read-action',
    '.v-results .src-card .btn',
    '.wc .wc__actions .btn',
].join(',');

let held = null;
function release() {
    held?.removeAttribute('data-ml-down');
    held = null;
}
function press(e) {
    if (e.pointerType === 'mouse' || !e.isPrimary) return;
    release();
    const control = e.target.closest?.(CONTROLS);
    if (!control || control.matches(':disabled, [aria-disabled=true]')) return;
    held = control;
    held.setAttribute('data-ml-down', '');
}

export function installPressFeedback() {
    document.addEventListener('pointerdown', press, { passive: true, capture: true });
    for (const event of ['pointerup', 'pointercancel', 'scroll', 'visibilitychange']) document.addEventListener(event, release, true);
    window.addEventListener('blur', release);
}

import Icon from '../Icon.jsx';

export default function SaveButton({ state, click }) {
    const active = state === 'saved' || state === 'removing';
    const busy = state === 'saving' || state === 'removing';
    return (
        <button
            type="button"
            className={'save-btn' + (active ? ' is-saved' : '')}
            onClick={click}
            disabled={busy}
            aria-live="polite"
            aria-pressed={active}
            aria-busy={busy}
            aria-label={active ? 'Đã lưu · Bỏ lưu khỏi Sổ tay' : 'Chưa lưu · Lưu vào Sổ tay'}
            title={active ? 'Bấm để bỏ lưu khỏi Sổ tay' : 'Lưu vào Sổ tay'}
        >
            <Icon name={active ? 'bookmark-filled' : 'bookmark'} size={16} />
            {busy ? (
                active ? (
                    'Đang bỏ lưu…'
                ) : (
                    'Đang lưu…'
                )
            ) : active ? (
                <>
                    <span className="saved15">Đã lưu</span>
                    <span className="undo15">Bỏ lưu</span>
                </>
            ) : state === 'removed' ? (
                'Chưa lưu'
            ) : (
                'Lưu vào Sổ tay'
            )}
        </button>
    );
}

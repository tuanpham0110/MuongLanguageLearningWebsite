import Icon from '../Icon.jsx';

export default function SessionBar({ title, count, value, onExit, exitLabel, children }) {
    return (
        <header className="session-bar">
            <button type="button" className="icon-btn" onClick={onExit} aria-label={exitLabel}>
                <Icon name="x" size={24} />
            </button>
            <div className="session-bar__title">
                <strong>{title}</strong>
                {count && <small>{count}</small>}
            </div>
            {children}
            <div
                className="session-bar__progress"
                role="progressbar"
                aria-label="Tiến độ"
                aria-valuemin={0}
                aria-valuemax={100}
                aria-valuenow={Math.round(value)}
            >
                <span style={{ width: `${value}%` }} />
            </div>
        </header>
    );
}

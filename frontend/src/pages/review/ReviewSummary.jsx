import Icon from '../../components/Icon.jsx';
import { Button, Ring } from '../../components/ui.jsx';
import ReviewFrame from './ReviewFrame.jsx';
import { AFTER_HINT, FIRST_TRY, TO_REVIEW, sessionTitle, skillOf, toReview } from './board.js';

/** Result of a session, right after it or opened again from the history. */
export default function ReviewSummary({ record, byId, onHome, onRetry, onMore }) {
    const speaking = record.skill === 'speak';
    const count = (status) => record.items.filter((i) => i.status === status).length;
    const missed = toReview(record).filter((id) => byId.has(id));
    const total = record.items.length;
    const good = total - count(TO_REVIEW);
    const percent = Math.round((good * 100) / total);
    const rows = [
        { status: FIRST_TRY, icon: 'check-circle', label: speaking ? 'Đã tự tin' : 'Đúng lần đầu' },
        !speaking && { status: AFTER_HINT, icon: 'bulb', label: 'Sau gợi ý' },
        { status: TO_REVIEW, icon: 'refresh', label: speaking ? 'Cần luyện thêm' : 'Cần ôn thêm' },
    ].filter(Boolean);

    return (
        <ReviewFrame
            title={`Ôn tập · ${skillOf(record.skill).title}`}
            count="Kết quả"
            value={100}
            onExit={onHome}
            exitLabel="Về trang Ôn tập"
            step="result"
        >
            <div className="result finish18">
                <div className="result__hero">
                    <div className="result__score">
                        <Ring value={percent} size={148} stroke={14}>
                            <strong className="ring__num ring__num--md">{percent}%</strong>
                        </Ring>
                        <span className={`result__badge ${good < total ? 'is-fail' : 'is-pass'}`}>
                            {good}/{total} {speaking ? 'tự tin' : 'câu đúng'}
                        </span>
                    </div>
                    <div className="result__copy">
                        <h1>Hoàn thành phiên ôn!</h1>
                        <p>
                            {sessionTitle(record)} · {total} câu
                        </p>
                        <ul className="result__rows">
                            {rows.map(({ status, icon, label }) => (
                                <li key={status}>
                                    <span className={`result__icon ${status === TO_REVIEW && count(status) ? 'is-warn' : ''}`}>
                                        <Icon name={icon} size={20} />
                                    </span>
                                    <span className="result__label">{label}</span>
                                    <strong>{count(status)} câu</strong>
                                </li>
                            ))}
                        </ul>
                    </div>
                </div>
                {missed.length > 0 && (
                    <section className="panel missed18">
                        <h2>Câu cần ôn lại</h2>
                        <dl>
                            {missed.map((id) => (
                                <div key={id}>
                                    <dt lang="mtq">{byId.get(id).text}</dt>
                                    <dd>{byId.get(id).meaning}</dd>
                                </div>
                            ))}
                        </dl>
                    </section>
                )}
                <div className="result__actions">
                    <Button variant="outline" iconLeft="arrow-left" onClick={onHome}>
                        Về Ôn tập
                    </Button>
                    <Button iconLeft="refresh" onClick={missed.length ? () => onRetry(missed) : onMore}>
                        {missed.length ? `Ôn lại ${missed.length} câu` : 'Luyện thêm'}
                    </Button>
                </div>
            </div>
        </ReviewFrame>
    );
}

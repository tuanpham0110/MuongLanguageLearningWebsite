import { useState } from 'react';
import Icon from './Icon.jsx';
import { Button, ErrorState, Skeleton } from './ui.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import useAsync from '../hooks/useAsync.js';
import { feedback } from '../services/api.js';

const MAX_LENGTH = 500;

const RATING_LABELS = ['', 'Rất tệ', 'Chưa tốt', 'Tạm được', 'Tốt', 'Rất tốt'];

export const FEEDBACK_STATUS = {
    pending: { text: 'Chờ duyệt', tone: 'sand' },
    approved: { text: 'Đã đăng', tone: 'leaf' },
    hidden: { text: 'Không đăng', tone: 'muted' },
};

const dateOf = (at) => new Date(at).toLocaleDateString('vi-VN');

function Stars({ value }) {
    return (
        <span className="stars" role="img" aria-label={`${value} trên 5 sao`}>
            {[1, 2, 3, 4, 5].map((item) => (
                <Icon key={item} name="star" size={20} className={item <= Math.round(value) ? 'is-on' : ''} />
            ))}
        </span>
    );
}

export function FeedbackCard({ entry, status, children }) {
    return (
        <li className="fb__card">
            <div className="fb__who">
                <span className="fb__avatar" aria-hidden="true">
                    {entry.name.trim().charAt(0).toUpperCase() || '?'}
                </span>
                <span>
                    <strong>{entry.name}</strong>
                    <small>{dateOf(entry.at)}</small>
                </span>
                {status && <span className={`tag tag--${status.tone}`}>{status.text}</span>}
            </div>
            <Stars value={entry.rating} />
            <p>{entry.body}</p>
            {children && <div className="fb__actions">{children}</div>}
        </li>
    );
}

function ReviewForm({ mine, onDone, onCancel }) {
    const toast = useToast();
    const [rating, setRating] = useState(mine?.rating ?? 0);
    const [value, setValue] = useState(mine?.body ?? '');
    const [problem, setProblem] = useState('');
    const [busy, setBusy] = useState(false);
    async function submit(event) {
        event.preventDefault();
        if (!rating) return setProblem('Hãy chọn số sao.');
        if (value.trim().length < 10) return setProblem('Hãy viết ít nhất 10 ký tự.');
        setProblem('');
        setBusy(true);
        try {
            await feedback.save(rating, value.trim());
            toast('Cảm ơn bạn! Góp ý sẽ hiện sau khi được duyệt.');
            onDone();
        } catch (error) {
            setProblem(error.message);
        } finally {
            setBusy(false);
        }
    }
    return (
        <form className="rate175" onSubmit={submit}>
            <fieldset>
                <legend>Bạn thấy MUONGLAB thế nào?</legend>
                <p>Chia sẻ trải nghiệm học của bạn để tụi mình cải thiện mỗi ngày.</p>
                <span className="stars stars--pick">
                    {[1, 2, 3, 4, 5].map((item) => (
                        <label key={item} className={item <= rating ? 'is-on' : ''}>
                            <input
                                type="radio"
                                name="fb-rating"
                                value={item}
                                checked={rating === item}
                                onChange={() => setRating(item)}
                                className="sr-only"
                            />
                            <span className="sr-only">
                                {item} sao, {RATING_LABELS[item].toLowerCase()}
                            </span>
                            <Icon name="star" size={22} className={item <= rating ? 'is-on' : ''} />
                        </label>
                    ))}
                    <span aria-hidden="true">{RATING_LABELS[rating]}</span>
                </span>
            </fieldset>
            <div className="send175">
                <div className="entry175">
                    <textarea
                        id="fb-body"
                        rows={1}
                        maxLength={MAX_LENGTH}
                        value={value}
                        onChange={(event) => {
                            setValue(event.target.value);
                            setProblem('');
                        }}
                        placeholder="Viết góp ý ngắn gọn…"
                        aria-label="Góp ý của bạn"
                        aria-describedby="fb-note"
                    />
                    <Button type="submit" disabled={busy}>
                        {busy ? 'Đang gửi…' : onCancel ? 'Lưu góp ý' : 'Gửi góp ý'}
                    </Button>
                    {onCancel && (
                        <Button type="button" variant="outline" onClick={onCancel}>
                            Hủy
                        </Button>
                    )}
                </div>
                <small id="fb-note">
                    Tối thiểu 10 ký tự · {value.length}/{MAX_LENGTH} · Tên tài khoản sẽ hiện cùng góp ý sau khi được duyệt.
                </small>
                {problem && (
                    <p className="fb__error" role="alert">
                        {problem}
                    </p>
                )}
            </div>
        </form>
    );
}

export default function Reviews() {
    const { user } = useAuth();
    const toast = useToast();
    const { data, error, reload } = useAsync(() => feedback.list(), []);
    const [editing, setEditing] = useState(false);
    async function removeMine() {
        try {
            await feedback.remove();
            toast('Đã xoá góp ý của bạn');
            reload();
        } catch (error) {
            toast(error.message, { tone: 'error' });
        }
    }
    const others = data?.items.filter((item) => !item.mine) ?? [];
    return (
        <section className="panel review175" aria-label="Đánh giá MUONGLAB">
            {error ? (
                <ErrorState title="Không tải được góp ý" onRetry={reload}>
                    {error.message}
                </ErrorState>
            ) : !data ? (
                <Skeleton h={96} r={12} />
            ) : (
                <>
                    {data.mine && !editing ? (
                        <ul className="fb__list fb__mine" aria-label="Góp ý của bạn">
                            <FeedbackCard entry={{ ...data.mine, name: user?.name || 'Bạn' }} status={FEEDBACK_STATUS[data.mine.status]}>
                                <Button size="sm" variant="outline" iconLeft="pencil" onClick={() => setEditing(true)}>
                                    Sửa
                                </Button>
                                <Button size="sm" variant="danger" onClick={removeMine}>
                                    Xoá
                                </Button>
                            </FeedbackCard>
                        </ul>
                    ) : (
                        <ReviewForm
                            key={data.mine?.at ?? 'new'}
                            mine={data.mine}
                            onCancel={data.mine ? () => setEditing(false) : undefined}
                            onDone={() => {
                                setEditing(false);
                                reload();
                            }}
                        />
                    )}
                    {others.length > 0 && (
                        <details>
                            <summary>Đánh giá của người học · {data.average}/5</summary>
                            <ul className="fb__list">
                                {others.map((item) => (
                                    <FeedbackCard key={item.id} entry={item} />
                                ))}
                            </ul>
                        </details>
                    )}
                </>
            )}
        </section>
    );
}

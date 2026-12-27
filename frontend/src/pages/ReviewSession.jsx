import { useState, useEffect } from 'react';
import { useNavigate, useSearchParams } from 'react-router-dom';
import AssistantButton from '../components/AssistantButton.jsx';
import { openChat } from '../components/ChatBox.jsx';
import Icon from '../components/Icon.jsx';
import NextSteps from '../components/NextSteps.jsx';
import ExerciseStage from '../components/learn/ExerciseStage.jsx';
import SessionBar from '../components/learn/SessionBar.jsx';
import { Button, EmptyState, ErrorState, Skeleton } from '../components/ui.jsx';
import useAsync from '../hooks/useAsync.js';
import { notebook, review } from '../services/api.js';
import { formatDue } from '../utils/format.js';

/** Focused review session over due (or explicitly chosen) SRS cards. */
export default function ReviewSession() {
    const [params] = useSearchParams();
    const navigate = useNavigate();
    const ids = (params.get('items') || '').split(',').filter(Boolean);
    // ?scope=all = "Ôn trước hạn": every card still being learned, without a long list of ids in the URL
    const scope = params.get('scope') === 'all' ? 'all' : 'due';
    const { data, error, loading, reload } = useAsync(
        () => review.queue(ids.length ? { itemIds: ids } : { scope }),
        [params.get('items'), scope]
    );
    const [i, setI] = useState(0);
    const [log, setLog] = useState([]);

    useEffect(() => {
        setI(0);
        setLog([]);
    }, [data]);
    const shell = (children, progress) => (
        <div data-component="Learning/Player" className="player-page">
            <SessionBar
                title="Ôn tập"
                count={progress?.count}
                value={progress?.value ?? 0}
                onExit={() => navigate('/on-tap')}
                exitLabel="Rời phiên ôn"
            >
                <AssistantButton mobile={true} />
            </SessionBar>
            <div className="player-shell player-shell--single">
                <main className="player-main" id="main">
                    {children}
                </main>
            </div>
            <AssistantButton mobile={false} />
        </div>
    );

    if (error) return shell(<ErrorState onRetry={reload}>{error.message}</ErrorState>);
    if (loading) return shell(<Skeleton h={420} r={24} />);
    if (!data.length) {
        return shell(
            <EmptyState
                title="Hôm nay không có câu cần ôn"
                mood="cheer"
                action={
                    <Button to="/on-tap" variant="primary">
                        Về Ôn tập
                    </Button>
                }
            >
                Bạn đã ôn hết. Câu tiếp theo sẽ quay lại đúng lịch.
            </EmptyState>
        );
    }

    const done = i >= data.length;
    const card = data[i];
    // not due yet: a correct answer is extra practice and leaves the schedule alone (the server decides)
    const early = !done && card.due != null && card.due > Date.now();

    return shell(
        <>
            {done ? (
                <div className="result result--compact">
                    <h1>Xong phiên ôn</h1>
                    <p>
                        Đúng <strong>{log.filter((l) => l.correct).length}</strong>/{log.length} câu
                        {log.some((l) => l.mastered) && ` · ${log.filter((l) => l.mastered).length} câu đã thuộc`}.
                    </p>
                    <ul className="review-log">
                        {log.map((l) => (
                            <li key={l.itemId}>
                                <Icon name={l.correct ? 'check-circle' : 'x-circle'} size={20} className={l.correct ? 'ok' : 'bad'} />
                                <span>{l.label}</span>
                                <small>{l.mastered ? 'Đã thuộc' : l.early ? `Luyện thêm · ${formatDue(l.due)}` : formatDue(l.due)}</small>
                            </li>
                        ))}
                    </ul>
                    <NextSteps
                        steps={[
                            log.some((item) => !item.correct) && {
                                to: '/so-tay?tab=mine',
                                icon: 'brain',
                                title: 'Từ vựng chưa thành thạo',
                                why: 'Lật thẻ các từ trong câu vừa sai.',
                            },
                            { to: '/bai-hoc', icon: 'book', title: 'Học bài tiếp theo', why: 'Tiếp tục lộ trình sau khi ôn.' },
                            { to: '/on-tap', icon: 'target', title: 'Về Ôn tập', why: 'Chọn kỹ năng khác để luyện.' },
                        ]}
                    />
                </div>
            ) : (
                <>
                    <p className="review-origin">
                        <Icon name="refresh" size={16} /> Câu từ Bài {card.lessonNumber} · bạn đã sai {card.wrong} lần
                        {early && ' · ôn trước hạn: trả lời đúng không đổi lịch ôn, trả lời sai thì ôn lại từ đầu'}
                    </p>
                    <ExerciseStage
                        key={card.itemId}
                        item={card.item}
                        allowRetry={false}
                        allowSkip={false}
                        onAnswer={async (resp) => {
                            const r = await review.answer(card.itemId, resp, card.reviewToken);
                            setLog((x) => [...x, { itemId: card.itemId, label: card.label, ...r }]);
                            return r;
                        }}
                        onRate={async (rating) => {
                            if (log.some((l) => l.itemId === card.itemId))
                                throw new Error('Đánh giá cho câu này đã được ghi nhận. Bấm “Câu tiếp” để ôn câu sau.');
                            const r = await review.answer(card.itemId, rating, card.reviewToken);
                            setLog((x) => [...x, { itemId: card.itemId, label: card.label, ...r }]);
                        }}
                        onSave={async (p, remove) => {
                            await (remove ? notebook.remove(p.type + ':' + p.ref) : notebook.save(p));
                        }}
                        onAsk={({ correct }) =>
                            openChat(
                                card.part === 'shadow'
                                    ? 'Mình cần lưu ý gì khi nói câu này?'
                                    : correct
                                      ? 'Giải thích thêm cho mình về câu này.'
                                      : 'Vì sao câu trả lời của mình chưa đúng?',
                                { lessonId: card.lessonId, itemId: card.itemId, label: `Câu ôn từ Bài ${card.lessonNumber}` },
                                { send: true }
                            )
                        }
                        onNext={() => setI((x) => x + 1)}
                        nextLabel={i + 1 === data.length ? 'Xem kết quả' : 'Câu tiếp'}
                    />
                </>
            )}
        </>,
        { count: done ? 'Kết quả' : `Câu ${i + 1}/${data.length}`, value: (Math.min(i, data.length) / data.length) * 100 }
    );
}

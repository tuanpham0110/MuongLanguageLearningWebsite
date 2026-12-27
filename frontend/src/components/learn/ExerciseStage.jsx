import { useState, useEffect, useRef } from 'react';
import Icon from '../Icon.jsx';
import SourceCitation from '../SourceCitation.jsx';
import { BuildExercise, ListenExercise, fromSubmission, toSubmission } from './Exercises.jsx';
import FeedbackSoundToggle from './FeedbackSoundToggle.jsx';
import SaveButton from './SaveButton.jsx';
import ShadowExercise from './ShadowExercise.jsx';
import { Alert, Button, SkillBadge } from '../ui.jsx';
import useFeedbackSound from '../../hooks/useFeedbackSound.js';

const HEAD = {
    listen: { icon: 'headphones', title: 'Nghe và chọn đáp án đúng' },
    build: { icon: 'puzzle', title: 'Lắp khung câu' },
    shadow: { icon: 'mic', title: 'Nghe và nhại lại câu vừa nghe' },
};

export function Feedback({ hideFeedbackMascot = false, result, saveState, onSave, mode, ask, hint }) {
    const ok = result.correct;
    const note = hint || result.explain || result.translation;
    return (
        <div className={`feedback ${ok ? 'feedback--ok' : 'feedback--bad'}`} role="status" aria-live="polite">
            <div className="feedback__row">
                <span className="feedback__icon">
                    <Icon name={ok ? 'check' : 'x'} size={20} strokeWidth={2.75} />
                </span>
                <div className="feedback__text">
                    <strong>{ok ? (mode === 'retry' ? 'Đúng rồi!' : 'Chính xác!') : 'Chưa đúng'}</strong>
                    {!hint && result.answer != null && (
                        <span>
                            Đáp án: <b>{Array.isArray(result.answer) ? result.answer.join(' ') : result.answer}</b>
                        </span>
                    )}
                </div>
                {onSave && <SaveButton state={saveState} click={onSave} />}
            </div>
            {note && (
                <div className="feedback__row feedback__explain">
                    <span className="feedback__icon feedback__icon--soft">
                        <Icon name="book" size={20} />
                    </span>
                    <div className="feedback__text">
                        <strong>{hint ? 'Gợi ý' : result.explain ? 'Giải thích' : 'Dịch nghĩa'}</strong>
                        <span>{note}</span>
                    </div>
                    {ask}
                </div>
            )}
            {!note && ask}
            {!hideFeedbackMascot && !ok && <img className="feedback__mascot" src="/assets/mascot-point.webp" alt="" />}
        </div>
    );
}

/**
 * One exercise with its own check / feedback / footer.
 * Used by both the lesson player and review sessions.
 */
export default function ExerciseStage({
    hideFeedbackMascot = false,
    item,
    initial,
    onAnswer,
    onRate,
    onNext,
    nextLabel = 'Câu tiếp',
    onPrev,
    onSave,
    saved = false,
    allowRetry = true,
    allowSkip = true,
    autoPlay = true,
    headline,
    onAsk,
    againText = 'Đã thêm vào danh sách ôn tập',
}) {
    const [response, setResponse] = useState(() => fromSubmission(item, initial?.response ?? null));
    const [result, setResult] = useState(initial?.result ?? null);
    const [rating, setRating] = useState(initial?.rating ?? null);
    const [mode, setMode] = useState('first');
    const [busy, setBusy] = useState(false);
    const [error, setError] = useState('');
    const [saveState, setSaveState] = useState(saved ? 'saved' : 'idle');
    const playerRef = useRef(null);
    const isShadow = item.part === 'shadow';
    const sound = useFeedbackSound();

    // keyboard: 1–4 / A–D choose, Enter check/continue, R replay
    useEffect(() => {
        setSaveState((prev) => (saved ? 'saved' : prev === 'removed' ? 'removed' : 'idle'));
    }, [saved, item.id]);

    async function check() {
        if (!busy && response != null && !result) {
            sound.prepare();
            setBusy(true);
            setError('');
            try {
                const r = await onAnswer(toSubmission(item, response));
                setResult(r);
                sound.play(r.correct);
            } catch (e) {
                setError(e.message || 'Không gửi được câu trả lời. Vui lòng thử lại.');
            } finally {
                setBusy(false);
            }
        }
    }

    async function rate(value) {
        if (busy) return;
        setBusy(true);
        setError('');
        try {
            await onRate(value);
            setRating(value);
        } catch (e) {
            setError(e.message || 'Không lưu được đánh giá. Vui lòng thử lại.');
        } finally {
            setBusy(false);
        }
    }

    async function save() {
        if (!onSave || !['saved', 'idle', 'removed'].includes(saveState)) return;
        const removing = saveState === 'saved';
        setError('');
        setSaveState(removing ? 'removing' : 'saving');
        try {
            await onSave(item.save, removing);
            setSaveState(removing ? 'removed' : 'saved');
        } catch {
            setSaveState(saveState);
            setError(removing ? 'Chưa bỏ lưu được. Vui lòng thử lại.' : 'Chưa lưu được vào Sổ tay. Vui lòng thử lại.');
        }
    }

    function retry() {
        setResult(null);
        setResponse(null);
        setMode('retry');
    }
    const answered = isShadow ? !!rating : !!result;
    const stageRef = useRef(null);
    useEffect(() => {
        if (!answered) return;
        const element = requestAnimationFrame(() => {
            const card = stageRef.current;
            const feedback = card?.querySelector('.feedback');
            const foot = card?.querySelector('.stage__foot');
            if (!feedback || !foot) return;
            const bottom = feedback.getBoundingClientRect().bottom;
            const edge = foot.getBoundingClientRect().top;
            if (bottom > edge - 6)
                window.scrollBy({
                    top: bottom - edge + 12,
                    behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
                });
        });
        return () => cancelAnimationFrame(element);
    }, [answered, item.id]);
    useEffect(() => {
        const onKey = (e) => {
            if (e.defaultPrevented || e.altKey || e.ctrlKey || e.metaKey) return;
            if (e.target.closest?.('input, textarea, [role="dialog"]')) return;
            const k = e.key.toLowerCase();
            if (k === 'r') {
                playerRef.current?.play();
                return;
            }
            if (e.key === 'Enter') {
                if (e.target.tagName === 'BUTTON' && !e.target.classList.contains('stage__primary')) return;
                e.preventDefault();
                if (answered) {
                    onNext();
                } else if (!isShadow) check();
                return;
            }
            if (result || isShadow || item.kind === 'order') return;
            const map = { 1: 0, 2: 1, 3: 2, 4: 3, a: 0, b: 1, c: 2, d: 3 };
            if (k in map && item.options?.[map[k]] != null) setResponse(item.options[map[k]]);
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    });

    const head = HEAD[item.part];
    const blindRetry =
        allowRetry && result && !result.correct && (item.part === 'listen' || (item.part === 'build' && item.kind !== 'order'));
    const visibleResult = blindRetry ? { correct: false, hideSolution: true } : result;
    const ask =
        onAsk && (result || rating) ? (
            <Button
                type="button"
                variant="outline"
                size="sm"
                className="feedback-ask1611"
                iconLeft="sparkle"
                onClick={() => onAsk({ correct: isShadow ? rating !== 'again' : result.correct })}
            >
                Hỏi Ếch Mường
            </Button>
        ) : null;
    return (
        <div data-component="Exercise/Stage" className="stage" ref={stageRef}>
            <header className="stage__head">
                <SkillBadge skill={{ listen: 'listen', build: 'grammar', shadow: 'speak' }[item.part]} size={24} className="stage__icon" />
                <div>
                    <h2>{headline || (isShadow ? head.title : item.prompt || head.title)}</h2>
                    <p>
                        {item.part === 'build'
                            ? item.kind === 'order'
                                ? 'Bấm các từ theo đúng thứ tự.'
                                : 'Chọn từ còn thiếu.'
                            : isShadow
                              ? item.prompt || 'Nghe câu mẫu, ghi âm và so sánh.'
                              : 'Bấm nút phát để nghe lại.'}
                    </p>
                </div>
                {!isShadow && <FeedbackSoundToggle />}
            </header>
            <div data-component="Exercise/Question" className="stage__card">
                {item.imageUrl && <img className="stage__image" src={item.imageUrl} alt="Hình minh hoạ cho câu hỏi" loading="lazy" />}
                {item.part === 'listen' && (
                    <ListenExercise
                        item={item}
                        response={response}
                        setResponse={setResponse}
                        result={visibleResult}
                        playerRef={playerRef}
                        autoPlay={autoPlay && !result}
                    />
                )}
                {item.part === 'build' && (
                    <BuildExercise item={item} response={response} setResponse={setResponse} result={visibleResult} playerRef={playerRef} />
                )}
                {isShadow && (
                    <ShadowExercise
                        item={item}
                        rating={rating}
                        onRate={rate}
                        playerRef={playerRef}
                        busy={busy}
                        autoPlay={autoPlay && !rating}
                    />
                )}
            </div>
            {result && (
                <Feedback
                    hideFeedbackMascot={hideFeedbackMascot}
                    result={visibleResult}
                    ask={ask}
                    hint={
                        blindRetry
                            ? item.part === 'listen'
                                ? 'Nghe lại rồi thử chọn đáp án khác.'
                                : 'Đọc lại câu rồi thử chọn từ khác.'
                            : null
                    }
                    mode={mode}
                    saveState={saveState}
                    onSave={item.save && onSave ? save : null}
                />
            )}
            {!blindRetry && (result || rating) && <SourceCitation reference={item.reference} />}
            {isShadow && rating && (
                <div
                    className={`feedback ${rating === 'skip' ? 'feedback--skip' : rating === 'again' ? 'feedback--mid' : 'feedback--ok'}`}
                    role="status"
                >
                    <div className="feedback__row">
                        <span className="feedback__icon">
                            <Icon name={rating === 'skip' ? 'x' : rating === 'again' ? 'refresh' : 'check'} size={20} strokeWidth={2.5} />
                        </span>
                        <div className="feedback__text">
                            <strong>{rating === 'again' ? againText : rating === 'skip' ? 'Đã bỏ qua câu này' : 'Đã thực hành!'}</strong>
                            <span>
                                “{item.text}” nghĩa là “{item.meaning}”.
                            </span>
                        </div>
                        {item.save && onSave && <SaveButton state={saveState} click={save} />}
                    </div>
                    {ask}
                </div>
            )}
            {error && <Alert tone="danger">{error}</Alert>}
            <footer data-component="Exercise/Actions" className="stage__foot">
                <div className="stage__secondary">
                    {onPrev && (
                        <Button variant="outline" size="lg" className="question-step167" iconLeft="arrow-left" onClick={onPrev}>
                            Câu trước
                        </Button>
                    )}
                    {result && !result.correct && allowRetry && (
                        <Button variant="outline" iconLeft="refresh" onClick={retry}>
                            Thử lại
                        </Button>
                    )}
                    {isShadow && !rating && allowSkip && (
                        <Button variant="outline" size="lg" className="question-step167" onClick={() => rate('skip')} disabled={busy}>
                            Bỏ qua câu này
                        </Button>
                    )}
                </div>
                {answered ? (
                    <Button
                        variant="primary"
                        className={nextLabel === 'Câu tiếp' ? 'stage__primary question-step167' : 'stage__primary'}
                        iconRight="arrow-right"
                        onClick={onNext}
                    >
                        {nextLabel}
                    </Button>
                ) : isShadow ? (
                    <Button variant="primary" className="stage__primary" iconRight="arrow-right" disabled={true}>
                        {nextLabel}
                    </Button>
                ) : (
                    <Button
                        variant="primary"
                        className="stage__primary"
                        onClick={check}
                        disabled={response == null || (Array.isArray(response) && !response.length)}
                        loading={busy}
                    >
                        Kiểm tra
                    </Button>
                )}
            </footer>
        </div>
    );
}

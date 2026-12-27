import { useState, useEffect, useRef, useMemo, useCallback } from 'react';
import { Link, useNavigate, useParams } from 'react-router-dom';
import AssistantButton from '../components/AssistantButton.jsx';
import { openChat } from '../components/ChatBox.jsx';
import Icon from '../components/Icon.jsx';
import Modal from '../components/Modal.jsx';
import SourceCitation from '../components/SourceCitation.jsx';
import ExerciseStage from '../components/learn/ExerciseStage.jsx';
import SessionBar from '../components/learn/SessionBar.jsx';
import { Button, Ring, Skeleton } from '../components/ui.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import { SKILLS } from '../data/skills.js';
import { notebook } from '../services/api.js';
import { createLessonAdapter, createPreviewAdapter, createTrialAdapter } from '../services/trial.js';
import { answerFeedback } from '../utils/learning.js';

/* ───────────── Intro ───────────── */
function Intro({ data, steps, onStart, resumed }) {
    return (
        <div data-component="Learning/Intro" className="intro">
            <div className="intro__head">
                <span className="tag tag--leaf">
                    Chặng {data.stage.id}: {data.stage.title}
                </span>
                <h1>
                    Bài {data.lesson.number}: {data.lesson.title}
                </h1>
                <p>
                    Khoảng {data.lesson.minutes} phút · {steps.length} câu luyện tập
                </p>
            </div>
            {data.lesson.goals?.length > 0 && (
                <div className="intro__goals">
                    <h3>Sau bài này bạn sẽ</h3>
                    <ul>
                        {data.lesson.goals.map((g) => (
                            <li key={g}>
                                <Icon name="check" size={16} strokeWidth={2.5} /> {g}
                            </li>
                        ))}
                    </ul>
                </div>
            )}
            {data.lesson.references?.map((reference) => (
                <SourceCitation key={reference.url} reference={reference} />
            ))}
            <ol className="intro__parts">
                {data.parts.map((p, i) => (
                    <li key={p.key}>
                        <span className="intro__num">{i + 1}</span>
                        <Icon name={p.icon} size={24} />
                        <div>
                            <strong>{p.title}</strong>
                            <span>
                                {p.subtitle} · {p.items.length} câu
                            </span>
                        </div>
                    </li>
                ))}
            </ol>
            <p className="intro__rule">
                <Icon name="info" size={16} />
                <span>
                    Trả lời đúng ngay lần đầu từ <b>{data.threshold}%</b> số câu nghe và ghép câu để mở khoá bài tiếp theo. Phần luyện nói
                    nhại theo được ghi nhận là đã thực hành.
                </span>
            </p>
            <p className="intro__keys">
                <Icon name="keyboard" size={16} />
                <span>
                    Phím tắt: <kbd>1</kbd>-<kbd>4</kbd> chọn đáp án · <kbd>Enter</kbd> kiểm tra / tiếp tục · <kbd>R</kbd> nghe lại
                </span>
            </p>
            <Button size="lg" variant="primary" iconRight="arrow-right" onClick={onStart}>
                {resumed ? 'Học tiếp' : 'Bắt đầu học'}
            </Button>
        </div>
    );
}

/* ───────────── Stage transition ───────────── */
function StageTransition({ t: t2 }) {
    const { from, to } = t2;
    return (
        <section className="stx" aria-label={`Hoàn thành chặng ${from.id}`}>
            <div className="stx__confetti" aria-hidden="true">
                {Array.from({ length: 18 }, (_, i) => (
                    <i key={i} style={{ '--i': i }} />
                ))}
            </div>
            <p className="stx__kicker">
                <Icon name="trophy" size={16} /> Cột mốc mới
            </p>
            <h2 className="stx__title">Bạn đã hoàn thành Chặng {from.id}!</h2>
            <div className="stx__track">
                <div className={`stx__node stx__node--${from.tone} is-done`}>
                    <span className="stx__medal">
                        <b>{from.code}</b>
                        <span className="stx__tick">
                            <Icon name="check" size={16} strokeWidth={3} />
                        </span>
                    </span>
                    <strong>{from.title}</strong>
                    <small>{from.lessons} bài · 100%</small>
                </div>

                <div className="stx__path" aria-hidden="true">
                    <svg viewBox="0 0 240 60" preserveAspectRatio="none">
                        <path className="stx__road" d="M4 40 C60 4 120 64 176 22 S230 18 236 30" />
                        <path className="stx__road-fill" d="M4 40 C60 4 120 64 176 22 S230 18 236 30" />
                    </svg>
                    <img src="/assets/logo-mark.webp" alt="" className="stx__walker" />
                </div>

                {to ? (
                    <div className={`stx__node stx__node--${to.tone} ${to.unlocked ? 'is-open' : ''}`}>
                        <span className="stx__medal">
                            <b>{to.code}</b>
                            <span className="stx__lock">
                                <Icon name="lock" size={16} />
                            </span>
                        </span>
                        <strong>{to.title}</strong>
                        <small>{to.unlocked ? 'Vừa mở khoá' : 'Đang khoá'}</small>
                    </div>
                ) : (
                    <div className="stx__node stx__node--finish is-open">
                        <span className="stx__medal">
                            <Icon name="flag" size={24} />
                        </span>
                        <strong>Về đích</strong>
                        <small>Hoàn thành lộ trình</small>
                    </div>
                )}
            </div>
            {to && (
                <div className="stx__next">
                    <p>
                        {to.ready
                            ? to.summary
                            : `Chặng ${to.id} đã mở khoá. Nội dung ${to.total} bài đang được đội ngũ chuyên môn biên soạn - bạn sẽ được học ngay khi có bài.`}
                    </p>
                </div>
            )}
        </section>
    );
}

/* ───────────── Result ───────────── */
function Result({ result, trial, onRetry, exitTo, reviewIntro }) {
    const { parts, score, passed, threshold } = result;
    const rows = [
        {
            icon: 'headphones',
            label: 'Bắc âm cầu',
            value: `${parts.listen.correct}/${parts.listen.total} đúng`,
            ok: parts.listen.correct === parts.listen.total,
        },
        {
            icon: 'puzzle',
            label: 'Lắp khung câu',
            value: `${parts.build.correct}/${parts.build.total} đúng`,
            ok: parts.build.correct === parts.build.total,
        },
        {
            icon: 'mic',
            label: 'Luyện nói',
            value: parts.shadow.practiced ? `Đã thực hành ${parts.shadow.practiced}/${parts.shadow.total} câu` : 'Chưa thực hành',
            ok: parts.shadow.practiced === parts.shadow.total,
        },
    ];
    const skills = [
        { key: 'listen', ...parts.listen },
        { key: 'grammar', ...parts.build },
    ].filter((item) => item.total);
    const strong = skills.filter((item) => item.correct / item.total >= 0.8);
    const weak = skills.filter((item) => item.correct / item.total < 0.8).sort((a, b) => a.correct / a.total - b.correct / b.total);
    const skillText = (skill) => `${SKILLS[skill.key].label} (${skill.correct}/${skill.total})`;
    return (
        <div className="result">
            {result.stageTransition && <StageTransition t={result.stageTransition} />}
            <div className="result__hero">
                <div className="result__score">
                    <Ring value={score} size={148} stroke={14}>
                        <strong className="ring__num ring__num--md">{score}%</strong>
                    </Ring>
                    <span className={`result__badge ${passed ? 'is-pass' : 'is-fail'}`}>
                        {passed ? `Đạt (từ ${threshold}%)` : `Cần đạt ${threshold}%`}
                    </span>
                </div>
                <div className="result__copy">
                    <h1>{passed ? `Hoàn thành bài ${result.number}!` : 'Chưa đạt, thử lại nhé'}</h1>
                    <p>
                        {passed
                            ? result.unlocked?.length
                                ? `Bạn đã mở khoá Bài ${result.unlocked[0].number}: ${result.unlocked[0].title}.`
                                : 'Kết quả đã được lưu.'
                            : `Bạn cần trả lời đúng ít nhất ${threshold}% để mở khoá bài tiếp theo.`}
                    </p>
                    <ul className="result__rows">
                        {rows.map((r) => (
                            <li key={r.label}>
                                <span className={`result__icon ${r.ok ? '' : 'is-warn'}`}>
                                    <Icon name={r.icon} size={20} />
                                </span>
                                <span className="result__label">{r.label}</span>
                                <strong>{r.value}</strong>
                            </li>
                        ))}
                    </ul>
                    <p className="result__analysis">
                        {strong.length > 0 && <span>Điểm mạnh: {strong.map(skillText).join(', ')}. </span>}
                        {weak.length > 0 && <span>Cần cải thiện: {weak.map(skillText).join(', ')}.</span>}
                    </p>
                </div>
            </div>
            <div className="result__actions">
                {trial ? (
                    <>
                        <Button variant="outline" iconLeft="refresh" onClick={onRetry}>
                            Học lại
                        </Button>
                        {exitTo ? (
                            <Button to={exitTo} iconRight="arrow-right">
                                Về trang soạn bài
                            </Button>
                        ) : (
                            <Button onClick={reviewIntro} iconRight="arrow-right">
                                Xem lại bài học
                            </Button>
                        )}
                    </>
                ) : !passed ? (
                    <>
                        <Button to="/bai-hoc" variant="outline" iconLeft="arrow-left">
                            Về Bài học
                        </Button>
                        <Button variant="primary" iconLeft="refresh" onClick={onRetry}>
                            Học lại
                        </Button>
                    </>
                ) : (
                    <>
                        <Button variant="outline" iconLeft="refresh" onClick={onRetry}>
                            Học lại
                        </Button>
                        <Button to="/bai-hoc" variant="primary" iconRight="arrow-right">
                            Học tiếp
                        </Button>
                    </>
                )}
            </div>
        </div>
    );
}

/* ───────────── Player ───────────── */
export default function LessonPlayer({ trial: isTrial = false, preview = false }) {
    const { lessonId } = useParams();
    const navigate = useNavigate();
    const toast = useToast();
    const { user } = useAuth();
    // an admin preview behaves like the trial: graded by the server, nothing is stored
    const trial = isTrial || preview;
    const adapter = useMemo(
        () => (preview ? createPreviewAdapter(lessonId) : isTrial ? createTrialAdapter() : createLessonAdapter(lessonId)),
        [preview, isTrial, lessonId]
    );

    const [state, setState] = useState({ loading: true, error: null, data: null });
    const [step, setStep] = useState(0);
    const [furthest, setFurthest] = useState(0);
    const [answers, setAnswers] = useState({});
    const [ratings, setRatings] = useState({});
    const [saved, setSaved] = useState(new Set());
    const [result, setResult] = useState(null);
    const [finishing, setFinishing] = useState(false);
    const finishingRef = useRef(false);
    const [confirmExit, setConfirmExit] = useState(false);
    const [nonce, setNonce] = useState(0);
    const backTo = preview ? `/quan-tri?tab=cms&lesson=${lessonId}` : trial ? '/' : '/bai-hoc';
    useEffect(() => {
        let alive = true;
        setState({ loading: true, error: null, data: null });
        setResult(null);
        adapter
            .start()
            .then((data) => {
                if (!alive) return;
                const items = data.parts.flatMap((p) => p.items);
                const a = data.session.answers || {};
                const r = Object.fromEntries(Object.entries(data.session.shadow || {}).map(([k, v]) => [k, v.rating]));
                const firstOpen = items.findIndex((it) => (it.part === 'shadow' ? !r[it.id] : !a[it.id]));
                const touched = Object.keys(a).length + Object.keys(r).length > 0;
                const start = touched ? (firstOpen === -1 ? items.length : firstOpen + 1) : Math.min(data.session.step || 0, items.length);
                setAnswers(a);
                setRatings(r);
                setStep(start);
                setFurthest(start);
                setState({ loading: false, error: null, data });
                if (data.contentChanged)
                    toast('Nội dung bài đã được cập nhật. Các câu đã làm được đối chiếu lại với nội dung hiện tại.', { tone: 'info' });
            })
            .catch((error) => alive && setState({ loading: false, error, data: null }));
        if (!trial && adapter.savedIds)
            adapter
                .savedIds()
                .then((s) => alive && setSaved(s))
                .catch(() => {});
        return () => {
            alive = false;
        };
    }, [adapter, trial, nonce, toast]);

    const data = state.data;
    const items = useMemo(() => (data ? data.parts.flatMap((p) => p.items) : []), [data]);
    const total = items.length;
    const onResult = step > total;
    const item = step >= 1 && step <= total ? items[step - 1] : null;
    const inProgress = !result && step > 0 && (Object.keys(answers).length > 0 || Object.keys(ratings).length > 0);

    const go = useCallback(
        (s) => {
            setStep(s);
            setFurthest((f) => Math.max(f, s));
            adapter.saveStep(s);
            window.scrollTo({ top: 0, behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
        },
        [adapter]
    );

    async function finish() {
        if (finishingRef.current) return;
        finishingRef.current = true;
        setFinishing(true);
        try {
            const r = await adapter.finish(data.contentVersion);
            setResult(r);
            setStep(total + 1);
            if (!trial && r.stageTransition?.to?.unlocked)
                toast(`Đã mở khoá Chặng ${r.stageTransition.to.id}: ${r.stageTransition.to.title}`);
            else if (!trial && r.passed && r.unlocked?.length) toast(`Đã mở khoá Bài ${r.unlocked[0].number}: ${r.unlocked[0].title}`);
        } catch (e) {
            toast(e.message || 'Không chấm được bài. Vui lòng thử lại.', { tone: 'error' });
        } finally {
            finishingRef.current = false;
            setFinishing(false);
        }
    }

    function next() {
        if (step >= total) finish();
        else go(step + 1);
    }

    async function retryLesson() {
        try {
            await adapter.restart();
        } catch {
            /* the server simply starts a fresh session next time */
        }
        setResult(null);
        setNonce((n) => n + 1);
    }

    function exit() {
        if (inProgress) setConfirmExit(true);
        else navigate(backTo);
    }

    /* ── states ── */
    if (state.loading) {
        return (
            <div data-component="Learning/Player" className="player-page">
                <div className="player-shell">
                    <div className="player-main">
                        <Skeleton h={56} r={999} />
                        <Skeleton h={88} r={18} style={{ marginTop: 24 }} />
                        <Skeleton h={320} r={24} style={{ marginTop: 16 }} />
                    </div>
                </div>
            </div>
        );
    }
    if (state.error) {
        const locked = state.error.status === 403;
        return (
            <div className="player-page player-page--center">
                <div className="locked-card">
                    <span className="locked-card__icon">
                        <Icon name={locked ? 'lock' : 'alert'} size={24} />
                    </span>
                    <h1>
                        {locked
                            ? state.error.code === 'soon'
                                ? 'Bài học đang được biên soạn'
                                : state.error.code === 'stage-locked'
                                  ? 'Chặng học đang khoá'
                                  : 'Bài học chưa được mở khoá'
                            : 'Không mở được bài học'}
                    </h1>
                    <p>{state.error.message}</p>
                    <div className="row-actions">
                        <Button to="/bai-hoc" variant="outline" iconLeft="arrow-left">
                            Về Bài học
                        </Button>
                        {!locked && (
                            <Button variant="primary" iconLeft="refresh" onClick={() => setNonce((n) => n + 1)}>
                                Thử lại
                            </Button>
                        )}
                    </div>
                </div>
            </div>
        );
    }

    // part boundaries for the rail
    let cursor = 1;
    const partRanges = data.parts.map((p) => {
        const r = { ...p, from: cursor, to: cursor + p.items.length - 1 };
        cursor += p.items.length;
        return r;
    });
    const activePart = item ? partRanges.find((p) => step >= p.from && step <= p.to)?.key : null;
    const isDone = (it) => (it.part === 'shadow' ? !!ratings[it.id] : !!answers[it.id]);

    return (
        <div data-component="Learning/Player" className="player-page">
            <SessionBar
                title={`Bài ${data.lesson.number}: ${data.lesson.title}`}
                count={item ? `Câu ${step}/${total}` : onResult ? 'Kết quả' : 'Giới thiệu'}
                value={result ? 100 : (items.filter(isDone).length / total) * 100}
                onExit={exit}
                exitLabel={preview ? 'Về trang soạn bài' : 'Rời bài học'}
            >
                {!trial && <AssistantButton mobile={true} />}
            </SessionBar>
            <div className="player-shell">
                {/* Rail */}
                <aside className="rail" aria-label="Các phần của bài học">
                    <p className="rail__stage">
                        Chặng {data.stage.id}: {data.stage.title}
                    </p>
                    <nav className="rail__nav">
                        <button className={`rail__item ${step === 0 ? 'is-active' : 'is-done'}`} onClick={() => go(0)} disabled={!!result}>
                            <span className="rail__icon">
                                <Icon name="guide" size={20} />
                            </span>
                            Giới thiệu bài học
                        </button>
                        {partRanges.map((p, i) => {
                            const done = p.items.every(isDone);
                            const reachable = p.from <= furthest && !result;
                            return (
                                <button
                                    key={p.key}
                                    className={`rail__item ${activePart === p.key ? 'is-active' : ''} ${done ? 'is-done' : ''}`}
                                    onClick={() => reachable && go(p.from)}
                                    disabled={!reachable}
                                >
                                    <span className="rail__icon">
                                        <Icon name={done ? 'check' : p.icon} size={20} strokeWidth={done ? 2.5 : 1.75} />
                                    </span>
                                    <span>
                                        Bài tập {i + 1}: {p.title}
                                        <small>
                                            {p.items.filter(isDone).length}/{p.items.length} câu
                                        </small>
                                    </span>
                                </button>
                            );
                        })}
                        <div className={`rail__item rail__item--static ${onResult ? 'is-active' : ''}`}>
                            <span className="rail__icon">
                                <Icon name="flag" size={20} />
                            </span>
                            Kết quả
                        </div>
                    </nav>
                    {data.best != null && !trial && <p className="rail__best">Kết quả tốt nhất: {data.best}%</p>}
                </aside>

                {/* Main */}
                <main className="player-main" id="main">
                    {step === 0 && (
                        <Intro
                            data={data}
                            steps={items}
                            resumed={furthest > 0 || Object.keys(answers).length > 0}
                            onStart={() => go(Math.max(1, furthest))}
                        />
                    )}
                    {item && (
                        <ExerciseStage
                            key={`${item.id}-${nonce}`}
                            hideFeedbackMascot={!trial}
                            item={item}
                            initial={
                                item.part === 'shadow'
                                    ? { rating: ratings[item.id] }
                                    : answers[item.id] && {
                                          response: answers[item.id].response,
                                          result: answerFeedback(answers[item.id]),
                                      }
                            }
                            onAnswer={async (resp) => {
                                const r = await adapter.answer(item.id, resp, data.contentVersion);
                                setAnswers((a) => ({
                                    ...a,
                                    [item.id]: a[item.id]
                                        ? { ...a[item.id], response: resp, retryCorrect: r.correct }
                                        : { ...r, response: resp },
                                }));
                                return r;
                            }}
                            onRate={async (rating) => {
                                await adapter.rate(item.id, rating, data.contentVersion);
                                setRatings((m) => ({ ...m, [item.id]: rating }));
                            }}
                            onSave={
                                adapter.save
                                    ? async (entry, remove) => {
                                          const id = entry.type + ':' + entry.ref;
                                          await (remove ? notebook.remove(id) : adapter.save(entry));
                                          setSaved((old) => {
                                              const next = new Set(old);
                                              if (remove) {
                                                  next.delete(id);
                                              } else {
                                                  next.add(id);
                                              }
                                              return next;
                                          });
                                      }
                                    : null
                            }
                            saved={item.save ? saved.has(`${item.save.type}:${item.save.ref}`) : false}
                            onAsk={
                                trial
                                    ? null
                                    : ({ correct }) =>
                                          openChat(
                                              item.part === 'shadow'
                                                  ? 'Mình cần lưu ý gì khi nói câu này?'
                                                  : correct
                                                    ? 'Giải thích thêm cho mình về câu này.'
                                                    : 'Vì sao câu trả lời của mình chưa đúng?',
                                              {
                                                  lessonId: data.lesson.id,
                                                  itemId: item.id,
                                                  label: `Bài ${data.lesson.number} · câu ${step}/${total}`,
                                              },
                                              { send: true }
                                          )
                            }
                            onNext={next}
                            nextLabel={step >= total ? (finishing ? 'Đang chấm…' : 'Xem kết quả') : 'Câu tiếp'}
                            onPrev={step > 1 ? () => go(step - 1) : undefined}
                        />
                    )}
                    {onResult && result && (
                        <Result
                            result={result}
                            trial={trial}
                            reviewIntro={() => go(0)}
                            onRetry={retryLesson}
                            exitTo={preview ? backTo : null}
                        />
                    )}
                    {preview && (
                        <p className="trial-note">
                            <Icon name="info" size={16} />
                            <span>
                                Xem trước{data.published === false ? ' bản nháp' : ''} - người học{' '}
                                {data.published === false ? 'chưa thấy bài này' : 'đang thấy bài này'}. Kết quả không được lưu.
                            </span>
                        </p>
                    )}

                    {isTrial && !user && step === 0 && (
                        <p className="trial-note">
                            <Icon name="info" size={16} />
                            <span>
                                Bạn đang học thử, kết quả không được lưu.{' '}
                                <Link to="/dang-ky" className="link">
                                    Tạo tài khoản
                                </Link>{' '}
                                để lưu tiến độ.
                            </span>
                        </p>
                    )}
                </main>
            </div>
            {!trial && <AssistantButton mobile={false} />}
            <Modal
                open={confirmExit}
                onClose={() => setConfirmExit(false)}
                title="Tạm dừng bài học?"
                footer={
                    <>
                        <Button variant="outline" onClick={() => setConfirmExit(false)}>
                            Học tiếp
                        </Button>
                        <Button variant="primary" onClick={() => navigate(backTo)}>
                            Thoát
                        </Button>
                    </>
                }
            >
                <p className="modal__lead">
                    {preview
                        ? 'Đây là bản xem trước, kết quả không được lưu.'
                        : trial
                          ? 'Bạn đang học thử nên kết quả sẽ không được lưu.'
                          : `Bạn đã làm ${Object.keys(answers).length + Object.keys(ratings).length}/${total} câu. Tiến độ đã được lưu tự động - lần sau bạn có thể học tiếp đúng câu đang dừng.`}
                </p>
            </Modal>
        </div>
    );
}

import { useCallback, useLayoutEffect, useState } from 'react';
import { useLocation, useSearchParams } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import Modal from '../components/Modal.jsx';
import { Button, EmptyState, ErrorState, Skeleton } from '../components/ui.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import useAsync from '../hooks/useAsync.js';
import { exams } from '../services/api.js';
import { fold } from './handbook/articles.js';
import ExamCard from './practice/ExamCard.jsx';
import ExamFilters from './practice/ExamFilters.jsx';
import { isAnswered } from './practice/ExamQuestion.jsx';
import PracticeHistory from './practice/PracticeHistory.jsx';
import PracticeResult from './practice/PracticeResult.jsx';
import PracticeRun from './practice/PracticeRun.jsx';
import { LEVELS, PARTS, elapsedMs, lastAttempt, partList, partsFromParams, readRun, writeRun } from './practice/parts.js';

const PAGE = 6;
// Braces matter: newer browsers return a promise from scrollTo, which React would take for an effect clean-up.
const toTop = () => {
    window.scrollTo(0, 0);
};

function PracticeHub() {
    const { user } = useAuth();
    const toast = useToast();
    const [params, setParams] = useSearchParams();
    const { data, error, loading, reload } = useAsync(() => Promise.all([exams.list(), exams.history()]), [user.id]);
    const [parts, setParts] = useState(() => partsFromParams(params));
    const [levels, setLevels] = useState([]);
    const [text, setText] = useState('');
    const [filtersOpen, setFiltersOpen] = useState(false);
    const [shown, setShown] = useState(PAGE);
    const [view, setView] = useState('catalog'); // catalog | run | result
    const [run, setRun] = useState(() => readRun(user.id));
    const [result, setResult] = useState(null);
    const [starting, setStarting] = useState(null);
    const [replacing, setReplacing] = useState(null); // { exam, parts } waiting for "Bắt đầu mới"

    useLayoutEffect(toTop, [view]);
    useLayoutEffect(() => setShown(PAGE), [text, parts, levels]);

    const saveRun = useCallback(
        (next) => {
            setRun(next);
            if (!writeRun(user.id, next)) toast('Trình duyệt không lưu được phiên luyện đề.', { tone: 'error' });
        },
        [user.id, toast]
    );

    if (params.get('muc') === 'lich-su') return <PracticeHistory />;
    if (error) return <ErrorState onRetry={reload}>{error.message}</ErrorState>;
    if (loading || !data) return <Skeleton h={500} r={12} />;
    const [list, history] = data;

    async function start(exam, wanted = parts, { replace = false } = {}) {
        if (!wanted.length || starting) return;
        if (run && !replace) return setReplacing({ exam, parts: wanted });
        setReplacing(null);
        setStarting(exam.key);
        try {
            const { questions, token, sections, title, level } = await exams.start(exam.key, wanted);
            saveRun({
                key: exam.key,
                title,
                level: level.title,
                sections,
                questions,
                token,
                started: Date.now(),
                elapsed: 0,
                index: 0,
                answers: {},
                flags: [],
            });
            setView('run');
        } catch (e) {
            toast(e.message, { tone: 'error' });
        } finally {
            setStarting(null);
        }
    }
    async function finish() {
        const answers = Object.fromEntries(Object.entries(run.answers).filter(([, value]) => isAnswered(value)));
        setResult(await exams.submit(run.token, answers, Math.round(elapsedMs(run) / 1000)));
        saveRun(null);
        setView('result');
        reload();
    }

    if (view === 'run' && run) {
        return (
            <PracticeRun
                session={run}
                save={saveRun}
                finish={finish}
                exit={() => {
                    saveRun({ ...run, elapsed: elapsedMs(run), started: null });
                    setView('catalog');
                }}
            />
        );
    }
    if (view === 'result' && result) {
        return (
            <PracticeResult
                result={result}
                back={() => setView('catalog')}
                again={() => {
                    setView('catalog');
                    start(
                        list.find((exam) => exam.key === result.key),
                        result.sections.map((s) => s.key)
                    );
                }}
            />
        );
    }

    const focus = params.get('de');
    const query = fold(text.trim());
    const matching = list
        .filter(
            (exam) =>
                (!focus || exam.key === focus) &&
                (!levels.length || levels.includes(exam.level.title)) &&
                fold([exam.title, exam.level.title, ...exam.topics].join(' ')).includes(query)
        )
        .sort((a, b) => LEVELS.indexOf(b.level.title) - LEVELS.indexOf(a.level.title) || Number(a.key) - Number(b.key));
    const visible = matching.slice(0, shown);
    const reset = () => {
        setParts(PARTS);
        setLevels([]);
        setText('');
        setParams({}, { replace: true });
    };

    return (
        <div className="p12 catalog176">
            <div className="p12-line">
                <div>
                    <h1>Luyện đề</h1>
                    <p>Chọn kỹ năng và trình độ để luyện giao tiếp theo từng đề.</p>
                </div>
            </div>
            {run && (
                <div className="panel p12-history">
                    <div>
                        <strong>Đang làm · {run.title}</strong>
                        <p>
                            {partList(run.sections)} · Câu {run.index + 1}/{run.questions.length}
                        </p>
                    </div>
                    <Button
                        onClick={() => {
                            saveRun({ ...run, elapsed: run.elapsed ?? 0, started: Date.now() });
                            setView('run');
                        }}
                    >
                        Tiếp tục
                    </Button>
                </div>
            )}
            <div className="controls176">
                <div className="tools176">
                    <label className="dict__search">
                        <Icon name="search" size={20} />
                        <input
                            type="search"
                            aria-label="Tìm đề hoặc chủ đề"
                            placeholder="Tìm đề, chủ đề…"
                            value={text}
                            onChange={(e) => setText(e.target.value)}
                        />
                    </label>
                    <ExamFilters
                        open={filtersOpen}
                        onOpen={setFiltersOpen}
                        parts={parts}
                        onParts={setParts}
                        levels={levels}
                        onLevels={setLevels}
                    />
                    <Button variant="outline" iconLeft="history" to="/on-luyen?muc=lich-su" onClick={toTop}>
                        Lịch sử luyện đề
                    </Button>
                </div>
            </div>
            <div className="results176">
                <div className="p12-content">
                    <div className="p12-line">
                        <strong role="status">
                            {parts.length
                                ? [`${matching.length} đề`, parts.length === PARTS.length ? 'Cả đề' : partList(parts), ...levels].join(
                                      ' · '
                                  )
                                : 'Chọn ít nhất một kỹ năng'}
                        </strong>
                    </div>
                    {focus && (
                        <Button variant="outline" onClick={reset}>
                            Xem tất cả đề
                        </Button>
                    )}
                    {matching.length ? (
                        <>
                            <div className="p12-cards">
                                {visible.map((exam) => (
                                    <ExamCard
                                        key={exam.key}
                                        exam={exam}
                                        parts={parts}
                                        attempt={lastAttempt(history, exam.key, parts)}
                                        loading={starting === exam.key}
                                        disabled={!!starting}
                                        onStart={() => start(exam)}
                                    />
                                ))}
                            </div>
                            <div className="more18">
                                <small aria-live="polite">
                                    Hiển thị {visible.length} / {matching.length} đề
                                </small>
                                {visible.length < matching.length && (
                                    <Button variant="secondary" iconRight="chevron-down" onClick={() => setShown((n) => n + PAGE)}>
                                        Xem thêm đề
                                    </Button>
                                )}
                            </div>
                        </>
                    ) : (
                        <EmptyState title="Không có đề phù hợp" action={<Button onClick={reset}>Đặt lại bộ lọc</Button>}>
                            Thử từ khóa hoặc trình độ khác.
                        </EmptyState>
                    )}
                </div>
            </div>
            <Modal
                open={!!replacing}
                title="Bắt đầu phiên mới?"
                onClose={() => setReplacing(null)}
                footer={
                    <>
                        <Button variant="outline" onClick={() => setReplacing(null)}>
                            Hủy
                        </Button>
                        <Button onClick={() => start(replacing.exam, replacing.parts, { replace: true })}>Bắt đầu mới</Button>
                    </>
                }
            >
                Phiên đang làm sẽ được thay thế. Chọn Hủy để giữ lại bài đang làm.
            </Modal>
        </div>
    );
}

/** /on-luyen – every link into the page (filters, history) opens it afresh. */
export default function Practice() {
    const { key } = useLocation();
    return <PracticeHub key={key} />;
}

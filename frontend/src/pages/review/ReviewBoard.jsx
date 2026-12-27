import { useEffect, useMemo, useState } from 'react';
import Icon from '../../components/Icon.jsx';
import Modal from '../../components/Modal.jsx';
import { Button } from '../../components/ui.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import { notebook } from '../../services/api.js';
import ReviewRun from './ReviewRun.jsx';
import ReviewSummary from './ReviewSummary.jsx';
import SetupModal from './SetupModal.jsx';
import SkillArt from './SkillArt.jsx';
import {
    DEFAULT_SETUP,
    SKILLS,
    createSession,
    finishSession,
    minutesFor,
    poolFor,
    readBoard,
    sessionTitle,
    toReview,
    usableEntries,
    writeBoard,
} from './board.js';

const sameDay = (a, b) => new Date(a).toDateString() === new Date(b).toDateString();

function heroFor({ active, recent }) {
    if (active) {
        return {
            label: 'Tiếp tục phiên ôn',
            title: `Bạn đã ôn ${active.index}/${active.queue.length} câu`,
            text: sessionTitle(active),
            cta: 'Tiếp tục',
        };
    }
    if (recent.some((r) => sameDay(r.at, Date.now()))) {
        return {
            label: 'Ôn tập hôm nay',
            title: 'Bạn đã hoàn thành phiên ôn',
            text: 'Chọn một kỹ năng để thực hành thêm.',
            cta: 'Luyện thêm',
        };
    }
    const { count } = DEFAULT_SETUP;
    return {
        label: 'Ôn tập hôm nay',
        title: `Ôn nhanh ${count} câu`,
        text: `Khoảng ${minutesFor(count)} phút để ôn lại từ vựng.`,
        cta: 'Ôn ngay',
    };
}

export default function ReviewBoard({ user, overview, words, catalog, view, onView }) {
    const toast = useToast();
    const entries = useMemo(() => usableEntries(catalog), [catalog]);
    const byId = useMemo(() => new Map(entries.map((e) => [e.id, e])), [entries]);
    const lessons = useMemo(() => overview.stages.flatMap((s) => s.lessons).filter((l) => l.status === 'done'), [overview]);
    const [board, setBoard] = useState(() => readBoard(user.id, entries));
    const [running, setRunning] = useState(false);
    const [setup, setSetup] = useState(null);
    const [replacing, setReplacing] = useState(null);
    const [record, setRecord] = useState(null);
    const [saved, setSaved] = useState(() => new Set(entries.filter((e) => e.saved).map((e) => e.id)));
    const [saving, setSaving] = useState(null);

    const known = useMemo(
        () => ({
            recent: board.recent,
            learned: new Set(lessons.map((l) => l.id)),
            weak: new Set(words.filter((w) => w.unmastered).map((w) => w.id)),
        }),
        [board.recent, lessons, words]
    );
    useEffect(() => {
        if (!writeBoard(user.id, board)) toast('Không lưu được phiên ôn trên thiết bị này.', { tone: 'error' });
    }, [board, user.id, toast]);

    const setActive = (active) => setBoard((b) => ({ ...b, active }));
    function start(next, queue = poolFor(entries, next, known).slice(0, next.count), options) {
        if (!queue.length) return toast('Chưa có câu phù hợp. Hãy chọn nội dung hoặc chủ đề khác.', { tone: 'info' });
        setActive(createSession(next, queue, options));
        setSetup(null);
        setRecord(null);
        setRunning(true);
    }
    /** A paused session is only replaced after asking. */
    function openSetup(skill, { replace = false } = {}) {
        if (board.active && !replace) return setReplacing(skill);
        setReplacing(null);
        setRecord(null);
        setSetup({ ...DEFAULT_SETUP, skill });
    }
    function finish(patch) {
        const done = finishSession(board.active, patch);
        setBoard((b) => ({ recent: [done, ...b.recent], active: null }));
        setRunning(false);
        setRecord(done);
    }
    async function toggleSave(entry) {
        if (saving) return;
        const remove = saved.has(entry.id);
        setSaving(entry.id);
        try {
            await (remove ? notebook.remove(entry.id) : notebook.save(entry));
            setSaved((ids) => {
                const next = new Set(ids);
                if (remove) next.delete(entry.id);
                else next.add(entry.id);
                return next;
            });
        } catch (e) {
            toast(e.message || 'Chưa lưu được. Vui lòng thử lại.', { tone: 'error' });
        } finally {
            setSaving(null);
        }
    }

    const { active, recent } = board;
    if (running && active) {
        const entry = byId.get(active.queue[active.index]);
        const isSaved = saved.has(entry.id);
        return (
            <ReviewRun
                session={active}
                entries={entries}
                entry={entry}
                onChange={setActive}
                onFinish={finish}
                onExit={() => setRunning(false)}
                saveState={saving === entry.id ? (isSaved ? 'removing' : 'saving') : isSaved ? 'saved' : 'idle'}
                onSave={() => toggleSave(entry)}
            />
        );
    }
    if (record) {
        return (
            <ReviewSummary
                record={record}
                byId={byId}
                onHome={() => setRecord(null)}
                onRetry={(ids) => start({ ...DEFAULT_SETUP, skill: record.skill, topic: record.topic }, ids, { retry: true })}
                onMore={() => openSetup(record.skill)}
            />
        );
    }
    if (view === 'history') {
        return (
            <div className="review-board">
                <h1>Lịch sử ôn tập</h1>
                <ul className="review-history">
                    {!recent.length && <li>Chưa có phiên ôn nào hoàn thành.</li>}
                    {recent.map((r) => (
                        <li key={r.at}>
                            <div>
                                <b>{sessionTitle(r)}</b>
                                <p>
                                    {new Date(r.at).toLocaleString('vi-VN')} · {r.items.length} câu · {toReview(r).length} cần ôn thêm
                                </p>
                            </div>
                            <button type="button" className="review-history__open" onClick={() => setRecord(r)}>
                                Xem lại <Icon name="arrow-right" size={20} />
                            </button>
                        </li>
                    ))}
                </ul>
            </div>
        );
    }

    const hero = heroFor(board);
    const onHero = () => {
        if (active) setRunning(true);
        else if (recent.some((r) => sameDay(r.at, Date.now()))) openSetup(DEFAULT_SETUP.skill);
        else start(DEFAULT_SETUP);
    };
    return (
        <div className="review-board">
            <header className="review-board__head">
                <h1>Ôn tập</h1>
                <Button variant="outline" iconLeft="history" onClick={() => onView('history')}>
                    Lịch sử ôn tập
                </Button>
            </header>
            <section className="review-hero" aria-labelledby="review-hero">
                <img src="/assets/review-scene.webp" alt="" />
                <span className="review-hero__label">{hero.label}</span>
                <h2 id="review-hero">{hero.title}</h2>
                <p>{hero.text}</p>
                <Button size="lg" iconRight="arrow-right" onClick={onHero}>
                    {hero.cta}
                </Button>
            </section>
            <h2>Luyện theo kỹ năng</h2>
            <div className="review-skills">
                {SKILLS.map((s) => (
                    <button key={s.key} type="button" className={`review-skill review-skill--${s.key}`} onClick={() => openSetup(s.key)}>
                        <b>{s.title}</b>
                        <span>{s.desc}</span>
                        <SkillArt skill={s.key} />
                        <Icon name="arrow-right" size={20} className="review-skill__go" />
                    </button>
                ))}
            </div>
            {setup && (
                <SetupModal
                    setup={setup}
                    onChange={setSetup}
                    available={(s) => poolFor(entries, s, known).length}
                    lessons={lessons}
                    onStart={() => start(setup)}
                    onClose={() => setSetup(null)}
                />
            )}
            <Modal
                open={!!replacing}
                className="modal--review modal--replace"
                closable={false}
                onClose={() => setReplacing(null)}
                title="Bạn đang có phiên ôn dở"
            >
                <p className="review-setup__hint">Bắt đầu phiên mới sẽ thay thế phiên đang lưu.</p>
                <Button
                    size="lg"
                    block
                    onClick={() => {
                        setReplacing(null);
                        setRunning(true);
                    }}
                >
                    Tiếp tục phiên cũ
                </Button>
                <Button size="lg" block variant="outline" onClick={() => openSetup(replacing, { replace: true })}>
                    Bắt đầu phiên mới
                </Button>
            </Modal>
        </div>
    );
}

import { useMemo, useState } from 'react';
import Icon from '../../components/Icon.jsx';
import { Button, ErrorState, Skeleton } from '../../components/ui.jsx';
import useAsync from '../../hooks/useAsync.js';
import { exams } from '../../services/api.js';
import TrendChart from './TrendChart.jsx';
import { LEVELS, PARTS, PART_LABELS, partList } from './parts.js';
import { MODES, dayLabel, dayOf, modeOf, pointsOf, scoreOf, trendOf } from './stats.js';

const COLORS = {
    '': '#136745',
    listen: '#146596',
    speak: '#9644a2',
    read: '#986025',
    write: '#b24421',
    vocab: '#3156ad',
    grammar: '#00796e',
};
const RANGES = [7, 30, 90].map((days) => [days, `${days} ngày gần đây`]);
const optional = (label, values) => [['', label], ...values.map((v) => [v, v])];

const formatTime = (at) =>
    new Date(at).toLocaleString('vi-VN', { day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit' });
const formatDuration = (sec) => `${sec >= 60 ? `${Math.floor(sec / 60)} phút ` : ''}${sec % 60} giây`;

function Filter({ label, value, onChange, options }) {
    return (
        <label>
            {label}
            <select className="select" value={value} onChange={(e) => onChange(e.target.value)}>
                {options.map(([key, text]) => (
                    <option key={key} value={key}>
                        {text}
                    </option>
                ))}
            </select>
        </label>
    );
}

function Session({ session, part }) {
    const { sections } = session;
    const score = scoreOf(sections, part);
    return (
        <details>
            <summary>
                <strong className="pct14">{score.total ? `${score.percent}%` : 'Tự chấm'}</strong>
                <div>
                    <b>
                        {session.title} · {session.level.title}
                    </b>
                    <p>
                        {[session.mode, formatTime(session.at), session.durationSec && formatDuration(session.durationSec)]
                            .filter(Boolean)
                            .join(' · ')}
                    </p>
                    <small>{partList(sections.map((s) => s.key))}</small>
                </div>
                <span>
                    Chi tiết <Icon name="chevron-down" size={16} />
                </span>
            </summary>
            <div className="detail14">
                {sections.map((s) => (
                    <div key={s.key} className="p12-line">
                        {PART_LABELS[s.key]}
                        <strong>
                            {s.self
                                ? `${s.practiced}/${s.total} đã tự đánh giá · ${s.correct} đạt`
                                : `${s.correct}/${s.total} đúng · ${Math.round((s.correct * 100) / s.total)}%`}
                        </strong>
                    </div>
                ))}
                <Button to={`/on-luyen?de=${session.key}&mix=${sections.map((s) => s.key).join(',')}`} variant="outline" size="sm">
                    Luyện lại
                </Button>
            </div>
        </details>
    );
}

export default function PracticeHistory() {
    const { data, error, loading, reload } = useAsync(() => exams.history(), []);
    const [days, setDays] = useState(30);
    const [level, setLevel] = useState('');
    const [mode, setMode] = useState('');
    const [part, setPart] = useState('');
    const [picked, setPicked] = useState(null);

    const end = dayOf(Date.now());
    const start = end - days + 1;
    const sessions = useMemo(
        () =>
            (data ?? [])
                .map((a) => ({ ...a, day: dayOf(a.at), mode: modeOf(a.sections) }))
                .filter((a) => a.day >= start && a.day <= end && (!level || a.level.title === level) && (!mode || a.mode === mode)),
        [data, start, end, level, mode]
    );
    // A change of filter goes back to the latest day.
    const filter = (set) => (value) => {
        set(value);
        setPicked(null);
    };

    const points = pointsOf(sessions, part);
    const active = points.find((p) => p.day === picked) ?? points.at(-1);
    const shown = part ? sessions.filter((a) => a.sections.some((s) => s.key === part)) : sessions;
    const summary = scoreOf(
        shown.flatMap((a) => a.sections),
        part
    );
    const speaking = part === 'speak';

    return (
        <div className="hist14">
            <div className="p12-line">
                <h1>Lịch sử luyện đề</h1>
            </div>
            <div className="filters14">
                <Filter label="Thời gian" value={days} onChange={filter((v) => setDays(Number(v)))} options={RANGES} />
                <Filter label="Trình độ" value={level} onChange={filter(setLevel)} options={optional('Mọi trình độ', LEVELS)} />
                <Filter label="Hình thức" value={mode} onChange={filter(setMode)} options={optional('Tất cả', MODES)} />
            </div>
            {error && <ErrorState onRetry={reload}>{error.message}</ErrorState>}
            {loading && <Skeleton h={400} r={12} />}
            {data && !loading && (
                <>
                    <div className="panel trend14">
                        <div className="p12-line">
                            <div>
                                <h2>{part ? `${PART_LABELS[part]} · Tiến bộ theo ngày` : 'Tiến bộ theo ngày'}</h2>
                                <p>
                                    {dayLabel(start)} – {dayLabel(end)} · {shown.length} lần luyện · {new Set(shown.map((a) => a.day)).size}{' '}
                                    ngày luyện
                                </p>
                            </div>
                            {summary.total > 0 && (
                                <div className="total14">
                                    <strong>{summary.percent}%</strong>
                                    <small>
                                        {summary.correct}/{summary.total} {speaking ? 'tự đánh giá đạt' : 'câu đúng'}
                                    </small>
                                </div>
                            )}
                        </div>
                        <div className="tiles14">
                            {['', ...PARTS].map((key) => {
                                const line = pointsOf(sessions, key);
                                return (
                                    <button
                                        key={key}
                                        type="button"
                                        style={{ '--series': COLORS[key] }}
                                        aria-pressed={key === part}
                                        onClick={() => filter(setPart)(key)}
                                    >
                                        <b>{PART_LABELS[key] ?? 'Tổng hợp'}</b>
                                        <strong>
                                            {line.length > 1 && `${line[0].percent} → `}
                                            {line.length ? `${line.at(-1).percent}%` : '—'}
                                        </strong>
                                        <small>{trendOf(line)}</small>
                                    </button>
                                );
                            })}
                        </div>
                        {active ? (
                            <div className="plotwrap14">
                                <TrendChart
                                    points={points}
                                    active={active}
                                    onPick={setPicked}
                                    color={COLORS[part]}
                                    start={start}
                                    days={days}
                                />
                                <div className="point14" role="status">
                                    <b>
                                        {dayLabel(active.day)} · {active.percent}%
                                    </b>{' '}
                                    · {active.correct}/{active.total} {speaking ? 'câu tự đánh giá đạt' : 'câu đúng'} ·{' '}
                                    {shown
                                        .filter((a) => a.day === active.day)
                                        .map((a) => `${a.title} (${a.level.title})`)
                                        .join(', ')}
                                </div>
                            </div>
                        ) : (
                            <p className="empty14">
                                {!shown.length
                                    ? 'Chưa có lần luyện phù hợp. Hãy chọn khoảng ngày, trình độ hoặc kỹ năng khác.'
                                    : speaking
                                      ? 'Chưa có câu Nói được tự đánh giá trong khoảng này.'
                                      : 'Chọn Nói để xem phần tự đánh giá.'}
                            </p>
                        )}
                        <p className="explain14">
                            {speaking
                                ? 'Nói được tính theo số câu tự đánh giá Giống mẫu hoặc Gần giống trên số câu đã tự đánh giá. Câu bỏ qua không tính vào tỷ lệ.'
                                : 'Mỗi điểm là tỷ lệ trả lời đúng trong ngày. Tổng hợp không tính phần Nói tự đánh giá.'}{' '}
                            Mức thay đổi so sánh ngày đầu và ngày cuối có dữ liệu, tính bằng điểm phần trăm.
                        </p>
                    </div>
                    <div className="panel log14">
                        <h2>Các lần luyện ({shown.length})</h2>
                        {shown.map((a) => (
                            <Session key={a.id} session={a} part={part} />
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}

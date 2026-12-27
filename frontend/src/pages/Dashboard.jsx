import { useState } from 'react';
import { Link } from 'react-router-dom';
import BadgePanel from '../components/BadgePanel.jsx';
import GlobalSearch from '../components/GlobalSearch.jsx';
import Icon from '../components/Icon.jsx';
import Reviews from '../components/Reviews.jsx';
import { ErrorState, Progress, Ring, Skeleton } from '../components/ui.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useToast } from '../context/ToastContext.jsx';
import useAsync from '../hooks/useAsync.js';
import { GOALS } from './Account.jsx';
import { learning } from '../services/api.js';
import { WEEKDAY } from '../utils/format.js';
import { GOAL_EVENT, resumeLabel } from '../utils/learning.js';

function greeting() {
    const hour = new Date().getHours();
    if (hour >= 5 && hour < 11) return 'Chào buổi sáng';
    if (hour >= 11 && hour < 14) return 'Chào buổi trưa';
    if (hour >= 14 && hour < 18) return 'Chào buổi chiều';
    return 'Chào buổi tối';
}

function DashboardSkeleton() {
    return (
        <div data-component="Home/Overview" className="dash" aria-busy="true" aria-label="Đang tải">
            <div className="dash__top">
                <Skeleton h={260} r={24} />
                <Skeleton h={260} r={24} />
            </div>
            <Skeleton h={240} r={18} />
        </div>
    );
}

/* ── Continue card: exact resume point, or the next lesson ── */
function ContinueCard({ data, name }) {
    const { resume, current } = data;
    const fresh = data.completed === 0 && !resume && !data.recent.length;
    let body;
    if (resume) {
        body = {
            label: resumeLabel(resume),
            title: `Bài ${resume.number}: ${resume.title}`,
            sub: `Chặng ${resume.stageId}: ${resume.stageTitle}`,
            to: `/hoc/${resume.lessonId}`,
            cta: 'Học tiếp',
            progress: (resume.done / resume.total) * 100,
        };
    } else if (current)
        body = {
            label: fresh ? 'Bài học đầu tiên' : 'Bài học tiếp theo',
            title: `Bài ${current.lesson.number}: ${current.lesson.title}`,
            sub: `Chặng ${current.stage.id}: ${current.stage.title} · ${current.lesson.minutes} phút`,
            to: `/hoc/${current.lesson.id}`,
            cta: current.lesson.attempts ? 'Làm lại bài' : 'Bắt đầu học',
        };
    if (!body && data.completed)
        body = {
            label: 'Củng cố kiến thức',
            title: 'Ôn lại những gì đã học',
            sub: data.completed + ' bài đã hoàn thành',
            to: '/on-luyen',
            cta: 'Chọn đề ôn',
        };
    return (
        <section data-component="Home/Welcome" className="welcome">
            <div className="welcome__copy">
                <p className="welcome__hello">{greeting()},</p>
                <h1>{fresh ? `Chào mừng ${name}!` : body?.to === '/on-luyen' ? `${name}, cùng ôn tập nhé` : `${name}, học tiếp nhé`}</h1>
                {body ? (
                    <Link to={body.to} data-component="Learning/Resume" className="continue-card">
                        <span className="continue-card__body">
                            <small>{body.label}</small>
                            <strong>{body.title}</strong>
                            <span>{body.sub}</span>
                            {body.progress != null && <Progress value={body.progress} label="Tiến độ bài đang học" />}
                        </span>
                        <span className="btn continue-card__cta">
                            {body.cta} <Icon name="arrow-right" size={20} />
                        </span>
                    </Link>
                ) : (
                    <p className="welcome__lead">Bạn có thể học lại bài đã hoàn thành hoặc chọn đề để luyện tập.</p>
                )}
            </div>
        </section>
    );
}

/* ── Daily goal + streak ── */
function TodayCard({ stats, onGoal }) {
    const [goalPending, setGoalPending] = useState(false);
    const [editing, setEditing] = useState(false);
    const { today, week } = stats;
    const value = Math.min(100, (today.answered / today.goal) * 100);
    const max = Math.max(today.goal, ...week.map((d) => d.answered), 1);
    return (
        <section className="today panel">
            <div className="panel__head">
                <h2 className="panel__title">Hôm nay</h2>
                <button className="today__edit" onClick={() => setEditing((v) => !v)} aria-expanded={editing}>
                    {editing ? 'Xong' : 'Đổi mục tiêu'}
                </button>
            </div>
            {editing && (
                <div className="goal-pick" role="radiogroup" aria-label="Mục tiêu mỗi ngày">
                    {GOALS.map(({ value, label }) => (
                        <button
                            key={value}
                            type="button"
                            role="radio"
                            aria-checked={today.goal === value}
                            disabled={goalPending}
                            className="chip"
                            onClick={async () => {
                                if (goalPending || value === today.goal) return;
                                setGoalPending(true);
                                try {
                                    await onGoal(value);
                                } finally {
                                    setGoalPending(false);
                                }
                            }}
                        >
                            {label}
                        </button>
                    ))}
                </div>
            )}
            <div className="today__body">
                <Ring value={value} size={112} stroke={12}>
                    <strong className="ring__num ring__num--sm">
                        {today.answered}
                        <small>/{today.goal}</small>
                    </strong>
                </Ring>
                <div className="today__facts">
                    <p>
                        {today.answered >= today.goal ? (
                            <strong className="ok">Đã đạt mục tiêu hôm nay!</strong>
                        ) : (
                            <>
                                Còn <strong>{today.goal - today.answered} câu</strong> để đạt mục tiêu ngày.
                            </>
                        )}
                    </p>
                </div>
            </div>
            <div className="week" aria-label="Số câu đã luyện 7 ngày qua">
                {week.map((d) => (
                    <div key={d.day} className={`week__day ${d.answered >= today.goal ? 'is-met' : ''}`} title={`${d.answered} câu`}>
                        <span className="week__bar">
                            <span style={{ height: `${(d.answered / max) * 100}%` }} />
                        </span>
                        <small>{WEEKDAY[d.weekday]}</small>
                    </div>
                ))}
            </div>
        </section>
    );
}

/* ── Numbers at a glance – all computed by the server from the learner's own records ── */
function ProgressStrip({ stats }) {
    const xp = stats.xp;
    const tiles = [
        {
            icon: 'sparkle',
            value: xp.level ? `Cấp ${xp.level.level}` : xp.total,
            label: xp.level ? `${xp.total} XP · +${xp.today} hôm nay` : 'XP',
            sub: xp.level ? `Còn ${xp.level.next - xp.total} XP lên cấp ${xp.level.level + 1}` : `+${xp.today} hôm nay`,
            progress: xp.level?.progress,
            tone: 'clay',
        },
        { icon: 'flame', value: stats.streak, label: 'ngày liên tiếp', sub: `Dài nhất: ${stats.longestStreak} ngày` },
        {
            icon: 'target',
            value: stats.accuracy == null ? '-' : `${stats.accuracy}%`,
            label: 'đúng ngay lần đầu',
            sub: 'Nghe và ghép câu',
            tone: 'river',
        },
        { icon: 'clock', value: stats.minutes, label: 'phút học', sub: 'Tổng thời gian học' },
    ];
    return (
        <section aria-label="Tổng kết tiến độ">
            <ul className="hist-stats dash-stats">
                {tiles.map((t) => (
                    <li key={t.label}>
                        <span className={`hist-stats__icon ${t.tone ? `hist-stats__icon--${t.tone}` : ''}`}>
                            <Icon name={t.icon} size={20} />
                        </span>
                        <div>
                            <strong>{t.value}</strong>
                            <span>{t.label}</span>
                            <small>{t.sub}</small>
                            {t.progress != null && <Progress value={t.progress} className="progress--clay" label="Tiến độ lên cấp" />}
                        </div>
                    </li>
                ))}
            </ul>
        </section>
    );
}

export default function Dashboard() {
    const { user } = useAuth();
    const toast = useToast();
    const { data, error, loading, reload } = useAsync(() => learning.overview(), []);
    if (loading && !data) {
        return <DashboardSkeleton />;
    }
    if (error) {
        return <ErrorState onRetry={reload}>{error.message}</ErrorState>;
    }
    const name = user?.name?.trim() || 'bạn';
    const { stats } = data;
    async function setGoal(g) {
        try {
            await learning.setGoal(g);
            window.dispatchEvent(new Event(GOAL_EVENT));
            toast(`Mục tiêu mới: ${g} câu mỗi ngày`);
            await reload();
        } catch (e) {
            toast(e.message, { tone: 'error' });
        }
    }
    return (
        <div data-component="Home/Overview" className="dash">
            <GlobalSearch stages={data.stages} />
            <div className="dash__top">
                <ContinueCard data={data} name={name} />
                <TodayCard stats={stats} onGoal={setGoal} />
            </div>
            {stats.xp && <ProgressStrip stats={stats} />}
            <div className="wide175">
                {/* Journey */}
                <section className="panel journey-mini">
                    <div className="panel__head">
                        <h2 className="panel__title">Hành trình của tôi</h2>
                        <Link to="/bai-hoc" className="more-link">
                            Xem lộ trình <Icon name="arrow-right" size={16} />
                        </Link>
                    </div>
                    <div className="panel__body journey-mini__body">
                        <div className="journey-mini__ring">
                            <Ring value={data.percent} size={120} stroke={13}>
                                <strong className="ring__num ring__num--sm">{data.percent}%</strong>
                            </Ring>
                            <span>
                                {data.completed}/{data.total} bài
                            </span>
                        </div>
                        <ul className="journey-mini__stages">
                            {data.stages.map((s) => (
                                <li key={s.id} className={`jm jm--${s.tone}`}>
                                    <Link to={`/bai-hoc?chang=${s.id}`}>
                                        <span className="jm__num">{s.code}</span>
                                        <span className="jm__main">
                                            <strong>{s.title}</strong>
                                            <Progress value={s.percent} className={`progress--${s.tone}`} label={`Tiến độ chặng ${s.id}`} />
                                        </span>
                                        <span className="jm__count">
                                            {s.unlocked ? (
                                                s.status === 'soon' ? (
                                                    'Sắp có'
                                                ) : (
                                                    `${s.completed}/${s.total}`
                                                )
                                            ) : (
                                                <Icon name="lock" size={16} aria-label="Đang khoá" />
                                            )}
                                        </span>
                                    </Link>
                                </li>
                            ))}
                        </ul>
                    </div>
                </section>
            </div>
            <BadgePanel items={data.badges} />
            <Reviews />
        </div>
    );
}

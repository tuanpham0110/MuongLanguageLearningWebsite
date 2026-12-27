import { useState } from 'react';
import Icon from '../../components/Icon.jsx';
import { Button, ErrorState, Progress, Skeleton } from '../../components/ui.jsx';
import useAsync from '../../hooks/useAsync.js';
import { learning } from '../../services/api.js';

const badgeRatio = (e) => (e.progress ? e.progress.value / e.progress.target : 0);

function ProgressDetails({ data }) {
    const [open, setOpen] = useState(false);
    const { stats, badges } = data;
    const { level, total, rules } = stats.xp;
    const sorted = [...badges].sort((a, b) => b.earned - a.earned || badgeRatio(b) - badgeRatio(a));
    const earned = badges.filter((badge) => badge.earned).length;
    const shown = open ? sorted : sorted.slice(0, 4);
    const facts = [
        ['Chuỗi học dài nhất', `${stats.longestStreak} ngày`],
        ['Đúng ngay lần đầu', stats.accuracy == null ? 'Chưa có' : `${stats.accuracy}%`],
        ['Thời gian học', `${stats.minutes} phút`],
    ];
    return (
        <section className="panel achv" aria-labelledby="achv-title">
            <div className="panel__head">
                <h2 id="achv-title" className="panel__title">
                    Thành tích
                </h2>
                <span className="muted small">
                    {earned}/{badges.length} huy hiệu
                </span>
            </div>
            <div className="panel__body">
                <div className="achv__level">
                    <div>
                        <strong>
                            Cấp {level.level} · {total} XP
                        </strong>
                        <Progress value={level.progress} label="Tiến độ lên cấp" />
                        <small>
                            Còn {level.next - total} XP lên cấp {level.level + 1}
                        </small>
                    </div>
                    <dl className="achv__facts">
                        {facts.map(([g, m]) => (
                            <div key={g}>
                                <dt>{g}</dt>
                                <dd>{m}</dd>
                            </div>
                        ))}
                    </dl>
                </div>
                <ul className="achv__badges">
                    {shown.map((item) => (
                        <li key={item.id} className={item.earned ? 'is-earned' : ''}>
                            <span className="achv__medal">
                                <Icon name={item.earned ? item.icon : 'lock'} size={20} />
                            </span>
                            <span>
                                <strong>{item.title}</strong>
                                <small>
                                    {item.desc}
                                    {item.earned ? ' · Đã đạt' : item.progress && ` · ${item.progress.value}/${item.progress.target}`}
                                </small>
                            </span>
                        </li>
                    ))}
                </ul>
                {open && (
                    <p className="achv__rule">
                        Mỗi câu đúng +{rules.perCorrect} XP (tối đa {rules.dailyCap} XP/ngày), đạt mục tiêu ngày +{rules.goalMet} XP, vượt
                        qua một bài lần đầu +{rules.lessonPassed} XP.
                    </p>
                )}
                <Button variant="text" size="sm" onClick={() => setOpen((g) => !g)} aria-expanded={open}>
                    {open ? 'Thu gọn' : `Xem cả ${badges.length} huy hiệu và cách tính XP`}
                </Button>
            </div>
        </section>
    );
}

export default function ProgressPanel() {
    const { data, error, reload } = useAsync(() => learning.overview(), []);
    if (error) {
        return <ErrorState onRetry={reload}>{error.message}</ErrorState>;
    }
    if (data) {
        return (
            <>
                <section className="panel acct-progress" aria-labelledby="acct-progress">
                    <div>
                        <h2 id="acct-progress">Tiến độ học</h2>
                        <p>
                            Đã xong {data.completed}/{data.total} bài.{' '}
                            {data.current && `Đang ở Chặng ${data.current.stage.id}: ${data.current.stage.title}.`}
                        </p>
                        <Progress value={data.percent} label="Tiến độ toàn bộ lộ trình" />
                    </div>
                    <div className="acct-progress__links">
                        <Button to="/lich-su" variant="outline">
                            Lịch sử học
                        </Button>
                        <Button to="/bai-hoc" variant="secondary" iconRight="arrow-right">
                            Xem lộ trình
                        </Button>
                    </div>
                </section>
                <ProgressDetails data={data} />
            </>
        );
    }
    return <Skeleton h={220} r={18} />;
}

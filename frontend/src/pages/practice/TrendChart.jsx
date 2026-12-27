import { dayLabel } from './stats.js';

/** Line of daily percentages; `start` and `days` give the axis while there is only one point. */
export default function TrendChart({ points, active, onPick, color, start, days }) {
    const first = points.length > 1 ? points[0].day : start;
    const span = points.length > 1 ? points.at(-1).day - first : days - 1;
    const ticks = Math.min(4, span);
    const x = (p) => ((p.day - first) * 100) / span;
    const y = (p) => 100 - p.percent;
    return (
        <div className="plot14" style={{ '--series': color }}>
            {[100, 75, 50, 25, 0].map((percent) => (
                <div key={percent} className="grid14" style={{ top: `${100 - percent}%` }}>
                    <span>{percent}%</span>
                </div>
            ))}
            <svg viewBox="0 0 100 100" preserveAspectRatio="none" aria-hidden="true">
                <polyline
                    fill="none"
                    stroke={color}
                    strokeWidth={2.5}
                    vectorEffect="non-scaling-stroke"
                    points={points.map((p) => `${x(p)},${y(p)}`).join(' ')}
                />
            </svg>
            {points.map((p) => (
                <button
                    key={p.day}
                    type="button"
                    className="dot14"
                    aria-label={`${dayLabel(p.day)} · ${p.percent}% · ${p.correct}/${p.total}`}
                    aria-pressed={p === active}
                    style={{ left: `${x(p)}%`, top: `${y(p)}%` }}
                    onClick={() => onPick(p.day)}
                    onMouseEnter={() => onPick(p.day)}
                    onFocus={() => onPick(p.day)}
                />
            ))}
            {Array.from({ length: ticks + 1 }, (_, i) => (
                <small key={i} className="tick14" style={{ left: `${(i * 100) / ticks}%` }}>
                    {dayLabel(first + Math.round((i * span) / ticks))}
                </small>
            ))}
        </div>
    );
}

import { useState } from 'react';
import Icon from './Icon.jsx';

export default function BadgePanel({ items }) {
    const [all, set] = useState(false);
    const medals = [...items].sort((a, b) => Number(!!b.earned) - Number(!!a.earned));
    const count = medals.filter((medal) => medal.earned).length;
    return (
        <section className="panel medals175" aria-labelledby="badgeTitle175">
            <div className="panel__head">
                <h2 id="badgeTitle175" className="panel__title">
                    Huy hiệu<span>{count + '/' + items.length + ' đã đạt'}</span>
                </h2>
                {items.length > 5 && (
                    <button type="button" className="more-link" aria-expanded={all} aria-controls="medals175" onClick={() => set(!all)}>
                        {all ? 'Thu gọn' : 'Xem tất cả'}
                        <Icon name={all ? 'arrow-up' : 'arrow-right'} size={16} />
                    </button>
                )}
            </div>
            <ul id="medals175">
                {medals.slice(0, all ? items.length : 5).map((medal) => (
                    <li key={medal.id} className={medal.earned ? 'earned' : ''} title={medal.desc}>
                        <span className="disc175">
                            <Icon name={medal.earned ? medal.icon : 'lock-small'} size={24} />
                        </span>
                        <strong>
                            <span className="sr-only">{medal.earned ? 'Đã đạt · ' : 'Đang khóa · '}</span>
                            {medal.title}
                        </strong>
                        {all && <small>{medal.desc}</small>}
                    </li>
                ))}
            </ul>
        </section>
    );
}

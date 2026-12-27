import { useEffect, useRef, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import Icon from './Icon.jsx';
import { useMessageNotifications } from '../context/MessageNotificationsContext.jsx';

const NEWS = [
    {
        id: 'history14',
        title: 'Biểu đồ tiến bộ đã có trong Luyện đề',
        body: 'Xem kết quả từng kỹ năng theo ngày, kể cả khi làm đề mix.',
        to: '/on-luyen?muc=lich-su',
        icon: 'history',
    },
    {
        id: 'mix14',
        title: 'Cập nhật cách chọn đề',
        body: 'Chọn Cả đề hoặc tích riêng các kỹ năng để luyện cùng nhau.',
        to: '/on-luyen',
        icon: 'target',
    },
    {
        id: 'book14',
        title: 'Thẻ ghi nhớ đã chuyển về Sổ tay',
        body: 'Mở mục Đã lưu để ôn từ và mẫu câu của bạn.',
        to: '/so-tay?tab=mine',
        icon: 'book',
    },
];

function readSeen(key) {
    try {
        const seen = JSON.parse(localStorage.getItem(key));
        return Array.isArray(seen) ? seen : [];
    } catch {
        return [];
    }
}

/** News about the site plus unread support messages, which stay until the conversation itself is read. */
export default function NotificationBell({ user }) {
    const { support, admin } = useMessageNotifications();
    const location = useLocation();
    const storageKey = `muonglab.bell.${user.id}`;
    const [open, setOpen] = useState(false);
    const [seen, setSeen] = useState(() => readSeen(storageKey));
    const ref = useRef(null);

    useEffect(() => setOpen(false), [location.key]);
    useEffect(() => {
        if (!open) return;
        const away = (e) => !ref.current?.contains(e.target) && setOpen(false);
        const onKey = (e) => {
            if (e.key !== 'Escape') return;
            setOpen(false);
            ref.current?.querySelector('button').focus();
        };
        document.addEventListener('pointerdown', away);
        document.addEventListener('focusin', away);
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('pointerdown', away);
            document.removeEventListener('focusin', away);
            document.removeEventListener('keydown', onKey);
        };
    }, [open]);

    const messages = [
        support > 0 && {
            id: 'support',
            title: `${support} tin nhắn hỗ trợ chưa đọc`,
            body: 'Đội ngũ MUONGLAB đã trả lời bạn.',
            to: '/ho-tro',
            icon: 'mail',
        },
        user.role === 'admin' &&
            admin > 0 && {
                id: 'admin',
                title: `${admin} tin nhắn từ người học chưa đọc`,
                body: 'Mở hộp thư hỗ trợ để xem và trả lời.',
                to: '/quan-tri?tab=support',
                icon: 'mail',
            },
    ].filter(Boolean);
    const isNew = (row) => messages.includes(row) || !seen.includes(row.id);
    const rows = [...messages, ...NEWS];
    const unread = rows.filter(isNew).length;
    const unreadNews = NEWS.some(isNew);

    function markSeen(ids) {
        const next = [...new Set([...seen, ...ids])];
        setSeen(next);
        try {
            localStorage.setItem(storageKey, JSON.stringify(next));
        } catch {
            // Storage can be full or blocked: the news is then marked for this visit only.
        }
    }
    function openRow(row) {
        if (!messages.includes(row)) markSeen([row.id]);
        setOpen(false);
    }

    return (
        <div ref={ref} className="bell13">
            <button
                type="button"
                className="icon-btn"
                onClick={() => setOpen(!open)}
                aria-expanded={open}
                aria-label={`Thông báo${unread ? `, ${unread} chưa đọc` : ''}`}
                title="Thông báo"
            >
                <Icon name="bell" size={20} />
                {unread > 0 && <span className="icon-btn__count">{unread}</span>}
            </button>
            {open && (
                <section className="panel notice13" aria-label="Thông báo">
                    <div className="p12-line">
                        <h2>Thông báo</h2>
                        {unreadNews && (
                            <button className="link" type="button" onClick={() => markSeen(NEWS.map((row) => row.id))}>
                                Đọc tất cả
                            </button>
                        )}
                    </div>
                    {rows.map((row) => (
                        <Link key={row.id} to={row.to} className={isNew(row) ? 'unread14' : ''} onClick={() => openRow(row)}>
                            <Icon name={row.icon} size={18} />
                            <div>
                                <strong>{row.title}</strong>
                                <p>{row.body}</p>
                            </div>
                            {isNew(row) && <span aria-label="Chưa đọc" />}
                        </Link>
                    ))}
                </section>
            )}
        </div>
    );
}

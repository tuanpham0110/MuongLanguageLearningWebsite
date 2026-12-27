import { useState, useEffect, useRef } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import AssistantButton from '../components/AssistantButton.jsx';
import Icon from '../components/Icon.jsx';
import NotificationBell from '../components/NotificationBell.jsx';
import { Logo } from '../components/ui.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { useMessageNotifications } from '../context/MessageNotificationsContext.jsx';
import useMilestones from '../hooks/useMilestones.js';
import { NAV_GROUPS, NAV_ITEMS } from './nav.js';
import { learning } from '../services/api.js';
import { GOAL_EVENT, resumeLabel } from '../utils/learning.js';

function initials(name = '') {
    const parts = name.trim().split(/\s+/);
    return (parts.length > 1 ? parts[0][0] + parts[parts.length - 1][0] : parts[0]?.slice(0, 2) || '?').toUpperCase();
}

function UserMenu() {
    const { user, logout } = useAuth();
    const [open, setOpen] = useState(false);
    const ref = useRef(null);
    const { pathname } = useLocation();

    useEffect(() => setOpen(false), [pathname]);

    useEffect(() => {
        if (!open) return;
        const close = (e) => !ref.current?.contains(e.target) && setOpen(false);
        const esc = (e) => e.key === 'Escape' && setOpen(false);
        document.addEventListener('mousedown', close);
        document.addEventListener('keydown', esc);
        return () => {
            document.removeEventListener('mousedown', close);
            document.removeEventListener('keydown', esc);
        };
    }, [open]);

    return (
        <div className="user-menu" ref={ref}>
            <button className="user-menu__trigger" onClick={() => setOpen((v) => !v)} aria-expanded={open} aria-haspopup="menu">
                <span className="avatar">{initials(user?.name)}</span>
                <span className="user-menu__name">{user?.name}</span>
                <Icon name="chevron-down" size={16} />
            </button>
            {open && (
                <div className="user-menu__pop" role="menu">
                    <div className="user-menu__who">
                        <strong>{user?.name}</strong>
                        <span>{user?.email}</span>
                    </div>
                    <Link role="menuitem" to="/tai-khoan" className="user-menu__item">
                        <Icon name="user" size={20} />
                        Tài khoản
                    </Link>
                    <Link role="menuitem" to="/lich-su" className="user-menu__item">
                        <Icon name="calendar" size={20} />
                        Lịch sử học
                    </Link>
                    {user?.role === 'admin' && (
                        <Link role="menuitem" to="/quan-tri" className="user-menu__item user-menu__item--admin">
                            <Icon name="dashboard" size={20} />
                            Quản trị
                        </Link>
                    )}
                    <button role="menuitem" className="user-menu__item user-menu__item--danger" onClick={logout}>
                        <Icon name="logout" size={20} />
                        Đăng xuất
                    </button>
                </div>
            )}
        </div>
    );
}

function AppLayout() {
    const { user } = useAuth();
    const isAdmin = user?.role === 'admin';
    const [open, setOpen] = useState(false);
    const [info, setInfo] = useState(null);
    const location = useLocation();
    const notifications = useMessageNotifications();
    const reloadAdminUnread = notifications.refresh;
    useEffect(() => {
        setOpen(false);
        let alive = true;
        learning
            .overview()
            .then((d) => alive && setInfo(d))
            .catch(() => {});
        return () => {
            alive = false;
        };
    }, [location.pathname]);
    const due = info?.review.due ?? 0;
    const adminUnread = isAdmin ? notifications.admin : 0;
    const badges = { due, support: notifications.support, community: notifications.community };
    const badgeLabel = { due: 'câu cần ôn', support: 'tin nhắn hỗ trợ chưa đọc' };
    const today = info?.stats.today;
    const focus = info?.resume
        ? {
              id: info.resume.lessonId,
              number: info.resume.number,
              title: info.resume.title,
              label: resumeLabel(info.resume),
              pct: (info.resume.done / info.resume.total) * 100,
              cta: 'Học tiếp',
          }
        : info?.current
          ? {
                id: info.current.lesson.id,
                number: info.current.lesson.number,
                title: info.current.lesson.title,
                label: 'Bài tiếp theo',
                pct: null,
                cta: 'Bắt đầu',
            }
          : info?.completed
            ? { review: true, title: 'Ôn lại các bài đã học', label: 'Mở lộ trình', cta: 'Lộ trình', pct: null }
            : null;
    const streak = info?.stats.streak ?? 0;
    useMilestones(info, user?.id);
    useEffect(() => {
        const update = () =>
            learning
                .overview()
                .then(setInfo)
                .catch(() => {});
        window.addEventListener(GOAL_EVENT, update);
        return () => window.removeEventListener(GOAL_EVENT, update);
    }, []);
    const badgeCount = (item) => (item.badge && badges[item.badge] > 0 ? badges[item.badge] : 0);
    return (
        <div className={`app ${open ? 'is-nav-open' : ''}`}>
            <aside className="sidebar" aria-label="Điều hướng ứng dụng">
                <div className="sidebar__brand">
                    <Logo />
                </div>
                <nav className="sidebar__nav">
                    {NAV_GROUPS.map((g) => (
                        <div key={g.key} className="sidebar__group">
                            <span className="sidebar__label">{g.label}</span>
                            {NAV_ITEMS.filter((i) => i.group === g.key).map((item) => (
                                <NavLink key={item.to} to={item.to} className="sidebar__link">
                                    <Icon name={item.icon} size={20} />
                                    <span>{item.label}</span>
                                    {item.badge && badges[item.badge] > 0 && (
                                        <span
                                            className={`sidebar__badge ${item.badge !== 'due' ? 'sidebar__badge--message' : ''}`}
                                            aria-label={`${badges[item.badge]} ${badgeLabel[item.badge]}`}
                                        >
                                            {badges[item.badge] > 99 ? '99+' : badges[item.badge]}
                                        </span>
                                    )}
                                </NavLink>
                            ))}
                        </div>
                    ))}
                    {isAdmin && (
                        <NavLink to="/quan-tri" className="sidebar__link sidebar__admin">
                            <Icon name="dashboard" size={20} />
                            <span>Quản trị</span>
                            {adminUnread > 0 && (
                                <span
                                    className="sidebar__badge sidebar__badge--message"
                                    aria-label={`${adminUnread} tin nhắn hỗ trợ chưa đọc`}
                                >
                                    {adminUnread > 99 ? '99+' : adminUnread}
                                </span>
                            )}
                        </NavLink>
                    )}
                </nav>

                {focus && (
                    <Link to={focus.review ? '/bai-hoc' : `/hoc/${focus.id}`} className="side-card">
                        <span className="side-card__head">
                            <span className="side-card__label">
                                <Icon name="play" size={16} /> {focus.review ? 'Bài học' : focus.pct != null ? 'Đang học' : 'Tiếp theo'}
                            </span>
                            <span className="side-card__cta">
                                {focus.cta} <Icon name="arrow-right" size={16} />
                            </span>
                        </span>
                        <strong>{focus.review ? focus.title : `Bài ${focus.number}: ${focus.title}`}</strong>
                        {focus.pct != null && (
                            <span className="side-card__bar">
                                <span style={{ width: `${Math.max(4, focus.pct)}%` }} />
                            </span>
                        )}
                    </Link>
                )}

                {today && (
                    <Link to="/tong-quan" className="side-today" title="Mục tiêu hôm nay">
                        <span className="side-today__row">
                            <span>Hôm nay</span>
                            <b>
                                {Math.min(today.answered, today.goal)}/{today.goal} câu
                            </b>
                        </span>
                        <span className="side-card__bar side-card__bar--today">
                            <span style={{ width: `${Math.min(100, (today.answered / today.goal) * 100)}%` }} />
                        </span>
                        <span className="side-today__streak">
                            <Icon name="flame" size={16} /> {info.stats.streak} ngày liên tiếp
                        </span>
                    </Link>
                )}

                <div className="sidebar__foot" aria-hidden="true">
                    <p>
                        Mỗi ngày 5 phút,
                        <br />
                        giao tiếp được ngay.
                    </p>
                    <img src="/assets/mascot-point.webp" alt="" className="sidebar__mascot" loading="lazy" />
                    <svg className="sidebar__hills" viewBox="0 0 248 90" preserveAspectRatio="none">
                        <path className="sidebar__hill--back" d="M0 52 C40 28 70 30 110 46 S190 26 248 40 V90 H0Z" />
                        <path className="sidebar__hill--middle" d="M0 66 C50 48 96 70 140 60 S210 50 248 62 V90 H0Z" />
                        <path className="sidebar__hill--front" d="M0 80 C60 70 120 86 170 78 S230 74 248 80 V90 H0Z" />
                    </svg>
                </div>
            </aside>
            <div className="app__scrim" onClick={() => setOpen(false)} aria-hidden="true" />

            <div className="app__main">
                <header data-component="Navigation/Topbar" className="topbar">
                    <button className="topbar__toggle" onClick={() => setOpen(true)} aria-label="Mở menu">
                        <Icon name="menu" size={24} />
                    </button>
                    <div className="topbar__brand">
                        <Logo to="/tong-quan" compact />
                    </div>
                    <div className="topbar__right">
                        {info && (
                            <Link
                                to="/tong-quan"
                                className="streak"
                                title="Số ngày học liên tiếp"
                                aria-label={`${streak} ngày học liên tiếp`}
                            >
                                <Icon name="flame" size={20} /> {streak}
                            </Link>
                        )}
                        <AssistantButton mobile={true} />
                        <NotificationBell user={user} />
                        <UserMenu />
                    </div>
                </header>
                <main
                    className="app__content"
                    id="main"
                    data-area={
                        location.pathname.startsWith('/on-luyen') ? 'on-tap' : location.pathname === '/tong-quan' ? 'home' : undefined
                    }
                >
                    <div key={location.pathname} className="page-in">
                        <Outlet context={{ adminUnread, reloadAdminUnread }} />
                    </div>
                </main>
            </div>
            <nav className="tabbar" aria-label="Điều hướng nhanh">
                {NAV_ITEMS.filter((item) => item.tab).map((item) => (
                    <NavLink key={item.to} to={item.to} className="tabbar__link">
                        <span className="tabbar__icon">
                            <Icon name={item.icon} size={24} />
                            {badgeCount(item) > 0 && (
                                <b aria-label={`${badgeCount(item)} ${badgeLabel[item.badge]}`}>
                                    {badgeCount(item) > 99 ? '99+' : badgeCount(item)}
                                </b>
                            )}
                        </span>
                        {item.label}
                    </NavLink>
                ))}
            </nav>
            <AssistantButton mobile={false} />
        </div>
    );
}
export default AppLayout;

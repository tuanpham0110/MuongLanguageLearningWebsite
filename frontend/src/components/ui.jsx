import { useState, useId, forwardRef } from 'react';
import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import { SKILLS } from '../data/skills.js';

/* ───────────── Button ───────────── */
export function Button({
    variant = 'primary',
    size,
    block,
    loading,
    iconRight,
    iconLeft,
    to,
    className = '',
    children,
    disabled,
    ...attrs
}) {
    const classes = [
        'btn',
        variant !== 'primary' && 'btn--' + variant,
        size && 'btn--' + size,
        block && 'btn--block',
        loading && 'is-loading',
        className,
    ]
        .filter(Boolean)
        .join(' ');
    const content = (
        <>
            {iconLeft && <Icon name={iconLeft} size={20} />}
            {children}
            {iconRight && <Icon name={iconRight} size={20} />}
            {loading && <span className="spinner" aria-hidden="true" />}
        </>
    );
    const meta = {
        'data-component': 'Button',
        'data-variant': variant,
        'data-size': size || 'auto',
        'data-width': block ? 'fill' : 'auto',
    };
    if (to && !disabled && !loading) {
        return (
            <Link to={to} className={classes} {...meta} {...attrs}>
                {content}
            </Link>
        );
    }
    return (
        <button className={classes} disabled={disabled || loading} aria-busy={loading || undefined} {...meta} {...attrs}>
            {content}
        </button>
    );
}

/* ───────────── TextField ───────────── */
export const TextField = forwardRef(function TextField(
    { label, icon, error, hint, type = 'text', className = '', disabled, ...rest },
    ref
) {
    const id = useId();
    const [reveal, setReveal] = useState(false);
    const isPassword = type === 'password';
    const isSearch = type === 'search';
    const msgId = `${id}-msg`;

    return (
        <div className={`field ${error ? 'has-error' : ''} ${disabled ? 'is-disabled' : ''} ${className}`}>
            <label htmlFor={id} className={isSearch ? 'sr-only' : 'field__label'}>
                {label}
            </label>
            <div className="field__control">
                {icon && <Icon name={icon} size={20} className="field__icon" />}
                <input
                    ref={ref}
                    id={id}
                    className="field__input"
                    type={isPassword && reveal ? 'text' : type}
                    placeholder={isSearch ? label : undefined}
                    aria-invalid={error ? true : undefined}
                    aria-describedby={error || hint ? msgId : undefined}
                    disabled={disabled}
                    {...rest}
                />
                {isPassword && (
                    <button
                        type="button"
                        className="field__action"
                        disabled={disabled}
                        aria-pressed={reveal}
                        onClick={() => setReveal((v) => !v)}
                        aria-label={reveal ? 'Ẩn mật khẩu' : 'Hiện mật khẩu'}
                    >
                        <Icon name={reveal ? 'eye-off' : 'eye'} size={20} />
                    </button>
                )}
            </div>
            {error ? (
                <p id={msgId} className="field__msg" role="alert">
                    <Icon name="alert" size={16} />
                    {error}
                </p>
            ) : hint ? (
                <p id={msgId} className="field__hint">
                    {hint}
                </p>
            ) : null}
        </div>
    );
});

/* ───────────── Checkbox ───────────── */
export function Checkbox({ children, error, className = '', ...rest }) {
    return (
        <label className={`check ${error ? 'has-error' : ''} ${className}`}>
            <input type="checkbox" {...rest} />
            <span className="check__box">
                <Icon name="check" size={16} strokeWidth={3} />
            </span>
            <span>{children}</span>
        </label>
    );
}

/* ───────────── Progress ───────────── */
export function Progress({ value, label, className = '' }) {
    const v = Math.max(0, Math.min(100, value));
    return (
        <div
            className={`progress ${className}`}
            style={{ '--value': `${v}%` }}
            role="progressbar"
            aria-valuenow={v}
            aria-valuemin={0}
            aria-valuemax={100}
            aria-label={label}
        />
    );
}

/* ───────────── Ring ───────────── */
export function Ring({ value, size = 200, stroke = 24, children }) {
    const r = (size - stroke) / 2;
    const c = 2 * Math.PI * r;
    const v = Math.max(0, Math.min(100, value));
    return (
        <div className="ring" style={{ width: size, height: size }}>
            <svg width={size} height={size} aria-hidden="true">
                <circle className="ring__track" cx={size / 2} cy={size / 2} r={r} fill="none" strokeWidth={stroke} />
                <circle
                    className="ring__fill"
                    cx={size / 2}
                    cy={size / 2}
                    r={r}
                    fill="none"
                    strokeWidth={stroke}
                    strokeDasharray={c}
                    strokeDashoffset={c * (1 - v / 100)}
                />
            </svg>
            <div className="ring__label">{children}</div>
        </div>
    );
}

const ALERT_ICON = { info: 'info', success: 'check-circle', warning: 'alert', danger: 'alert' };

export function Alert({ tone = 'info', icon, title, children, action, className = '' }) {
    return (
        <div className={`notice notice--${tone} ${className}`} role={tone === 'danger' ? 'alert' : 'status'}>
            <Icon name={icon ?? ALERT_ICON[tone]} size={20} />
            <div className="notice__body">
                {title && <strong>{title}</strong>}
                {children}
            </div>
            {action}
        </div>
    );
}

const MASCOTS = {
    guide: { src: '/assets/mascot-point.webp' },
    study: { src: '/assets/mascot-book.webp' },
    cheer: { src: '/assets/mascot-point.webp' },
    locked: { src: '/assets/mascot-point.webp', sign: 'lock' },
    waiting: { src: '/assets/mascot-book.webp', sign: 'clock' },
    search: { src: '/assets/mascot-book.webp', sign: 'search' },
    exam: { src: '/assets/mascot-book.webp', sign: 'pencil' },
    error: { src: '/assets/mascot-point.webp', sign: 'alert' },
};

export function Mascot({ mood = 'guide', size = 120, className = '' }) {
    const s = MASCOTS[mood];
    return (
        <span className={`mascot ${className}`} style={{ '--mascot': `${size}px` }} aria-hidden="true">
            <img src={s.src} alt="" />
            {s.sign && (
                <span className="mascot__sign">
                    <Icon name={s.sign} strokeWidth={2.25} />
                </span>
            )}
        </span>
    );
}

export function SkillBadge({ skill, size = 20, className = '' }) {
    return (
        <span className={`skill-ic skill--${skill} ${className}`} aria-hidden="true">
            <Icon name={SKILLS[skill].icon} size={size} />
        </span>
    );
}

/* ───────────── States ───────────── */
export function EmptyState({ title, children, action, mood = 'study' }) {
    return (
        <div className="state">
            <Mascot mood={mood} />
            <h3 className="state__title">{title}</h3>
            {children && <p className="state__text">{children}</p>}
            {action}
        </div>
    );
}

export function ErrorState({ title = 'Không tải được dữ liệu', children, onRetry }) {
    return (
        <div className="state state--error" role="alert">
            <Mascot mood="error" />
            <h3 className="state__title">{title}</h3>
            <p className="state__text">{children || 'Đã có lỗi kết nối. Vui lòng kiểm tra mạng và thử lại.'}</p>
            {onRetry && (
                <Button variant="outline" size="sm" iconLeft="refresh" onClick={onRetry}>
                    Thử lại
                </Button>
            )}
        </div>
    );
}

export function Skeleton({ w = '100%', h = 16, r, style }) {
    return <div className="skeleton" style={{ width: w, height: h, borderRadius: r, ...style }} />;
}

/* ───────────── Logo ───────────── */
export function Logo({ light = false, compact = false }) {
    const { user } = useAuth();
    return (
        <Link
            to={user ? '/tong-quan' : '/'}
            onClick={() => window.scrollTo({ top: 0, behavior: 'instant' })}
            className={`logo ${light ? 'logo--light' : ''}`}
            aria-label="MUONGLAB - Trang chủ"
        >
            <img src="/assets/logo-mark.webp" alt="" width="22" height="26" />
            {!compact && <span>MUONGLAB</span>}
        </Link>
    );
}

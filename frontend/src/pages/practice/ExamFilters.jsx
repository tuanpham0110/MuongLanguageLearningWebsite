import { useEffect, useLayoutEffect, useRef } from 'react';
import Icon from '../../components/Icon.jsx';
import { LEVELS, PARTS, PART_ICONS, PART_LABELS } from './parts.js';

function Check({ label, icon, checked, onChange }) {
    return (
        <label className="p12-check">
            <input type="checkbox" checked={checked} onChange={onChange} />
            {icon && <Icon name={icon} size={18} />}
            {label}
        </label>
    );
}

/** "Bộ lọc" button and the panel that opens under it. */
export default function ExamFilters({ open, onOpen, parts, onParts, levels, onLevels }) {
    const buttonRef = useRef(null);
    const panelRef = useRef(null);
    const all = parts.length === PARTS.length;

    useLayoutEffect(() => {
        if (!open) return;
        const align = () => {
            const button = buttonRef.current.getBoundingClientRect();
            const panel = panelRef.current;
            const wrap = panel.parentElement.getBoundingClientRect();
            const clearance = innerWidth <= 900 ? 98 : 28; // room for the tab bar
            panel.style.maxHeight = `${Math.min(560, Math.max(180, innerHeight - button.bottom - clearance))}px`;
            panel.style.right = `${Math.max(0, Math.min(wrap.width - panel.offsetWidth, wrap.right - button.right))}px`;
        };
        align();
        window.addEventListener('resize', align);
        return () => window.removeEventListener('resize', align);
    }, [open]);

    useEffect(() => {
        if (!open) return;
        const dismiss = (e) => {
            if (!panelRef.current.contains(e.target) && !buttonRef.current.contains(e.target)) onOpen(false);
        };
        const onKey = (e) => {
            if (e.key !== 'Escape') return;
            onOpen(false);
            buttonRef.current.focus({ preventScroll: true });
        };
        document.addEventListener('pointerdown', dismiss, true);
        document.addEventListener('focusin', dismiss, true);
        document.addEventListener('keydown', onKey);
        return () => {
            document.removeEventListener('pointerdown', dismiss, true);
            document.removeEventListener('focusin', dismiss, true);
            document.removeEventListener('keydown', onKey);
        };
    }, [open, onOpen]);

    // From "Cả đề" the first click picks one part instead of removing it.
    const togglePart = (part) => onParts(all ? [part] : PARTS.filter((p) => (p === part ? !parts.includes(p) : parts.includes(p))));
    const toggleLevel = (level) => {
        const next = levels.includes(level) ? levels.filter((l) => l !== level) : [...levels, level];
        onLevels(next.length === LEVELS.length ? [] : next);
    };

    return (
        <>
            <button
                type="button"
                className={`btn btn--outline toggle176 ${levels.length || !all ? 'filtered176' : ''}`}
                ref={buttonRef}
                aria-controls="exam-filters"
                aria-expanded={open}
                onClick={() => onOpen(!open)}
            >
                Bộ lọc
                <Icon name="chevron-down" size={16} />
            </button>
            <section className="panel p12-filter panel176" id="exam-filters" ref={panelRef} hidden={!open} aria-label="Bộ lọc luyện đề">
                <fieldset>
                    <legend>Phần muốn luyện đề</legend>
                    <Check label="Cả đề" icon="clipboard" checked={all} onChange={() => onParts(all ? [] : PARTS)} />
                    {PARTS.map((part) => (
                        <Check
                            key={part}
                            label={PART_LABELS[part]}
                            icon={PART_ICONS[part]}
                            checked={!all && parts.includes(part)}
                            onChange={() => togglePart(part)}
                        />
                    ))}
                </fieldset>
                <fieldset>
                    <legend>Trình độ</legend>
                    <Check label="Mọi trình độ" checked={!levels.length} onChange={() => onLevels([])} />
                    {[...LEVELS].reverse().map((level) => (
                        <Check key={level} label={level} checked={levels.includes(level)} onChange={() => toggleLevel(level)} />
                    ))}
                </fieldset>
            </section>
        </>
    );
}

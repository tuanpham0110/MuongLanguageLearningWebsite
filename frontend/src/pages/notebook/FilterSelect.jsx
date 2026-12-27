import { useState, useRef, useLayoutEffect } from 'react';

export default function FilterSelect({ value, onChange, children, 'aria-label': label }) {
    const items = children.flat().map((item) => ({ text: item.props.children, key: item.props.value ?? item.props.children }));
    const sel = Math.max(
        0,
        items.findIndex((item) => item.key === value)
    );
    const ref = useRef(null);
    const buf = useRef({ q: '', time: 0 });
    const id = 'book23-' + (label === 'Loại' ? 'type' : 'topic');
    const [open, set] = useState(false);
    const [pos, mark] = useState(sel);
    const choose = (n) => {
        set(false);
        ref.current.firstChild.focus({ preventScroll: true });
        onChange({ target: { value: items[n].key } });
    };
    useLayoutEffect(() => {
        if (!open) return;
        const root = ref.current;
        const list = root.lastChild;
        const fit = () => {
            const rect = root.getBoundingClientRect();
            const below = innerHeight - rect.bottom - 16;
            const above = rect.top - 16;
            const up = below < 230 && above > below;
            list.style.bottom = up ? 'calc(100% + 8px)' : 'auto';
            list.style.top = up ? 'auto' : 'calc(100% + 8px)';
            list.style.maxHeight = Math.max(96, Math.min(520, up ? above : below)) + 'px';
        };
        const close = (event) => {
            if (!root.contains(event.target)) set(false);
        };
        fit();
        document.addEventListener('pointerdown', close);
        window.addEventListener('resize', fit);
        window.addEventListener('scroll', fit, true);
        return () => {
            document.removeEventListener('pointerdown', close);
            window.removeEventListener('resize', fit);
            window.removeEventListener('scroll', fit, true);
        };
    }, [open]);
    useLayoutEffect(() => {
        if (open) ref.current.lastChild.children[pos]?.scrollIntoView({ block: 'nearest' });
    }, [open, pos]);
    function key(event) {
        const key = event.key;
        if (event.ctrlKey || event.metaKey) return;
        if (key === 'Tab') {
            set(false);
            return;
        }
        if (key === 'Escape') {
            set(false);
            return;
        }
        if (key === 'Enter' || key === ' ') {
            event.preventDefault();
            if (open) {
                choose(pos);
            } else {
                mark(sel);
                set(true);
            }
            return;
        }
        let n = open ? pos : sel;
        if (key === 'ArrowDown') {
            n++;
        } else if (key === 'ArrowUp') {
            n--;
        } else if (key === 'Home') {
            n = 0;
        } else if (key === 'End') {
            n = items.length - 1;
        } else if (key.length === 1) {
            let t = Date.now();
            let current = buf.current;
            current.q = (t - current.time < 700 ? current.q : '') + key.toLowerCase();
            current.time = t;
            n = items.findIndex((item) => item.text.toLowerCase().startsWith(current.q));
            if (n < 0) return;
        } else {
            return;
        }
        event.preventDefault();
        mark(Math.max(0, Math.min(n, items.length - 1)));
        set(true);
    }
    return (
        <div className="pick23" ref={ref}>
            <button
                type="button"
                className="select"
                role="combobox"
                aria-label={label}
                aria-expanded={open}
                aria-controls={id}
                aria-activedescendant={open ? id + pos : undefined}
                onKeyDown={key}
                onBlur={() => set(false)}
                onClick={() => {
                    mark(sel);
                    set(!open);
                }}
            >
                {items[sel].text}
            </button>
            {open && (
                <div id={id} role="listbox" aria-label={label} className="menu23" onMouseDown={(event) => event.preventDefault()}>
                    {items.map((item, index) => (
                        <div
                            key={item.key}
                            id={id + index}
                            role="option"
                            aria-selected={sel === index}
                            className={index === pos ? 'cursor23' : ''}
                            onClick={() => choose(index)}
                        >
                            {item.text}
                        </div>
                    ))}
                </div>
            )}
        </div>
    );
}

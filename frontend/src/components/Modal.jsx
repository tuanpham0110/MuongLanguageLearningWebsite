import { useEffect, useRef } from 'react';
import { createPortal } from 'react-dom';
import Icon from './Icon.jsx';

/** `closable={false}` leaves out the X button; Escape and a click outside still close the dialog. */
export default function Modal({ open, onClose, title, icon, className = '', closable = true, children, footer }) {
    const ref = useRef(null);
    // callers usually pass an inline `onClose`; keeping it in a ref stops the effect below from
    // re-running (and stealing focus from an input inside the dialog) on every parent render
    const closeRef = useRef(onClose);
    closeRef.current = onClose;

    useEffect(() => {
        if (!open) return;
        const prev = document.activeElement;
        const onKey = (event) => {
            if (event.key === 'Escape') return closeRef.current();
            if (event.key !== 'Tab' || !ref.current) return;
            const controls = [
                ...ref.current.querySelectorAll(
                    'a[href], button:not(:disabled), input:not(:disabled), select:not(:disabled), textarea:not(:disabled), [tabindex="0"]'
                ),
            ].filter((item) => item.offsetParent !== null);
            if (!controls.length) return event.preventDefault();
            const [first, last] = [controls[0], controls.at(-1)];
            const active = document.activeElement;
            if (event.shiftKey ? active === first || active === ref.current : active === last) {
                event.preventDefault();
                (event.shiftKey ? last : first).focus();
            }
        };
        document.addEventListener('keydown', onKey);
        document.body.style.overflow = 'hidden';
        // leave focus where an autoFocus field already put it
        if (!ref.current?.contains(document.activeElement)) ref.current?.focus();
        return () => {
            document.removeEventListener('keydown', onKey);
            document.body.style.overflow = '';
            prev?.focus?.();
        };
    }, [open]);
    if (open)
        return createPortal(
            <div className={`modal ${className}`} onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
                <div
                    data-component="Overlay/Modal"
                    className="modal__dialog"
                    role="dialog"
                    aria-modal="true"
                    aria-labelledby="modal-title"
                    tabIndex={-1}
                    ref={ref}
                >
                    <header className="modal__head">
                        {icon}
                        <h2 id="modal-title">{title}</h2>
                        {closable && (
                            <button className="icon-btn" onClick={onClose} aria-label="Đóng">
                                <Icon name="x" size={20} />
                            </button>
                        )}
                    </header>
                    <div className="modal__body">{children}</div>
                    {footer && <footer className="modal__foot">{footer}</footer>}
                </div>
            </div>,
            document.body
        );
    return null;
}

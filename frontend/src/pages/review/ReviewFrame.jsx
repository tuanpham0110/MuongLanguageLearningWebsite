import { useEffect, useLayoutEffect } from 'react';
import { createPortal } from 'react-dom';
import SessionBar from '../../components/learn/SessionBar.jsx';

/** Full-screen frame of a session. `step` changes when another question (or the result) is shown. */
export default function ReviewFrame({ title, count, value, onExit, exitLabel, step, onKeyDown, children }) {
    useEffect(() => {
        if (!onKeyDown) return;
        window.addEventListener('keydown', onKeyDown);
        return () => window.removeEventListener('keydown', onKeyDown);
    }, [onKeyDown]);
    useLayoutEffect(() => {
        window.scrollTo(0, 0);
    }, [step]);
    return createPortal(
        <div className="player-page review181">
            <SessionBar title={title} count={count} value={value} onExit={onExit} exitLabel={exitLabel} />
            <div className="player-shell player-shell--single">
                <main className="player-main">{children}</main>
            </div>
        </div>,
        document.body
    );
}

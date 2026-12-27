import { useState, useEffect, useLayoutEffect } from 'react';
import BookPage from './BookPage.jsx';

const TURN_MS = 700;

const STAGGER_MS = 90;

const PHONE_TURN_MS = 420;

const PHONE_QUERY = '(max-width: 860px)';

export function TurningSheets({ from, to, forward, sheets, phone }) {
    const spreadOf = (view) => (
        <>
            <BookPage side="left" view={view} />
            <BookPage side="right" view={view} />
        </>
    );
    const [near, far] = forward ? ['right', 'left'] : ['left', 'right'];
    return (
        <div className={`book__turn ${forward ? 'is-forward' : 'is-back'}`} aria-hidden="true" inert="">
            {phone ? (
                <>
                    {!forward && <div className="book__under">{spreadOf(from)}</div>}
                    <div className="leaf leaf--phone">{spreadOf(forward ? from : to)}</div>
                </>
            ) : (
                <>
                    <div className={`book__under book__under--${far}`}>
                        <BookPage side={far} view={from} />
                    </div>
                    <div className="book__leaves">
                        {Array.from({ length: sheets }, (_, index) => (
                            <div
                                key={index}
                                className={`leaf leaf--${near}`}
                                style={{ '--lift': `${sheets - 1 - index}px`, animationDelay: `${index * STAGGER_MS}ms` }}
                            >
                                <div className="leaf__face">{index === 0 && <BookPage side={near} view={from} />}</div>
                                <div className="leaf__face leaf__face--back">
                                    {index === sheets - 1 && <BookPage side={far} view={to} />}
                                </div>
                            </div>
                        ))}
                    </div>
                </>
            )}
        </div>
    );
}

export function usePageTurn(view, memory, sheetRef) {
    const [turn, setTurn] = useState(null);
    useLayoutEffect(() => {
        const previous = memory.current;
        memory.current = view;
        if (!previous || !view || previous === view) return;
        const distance = view.part - previous.part || view.spread - previous.spread;
        if (!distance || (view.part === previous.part && view.total !== previous.total)) return;
        const phone = window.matchMedia(PHONE_QUERY).matches;
        const still = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const book = sheetRef.current?.closest('.book');
        if (phone && book && sheetRef.current.getBoundingClientRect().top < 0)
            book.scrollIntoView({ block: 'start', behavior: still ? 'auto' : 'smooth' });
        if (!still)
            setTurn((last) => ({
                id: (last?.id ?? 0) + 1,
                from: previous,
                to: view,
                forward: distance > 0,
                sheets: view.part === previous.part ? Math.min(3, Math.abs(distance)) : 3,
                phone: phone,
            }));
    });
    useEffect(() => {
        if (!turn) return;
        const timer = setTimeout(() => setTurn(null), turn.phone ? PHONE_TURN_MS : TURN_MS + (turn.sheets - 1) * STAGGER_MS);
        return () => clearTimeout(timer);
    }, [turn]);
    return turn;
}

export function useSheetSwipe(sheetRef, view) {
    const [height, setHeight] = useState(0);
    useLayoutEffect(() => {
        if (view && sheetRef.current.offsetHeight > height) setHeight(sheetRef.current.offsetHeight);
    }, [view, height, sheetRef]);
    useEffect(() => {
        let width = window.innerWidth;
        const onResize = () => window.innerWidth !== width && ((width = window.innerWidth), setHeight(0));
        window.addEventListener('resize', onResize);
        return () => window.removeEventListener('resize', onResize);
    }, []);
    return height;
}

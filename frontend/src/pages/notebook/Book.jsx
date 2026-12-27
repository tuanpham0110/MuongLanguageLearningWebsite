import { useState, useEffect, useRef, useMemo } from 'react';
import { Button } from '../../components/ui.jsx';
import { EntryDetail } from './BookEntry.jsx';
import BookPage from './BookPage.jsx';
import { PAGE_SIZE, headword, initialLetter } from './book.js';
import { TurningSheets, usePageTurn, useSheetSwipe } from './pageTurn.jsx';

export default function Book({
    tabs,
    dir,
    part = 0,
    memory,
    items,
    total = 0,
    spread = 0,
    index = [],
    onSpread,
    children,
    loading,
    isSaved,
    ...rest
}) {
    const ownMemory = useRef(null);
    const remembered = memory ?? ownMemory;
    const [openId, setOpenId] = useState(null);
    const touchStart = useRef(null);
    const sheetRef = useRef(null);
    const current = useMemo(() => ({ dir, part, items, total, spread, index, isSaved }), [dir, part, items, total, spread, index, isSaved]);
    const waiting = !!children && loading && !items.length && !!remembered.current;
    const view = waiting ? remembered.current : children ? null : current;
    const turn = usePageTurn(view, remembered, sheetRef);
    const height = useSheetSwipe(sheetRef, view);
    const shown = view ?? current;
    const lastSpread = Math.max(0, Math.ceil(shown.total / PAGE_SIZE) - 1);
    const openEntry = items.find((item) => item.id === openId);
    const lettersHere = new Set(shown.items.map((item) => initialLetter(headword(item, shown.dir))));
    const pageProps = { ...rest, view: view, onOpen: (entry) => setOpenId(entry.id) };
    const goTo = (target) => view && !waiting && target >= 0 && target <= lastSpread && target !== spread && onSpread(target);
    useEffect(() => {
        if (!view) return;
        const onKey = (event) => {
            if (
                !event.altKey &&
                !event.ctrlKey &&
                !event.metaKey &&
                !event.target.closest?.('input, textarea, select, [role="dialog"], [role="tablist"]')
            ) {
                if (event.key === 'ArrowRight') {
                    goTo(spread + 1);
                } else if (event.key === 'ArrowLeft') goTo(spread - 1);
            }
        };
        window.addEventListener('keydown', onKey);
        return () => window.removeEventListener('keydown', onKey);
    });
    return (
        <section className="book" aria-label="Sổ tay Mường - Việt">
            {tabs}
            <div className="book__cover">
                <div
                    ref={sheetRef}
                    className={`book__sheet ${turn ? 'is-turning' : ''}`}
                    style={height ? { '--book-h': `${height}px` } : undefined}
                    aria-busy={loading || undefined}
                    onTouchStart={(event) => (touchStart.current = event.touches[0].clientX)}
                    onTouchEnd={(event) => {
                        const distance = event.changedTouches[0].clientX - (touchStart.current ?? event.changedTouches[0].clientX);
                        if (Math.abs(distance) > 80) goTo(spread + (distance < 0 ? 1 : -1));
                    }}
                >
                    {view ? (
                        <>
                            <BookPage side="left" {...pageProps} />
                            <BookPage side="right" {...pageProps} />
                            {spread > 0 && (
                                <span className="book__corner book__corner--prev" aria-hidden="true" onClick={() => goTo(spread - 1)} />
                            )}
                            {spread < lastSpread && (
                                <span className="book__corner book__corner--next" aria-hidden="true" onClick={() => goTo(spread + 1)} />
                            )}
                            {turn && turn.to.part === view.part && turn.to.spread === view.spread && turn.to.total === view.total && (
                                <TurningSheets {...turn} key={turn.id} />
                            )}
                        </>
                    ) : (
                        <div className="book__page book__page--full">{children}</div>
                    )}
                </div>
                {view && shown.index.length > 1 && (
                    <nav
                        className="book__thumbs"
                        aria-label="Tra theo chữ cái"
                        style={{ '--rows': Math.max(12, Math.ceil(shown.index.length / 2)) }}
                    >
                        {shown.index.map((item) => (
                            <button
                                key={item.letter}
                                type="button"
                                aria-current={lettersHere.has(item.letter) ? 'true' : undefined}
                                aria-label={`Vần ${item.letter}`}
                                onClick={() => goTo(Math.floor(item.offset / PAGE_SIZE))}
                            >
                                {item.letter}
                            </button>
                        ))}
                    </nav>
                )}
            </div>
            {view && (
                <nav className="book__nav" aria-label="Lật trang">
                    <Button variant="outline" iconLeft="arrow-left" disabled={shown.spread === 0} onClick={() => goTo(spread - 1)}>
                        Trước
                    </Button>
                    <span role="status">
                        Trang {shown.spread * 2 + 1}-{shown.spread * 2 + 2} / {(lastSpread + 1) * 2}
                    </span>
                    <Button
                        variant="outline"
                        iconRight="arrow-right"
                        disabled={shown.spread >= lastSpread}
                        onClick={() => goTo(spread + 1)}
                    >
                        Sau
                    </Button>
                </nav>
            )}
            {openEntry && (
                <EntryDetail
                    entry={openEntry}
                    saved={isSaved(openEntry)}
                    onToggle={rest.onToggle}
                    busy={rest.busyId === openEntry.id}
                    onClose={() => setOpenId(null)}
                />
            )}
        </section>
    );
}

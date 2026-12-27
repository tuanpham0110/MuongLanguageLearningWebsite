import { BookEntry } from './BookEntry.jsx';
import { PAGE_SIZE, headword, homographs, initialLetter } from './book.js';

export default function BookPage({ side, view, ...rest }) {
    const { items, dir, index, spread } = view;
    const half = Math.ceil(items.length / 2);
    const right = side === 'right';
    const rows = homographs(items, dir).slice(right ? half : 0, right ? undefined : half);
    const offset = spread * PAGE_SIZE + (right ? half : 0);
    const guide = index.length > 0 && (right ? rows.at(-1) : rows[0])?.entry;
    return (
        <div className={`book__page book__page--${side}`}>
            <p className="book__guide" aria-hidden="true">
                {guide && headword(guide, dir)}
            </p>
            <ol className="book__list">
                {rows.map(({ entry, meaningNo, sub }, row) => {
                    const letter = initialLetter(headword(entry, dir));
                    return [
                        index.some((item) => item.letter === letter && item.offset === offset + row) && (
                            <li key={`letter-${letter}`} className="book__letter">
                                <h2>{letter}</h2>
                            </li>
                        ),
                        <BookEntry
                            key={entry.id}
                            entry={entry}
                            meaningNo={meaningNo}
                            sub={sub}
                            top={row === 0}
                            dir={dir}
                            saved={view.isSaved(entry)}
                            onToggle={rest.onToggle}
                            onOpen={rest.onOpen}
                            onLookup={rest.onLookup}
                            busy={rest.busyId === entry.id}
                        />,
                    ];
                })}
            </ol>
            <p className="book__no" aria-hidden="true">
                {spread * 2 + (right ? 2 : 1)}
            </p>
        </div>
    );
}

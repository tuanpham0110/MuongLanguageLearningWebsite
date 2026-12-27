import Icon from '../../components/Icon.jsx';
import SpeakButton from '../../components/learn/SpeakButton.jsx';
import { ARTWORK, SOURCES_LABEL, coverOf, displayTitle, readingMinutes, safeUrl, sectionId, topicOf } from './articles.js';
import { QUICK_READS } from './quickReads.js';

export function ArticleRow({ article, topic, place, onOpen, ...rest }) {
    const cover = ARTWORK[displayTitle(article)] ? { src: ARTWORK[displayTitle(article)] } : coverOf(article);
    const steps = QUICK_READS[article.id]?.steps.length;
    return (
        <li>
            <button type="button" data-component="Handbook/ArticleRow" className="hb-row" onClick={() => onOpen(article.id)}>
                <img
                    src={cover.src}
                    alt=""
                    loading="lazy"
                    className={cover.figure ? `is-${cover.figure}` : undefined}
                    style={{ objectPosition: cover.at }}
                />
                <span>
                    <strong>{displayTitle(article)}</strong>
                    <small>
                        {topic && `${topicOf(article)} · `}
                        {place === 'done'
                            ? 'Đã đọc'
                            : place > 0 && steps
                              ? `Đang đọc phần ${place + 1}/${steps}`
                              : `${readingMinutes(article)} phút đọc`}
                    </small>
                </span>
            </button>
            <SaveArticleButton article={article} {...rest} />
        </li>
    );
}

export function ResourceItem({ resource, open = false }) {
    const url = safeUrl(resource.url);
    return (
        <li id={`tai-lieu-${resource.id}`}>
            <details className="hb-source" open={open}>
                <summary>
                    <span>
                        <strong>{resource.title}</strong>
                        <small>
                            {resource.type} · {resource.provider}
                        </small>
                    </span>
                    <Icon name="chevron-down" size={20} />
                </summary>
                <p>{resource.description}</p>
                {[
                    ['Phạm vi', resource.dialect],
                    ['Truy cập', resource.access],
                    ['Lưu ý', resource.note],
                ].map(
                    ([label, value]) =>
                        value && (
                            <p key={label}>
                                <b>{label}:</b> {value}
                            </p>
                        )
                )}
                {url ? (
                    <a
                        className="btn btn--outline btn--sm"
                        href={url}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Mở tài liệu gốc: ${resource.title} (tab mới)`}
                    >
                        Mở tài liệu gốc <Icon name="external" size={16} />
                    </a>
                ) : (
                    <p className="muted small">Liên kết đang được cập nhật.</p>
                )}
            </details>
        </li>
    );
}

export function SaveArticleButton({ article, saved, busy, onToggle, named }) {
    return (
        <button
            type="button"
            className={`hb-save ${named ? 'hb-save--named' : ''} ${saved ? 'is-saved' : ''}`}
            aria-pressed={saved}
            disabled={busy}
            aria-label={named ? undefined : `Lưu bài “${article.title}”`}
            title={saved ? 'Đã lưu, bấm để bỏ' : 'Lưu bài viết'}
            onClick={() => onToggle(article)}
        >
            <Icon name={saved ? 'bookmark-filled' : 'bookmark'} size={20} />
            {named && (saved ? 'Đã lưu' : 'Lưu bài viết')}
        </button>
    );
}

function ArticleTable({ table }) {
    const muongColumns = new Set(table.mtq ?? []);
    return (
        <div className="prose__table">
            <table>
                <caption>{table.caption}</caption>
                <thead>
                    <tr>
                        {table.head.map((item, index) =>
                            item ? (
                                <th key={index} scope="col">
                                    {item}
                                </th>
                            ) : (
                                <td key={index} />
                            )
                        )}
                    </tr>
                </thead>
                <tbody>
                    {table.rows.map((row) => (
                        <tr key={row.join('|')}>
                            {row.map((item, index) => (
                                <td
                                    key={index}
                                    lang={muongColumns.has(index) ? 'mtq' : undefined}
                                    className={muongColumns.has(index) ? 'is-mtq' : undefined}
                                >
                                    {item}
                                </td>
                            ))}
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>
    );
}

export function ArticleBlock({ block, vocabulary, sentences }) {
    if (block.p) {
        return <p>{block.p}</p>;
    }
    if (block.h) {
        return (
            <h2 id={sectionId(block.h)} tabIndex={-1}>
                {block.h}
            </h2>
        );
    }
    if (block.note) {
        return <p className="prose__note">{block.note}</p>;
    }
    if (block.table) {
        return <ArticleTable table={block.table} />;
    }
    if (block.list) {
        return (
            <ul>
                {block.list.map((item) => (
                    <li key={item}>{item}</li>
                ))}
            </ul>
        );
    }
    if (block.vocab) {
        const words = block.vocab === '*' ? vocabulary : vocabulary.filter((item) => item.topic === block.vocab);
        return (
            <ArticleTable
                table={{
                    caption: 'Từ vựng',
                    head: ['Tiếng Mường', 'Nghĩa', 'Chủ đề'],
                    mtq: [0],
                    rows: words.map((item) => [item.word, item.meaning, item.topic]),
                }}
            />
        );
    }
    if (block.sentences) {
        return (
            <ul className="sentence-list">
                {sentences.map((sentence) => (
                    <li key={sentence.id}>
                        <SpeakButton text={sentence.text} src={sentence.audioUrl} />
                        <span>
                            <strong lang="mtq">{sentence.text}</strong>
                            <small>{sentence.meaning}</small>
                        </span>
                    </li>
                ))}
            </ul>
        );
    }
    return null;
}

export function SourceList({ list }) {
    return (
        <section className="hb-sources" aria-labelledby={sectionId(SOURCES_LABEL)}>
            <h2 id={sectionId(SOURCES_LABEL)} tabIndex={-1}>
                {SOURCES_LABEL}
            </h2>
            <ol>
                {list.map((item) => {
                    const url = safeUrl(item.url);
                    return (
                        <li key={item.title}>
                            {url ? (
                                <a className="link" href={url} target="_blank" rel="noopener noreferrer">
                                    {item.title}
                                </a>
                            ) : (
                                <strong>{item.title}</strong>
                            )}
                            {item.locator && <span>{item.locator}</span>}
                            {item.dialect && <span>Phạm vi: {item.dialect}</span>}
                            {item.note && <span>{item.note}</span>}
                        </li>
                    );
                })}
            </ol>
        </section>
    );
}

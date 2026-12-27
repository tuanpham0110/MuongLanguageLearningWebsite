import { useState, useEffect } from 'react';
import Icon from '../../components/Icon.jsx';
import { Button } from '../../components/ui.jsx';
import { SOURCES_LABEL, bannerOf, relatedArticles, sectionId, topicOf } from './articles.js';
import { ArticleBlock, SaveArticleButton, SourceList } from './parts.jsx';

function jumpTo(id) {
    const element = document.getElementById(id);
    element?.scrollIntoView({
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth',
        block: 'start',
    });
    element?.focus({ preventScroll: true });
}

function useActiveSection(headings) {
    const [active, setActive] = useState(null);
    const key = headings.join('|');
    useEffect(() => {
        const names = key.split('|');
        const update = () => {
            const passed = names.filter(
                (name) => (document.getElementById(sectionId(name))?.getBoundingClientRect().top ?? Infinity) < 160
            );
            setActive(passed.at(-1) ?? names[0]);
        };
        update();
        window.addEventListener('scroll', update, { passive: true });
        return () => window.removeEventListener('scroll', update);
    }, [key]);
    return active;
}

export default function ArticleReader({ article, articles, data, save, back, backLabel, onRead }) {
    const body = article.body ?? [];
    const sources = body.flatMap((item) => item.references ?? []);
    const headings = [...body.filter((item) => item.h).map((item) => item.h), ...(sources.length ? [SOURCES_LABEL] : [])];
    const activeHeading = useActiveSection(headings);
    const related = relatedArticles(article, articles);
    const lead = Math.max(
        1,
        body.findIndex((item) => item.h)
    );
    const renderBlock = (block, index) =>
        block.references ? null : (
            <ArticleBlock key={index} block={block} vocabulary={data.vocabulary ?? []} sentences={data.sentences ?? []} />
        );
    const contents = (
        <ul>
            {headings.map((item) => (
                <li key={item}>
                    <button
                        type="button"
                        aria-current={item === activeHeading ? 'true' : undefined}
                        onClick={() => jumpTo(sectionId(item))}
                    >
                        {item}
                    </button>
                </li>
            ))}
        </ul>
    );
    return (
        <div data-component="Handbook/Reader" className="hb-read">
            <div className="hb-read__bar">
                <button type="button" className={backLabel === 'Tiếng Mường' ? 'hb-save hb-save--named' : 'back-link'} onClick={back}>
                    <Icon name="arrow-left" size={20} /> {backLabel}
                </button>
                <SaveArticleButton article={article} named={true} {...save} />
            </div>
            <article>
                <header>
                    <p className="label-caps">
                        <span>{topicOf(article)}</span>
                        <span>{article.minutes} phút đọc</span>
                    </p>
                    <h1>{article.title}</h1>
                    <p className="hb-read__lead">{article.excerpt}</p>
                </header>
                {headings.length > 1 && (
                    <details className="hb-toc hb-toc--fold">
                        <summary>
                            Trong bài này <Icon name="chevron-down" size={20} />
                        </summary>
                        {contents}
                    </details>
                )}
                <div className="prose">
                    {body.slice(0, lead).map(renderBlock)}
                    {topicOf(article) === 'Văn hóa' && <img src={bannerOf(article).src} alt="" width="640" height="320" />}
                    {body.slice(lead).map((item, index) => renderBlock(item, lead + index))}
                </div>
                {sources.length > 0 && <SourceList list={sources} />}
                <footer className="hb-read__foot">
                    <Button variant="outline" iconLeft="arrow-left" onClick={back}>
                        {backLabel}
                    </Button>
                    <Button variant="outline" iconRight="arrow-up" onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}>
                        Đầu trang
                    </Button>
                </footer>
            </article>
            <aside aria-label="Mục lục và bài liên quan">
                {headings.length > 1 && (
                    <nav className="hb-toc" aria-label="Trong bài này">
                        <h2>Trong bài này</h2>
                        {contents}
                    </nav>
                )}
                {related.length > 0 && (
                    <nav className="hb-next" aria-labelledby="hb-next">
                        <h2 id="hb-next">Đọc tiếp</h2>
                        <ul>
                            {related.map((item) => (
                                <li key={item.id}>
                                    <button type="button" onClick={() => onRead(item.id)}>
                                        <span>
                                            <small>{topicOf(item)}</small>
                                            <strong>{item.title}</strong>
                                        </span>
                                        <Icon name="arrow-right" size={20} />
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </nav>
                )}
            </aside>
        </div>
    );
}

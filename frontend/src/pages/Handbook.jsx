import { useState, useEffect, useRef, useMemo, useLayoutEffect } from 'react';
import { useSearchParams } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import SearchField from '../components/SearchField.jsx';
import { Button, EmptyState, ErrorState, Skeleton } from '../components/ui.jsx';
import { useToast } from '../context/ToastContext.jsx';
import useAsync from '../hooks/useAsync.js';
import QuickReader from './handbook/QuickReader.jsx';
import {
    TOPIC_ART,
    FEATURED_ID,
    TOPICS,
    displayTitle,
    featuredRank,
    fold,
    readingMinutes,
    readingPlaces,
    searchText,
    topicCover,
    topicOf,
} from './handbook/articles.js';
import { ArticleRow, ResourceItem } from './handbook/parts.jsx';
import { learning } from '../services/api.js';

const SECTIONS = [
    { key: null, label: 'Khám phá' },
    { key: 'nguon', label: 'Tài liệu' },
    { key: 'da-luu', label: 'Đã lưu', icon: 'bookmark' },
];

const ALL = 'Tất cả';

const scrollPlaces = new Map();

function Library() {
    const { data, error, loading, reload } = useAsync(() => learning.handbook(), []);
    const toast = useToast();
    const [params, setParams] = useSearchParams();
    const [savedIds, setSavedIds] = useState(null);
    const [busyId, setBusyId] = useState(null);
    const asked = params.get('muc');
    const section = asked === 'hoc-lieu' ? 'nguon' : SECTIONS.some((item) => item.key === asked) ? asked : null;
    const query = params.get('q') ?? '';
    const [value, setValue] = useState(query);
    const typed = useRef({ last: query, waiting: new Set() });
    const topic = params.get('chu-de') ?? ALL;
    const more = params.get('them') ?? '';
    const openId = params.get('bai');
    const resourceId = params.get('tai-lieu');
    useEffect(() => {
        const current = typed.current;
        if (query === current.last) {
            current.waiting.clear();
        } else if (!current.waiting.has(query)) {
            current.last = query;
            setValue(query);
        }
    }, [query]);
    const search = (text) => {
        setValue(text);
        typed.current.last = text;
        typed.current.waiting.add(text);
        patchParams({ q: text }, { replace: true });
    };
    useEffect(() => {
        learning
            .savedArticles()
            .then(setSavedIds)
            .catch(() => setSavedIds((ids) => ids ?? []));
    }, []);
    const articles = useMemo(
        () => [...(data?.articles ?? [])].filter((item) => !item.draft).sort((a, b) => featuredRank(a) - featuredRank(b)),
        [data]
    );
    const resources = data?.resources ?? [];
    const topics = useMemo(() => {
        const set = new Set(articles.map(topicOf));
        return [...TOPICS, ...[...set].filter((item) => !TOPICS.includes(item))];
    }, [articles]);
    const patchParams = (patch, options) => {
        const next = Object.fromEntries([...params]);
        for (const [key, val] of Object.entries(patch)) {
            if (val == null || val === '' || val === ALL) {
                delete next[key];
            } else {
                next[key] = val;
            }
        }
        setParams(next, options);
    };
    const place = [section, query, topic, more].join('|');
    const read = (id) => {
        if (!openId) scrollPlaces.set(place, window.scrollY);
        patchParams({ bai: id });
    };
    const close = () => patchParams({ bai: null });
    const article = articles.find((item) => item.id === openId);
    useLayoutEffect(() => {
        if (data) {
            if (article) {
                window.scrollTo({ top: 0 });
            } else if (scrollPlaces.has(place)) {
                window.scrollTo({ top: scrollPlaces.get(place) });
                scrollPlaces.delete(place);
            }
        }
        // only when another article opens or the library finishes loading, not on every filter change
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [article?.id, !data]);
    useEffect(() => {
        if (data && resourceId)
            requestAnimationFrame(() => document.getElementById(`tai-lieu-${resourceId}`)?.scrollIntoView({ block: 'center' }));
    }, [data, resourceId]);
    async function toggleSaved(target) {
        const remove = savedIds?.includes(target.id);
        setBusyId(target.id);
        try {
            setSavedIds(await (remove ? learning.unsaveArticle(target.id) : learning.saveArticle(target.id)));
            toast(remove ? 'Đã bỏ lưu bài viết' : 'Đã lưu bài viết');
        } catch (error) {
            toast(error.message, { tone: 'error' });
        } finally {
            setBusyId(null);
        }
    }
    const saveProps = (target) => ({ saved: !!savedIds?.includes(target.id), busy: busyId === target.id, onToggle: toggleSaved });
    const needle = fold(query.trim());
    if (article) {
        return (
            <QuickReader
                key={article.id}
                article={article}
                articles={articles}
                data={data}
                save={saveProps(article)}
                back={close}
                backLabel={
                    section === 'da-luu'
                        ? 'Bài đã lưu'
                        : needle
                          ? 'Kết quả tìm kiếm'
                          : topic !== ALL
                            ? topic.split('|').join(', ')
                            : more
                              ? 'Tất cả bài viết'
                              : 'Cẩm nang'
                }
                onRead={read}
            />
        );
    }
    const matches = (text) => needle.split(/\s+/).every((item) => text.includes(item));
    const found = articles.filter((item) => !needle || matches(fold(`${searchText(item)} ${topicOf(item)}`)));
    const places = readingPlaces();
    const home = !section && !needle && topic === ALL && !more;
    const featured = home ? articles.find((item) => item.id === FEATURED_ID) : undefined;
    const listed =
        section === 'da-luu'
            ? (savedIds ?? [])
                  .map((id) => found.find((item) => item.id === id))
                  .filter((item) => item && (topic === ALL || topic.split('|').includes(topicOf(item))))
            : found.filter((item) => topic === ALL || topic.split('|').includes(topicOf(item)));
    if (needle && section !== 'da-luu')
        listed.sort((a, b) => Number(matches(fold(displayTitle(b)))) - Number(matches(fold(displayTitle(a)))));
    const listedResources = resources.filter(
        (item) => !needle || matches(fold([item.title, item.provider, item.description, item.type, item.dialect].join(' ')))
    );
    const busy = loading || (section === 'da-luu' && savedIds === null);
    const show = (patch = {}) => {
        patchParams({ muc: section, 'tai-lieu': null, q: null, them: null, 'chu-de': null, ...patch });
        window.scrollTo({ top: 0 });
    };
    const clearButton = (
        <Button variant="outline" onClick={() => search('')}>
            Xóa từ khóa
        </Button>
    );
    return (
        <div data-component="Handbook/Library" className="v-library">
            <header>
                <h1>Cẩm nang</h1>
                <p>Khám phá tiếng Mường, văn hóa và nguồn học liệu.</p>
            </header>
            <div className="v-libtop">
                <div className="v-tabs" role="group" aria-label="Nội dung cẩm nang">
                    {SECTIONS.map((item) => (
                        <button key={item.label} type="button" aria-pressed={item.key === section} onClick={() => show({ muc: item.key })}>
                            {item.icon && <Icon name={item.icon} size={16} />}
                            {item.label}
                        </button>
                    ))}
                </div>
                <SearchField
                    label={
                        section === 'nguon'
                            ? 'Tìm tài liệu…'
                            : section
                              ? 'Tìm trong bài đã lưu…'
                              : topic !== ALL
                                ? `Tìm trong ${topic.split('|').join(', ')}…`
                                : 'Tìm bài viết, từ khóa…'
                    }
                    value={value}
                    change={search}
                />
            </div>
            {featured && (
                <section className="scene" aria-labelledby="hb-banner">
                    <div>
                        <span className="label-caps">Bài viết nổi bật</span>
                        <h2 id="hb-banner">{displayTitle(featured)}</h2>
                        <span className="readTime173">
                            <Icon name="clock" size={16} />
                            {readingMinutes(featured)} phút đọc
                        </span>
                        <Button iconRight="arrow-right" onClick={() => read(featured.id)}>
                            {places[featured.id] > 0 ? 'Đọc tiếp' : 'Đọc bài'}
                        </Button>
                    </div>
                    <img src="/assets/journey-landscape.webp" alt="" />
                </section>
            )}
            {error ? (
                <ErrorState onRetry={reload} />
            ) : busy ? (
                <Skeleton h={280} r={24} />
            ) : section === 'nguon' ? (
                <section className="hb" aria-labelledby="hb-list">
                    <header className="hb-line">
                        <h2 id="hb-list" role="status">
                            {listedResources.length} tài liệu
                        </h2>
                    </header>
                    {listedResources.length ? (
                        <ul className="hb-list">
                            {listedResources.map((item) => (
                                <ResourceItem key={item.id} resource={item} open={item.id === resourceId} />
                            ))}
                        </ul>
                    ) : (
                        <EmptyState title="Không tìm thấy tài liệu" mood="search" action={needle ? clearButton : undefined}>
                            Hãy thử loại tài liệu hoặc từ khóa khác.
                        </EmptyState>
                    )}
                </section>
            ) : home ? (
                <section className="hb" aria-labelledby="hb-list">
                    <header className="hb-line">
                        <h2 id="hb-list">Chủ đề</h2>
                    </header>
                    <div className="hb-topics">
                        {topics.map((name) => {
                            const count = articles.filter((item) => topicOf(item) === name).length;
                            return (
                                count > 0 && (
                                    <button
                                        key={name}
                                        type="button"
                                        data-component="Card/Topic"
                                        className="hb-topic"
                                        onClick={() => show({ 'chu-de': name })}
                                    >
                                        <img src={TOPIC_ART[name] ?? topicCover(name).src} alt="" />
                                        <span>
                                            <strong>{name}</strong>
                                            <small>{count} bài</small>
                                        </span>
                                        <Icon name="arrow-right" size={20} />
                                    </button>
                                )
                            );
                        })}
                    </div>
                </section>
            ) : (
                <section className="hb" aria-labelledby="hb-list">
                    <header className="hb-line">
                        <h2 id="hb-list">
                            {needle
                                ? 'Kết quả tìm kiếm'
                                : section
                                  ? 'Bài đã lưu'
                                  : topic !== ALL
                                    ? topic.split('|').join(', ')
                                    : 'Tất cả bài viết'}
                        </h2>
                        <small role="status">{listed.length} bài</small>
                    </header>
                    {listed.length ? (
                        <ul className="hb-list">
                            {listed.map((item) => (
                                <ArticleRow
                                    key={item.id}
                                    article={item}
                                    place={places[item.id]}
                                    topic={topic === ALL}
                                    onOpen={read}
                                    {...saveProps(item)}
                                />
                            ))}
                        </ul>
                    ) : needle || topic !== ALL ? (
                        <EmptyState
                            title="Không tìm thấy bài viết"
                            mood="search"
                            action={
                                needle ? (
                                    clearButton
                                ) : (
                                    <Button variant="outline" onClick={() => show()}>
                                        Đặt lại
                                    </Button>
                                )
                            }
                        >
                            Thử từ khóa hoặc chủ đề khác.
                        </EmptyState>
                    ) : (
                        <EmptyState
                            title="Bạn chưa lưu bài viết nào"
                            mood="study"
                            action={<Button onClick={() => show({ muc: null })}>Khám phá bài viết</Button>}
                        >
                            Bấm dấu trang cạnh một bài để giữ lại ở đây.
                        </EmptyState>
                    )}
                </section>
            )}
        </div>
    );
}

export default function Handbook() {
    return (
        <div className="handbook172">
            <Library />
        </div>
    );
}

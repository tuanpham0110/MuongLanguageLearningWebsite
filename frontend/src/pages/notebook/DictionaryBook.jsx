import { useState, useEffect, useRef, useCallback } from 'react';
import { useSearchParams } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import { Button, EmptyState, ErrorState, Skeleton } from '../../components/ui.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import Book from './Book.jsx';
import FilterSelect from './FilterSelect.jsx';
import { PAGE_SIZE } from './book.js';
import { content, notebook } from '../../services/api.js';

const EMPTY = { loading: true, error: null, total: 0, items: [], index: [], topics: [], spread: 0 };

export default function DictionaryBook({ dir = 'all', tabs, part, memory }) {
    const toast = useToast();
    const [params, setParams] = useSearchParams();
    const [text, setText] = useState(params.get('q') ?? '');
    const [type, setType] = useState('all');
    const [topic, setTopic] = useState(params.get('chu-de') ?? '');
    const [spread, setSpread] = useState(0);
    const [result, setResult] = useState(EMPTY);
    const [savedIds, setSavedIds] = useState(() => new Set());
    const [busyId, setBusyId] = useState(null);
    const [attempt, setAttempt] = useState(0);
    const lastQuery = useRef(params.get('q') ?? '');
    const query = params.get('q') ?? '';
    useEffect(() => {
        if (query !== lastQuery.current) {
            lastQuery.current = query;
            setText(query);
            setSpread(0);
        }
    }, [query]);
    const refilter = (set) => (value) => {
        set(value);
        setSpread(0);
    };
    useEffect(() => {
        notebook
            .list()
            .then((result) => setSavedIds(new Set(result.map((item) => item.id))))
            .catch(() => {});
    }, []);
    useEffect(() => {
        const ctrl = new AbortController();
        const timer = setTimeout(
            () => {
                setResult((old) => ({ ...old, loading: true, error: null }));
                content
                    .dictionary({ q: text.trim(), dir, type, topic, limit: PAGE_SIZE, offset: spread * PAGE_SIZE }, ctrl.signal)
                    .then((result) => {
                        if (!ctrl.signal.aborted)
                            setResult({
                                loading: false,
                                error: null,
                                total: result.total,
                                items: result.items,
                                index: result.index ?? [],
                                topics: result.topics ?? [],
                                spread,
                            });
                    })
                    .catch((error) => !ctrl.signal.aborted && setResult((old) => ({ ...old, loading: false, error, total: 0, items: [] })));
                const next = {};
                if (text.trim()) next.q = text.trim();
                lastQuery.current = next.q ?? '';
                if (dir !== 'all') next.dir = dir;
                if (topic) next['chu-de'] = topic;
                setParams(next, { replace: true });
            },
            spread !== result.spread || result === EMPTY ? 0 : 250
        );
        return () => {
            clearTimeout(timer);
            ctrl.abort();
        };
        // `result` and `setParams` change because of this request; adding them would ask again for the same page
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [text, dir, type, topic, spread, attempt]);
    const isSaved = useCallback((entry) => savedIds.has(entry.id), [savedIds]);
    async function toggleSave(entry, remove) {
        setBusyId(entry.id);
        try {
            if (remove) {
                await notebook.remove(entry.id);
            } else {
                await notebook.save({ type: entry.type, ref: entry.ref });
            }
            setSavedIds((ids) => {
                const next = new Set(ids);
                if (remove) {
                    next.delete(entry.id);
                } else {
                    next.add(entry.id);
                }
                return next;
            });
            toast(remove ? 'Đã bỏ khỏi sổ tay' : 'Đã lưu vào sổ tay');
        } catch (error) {
            toast(error.message, { tone: 'error' });
        } finally {
            setBusyId(null);
        }
    }
    const message = result.error ? (
        <ErrorState onRetry={() => setAttempt((n) => n + 1)}>{result.error.message}</ErrorState>
    ) : result.loading && !result.items.length ? (
        <Skeleton h={420} r={12} />
    ) : result.items.length === 0 ? (
        <EmptyState
            title={text.trim() ? `Sổ tay chưa có “${text.trim()}”` : 'Không có mục nào phù hợp'}
            mood="study"
            action={
                <Button to="/ho-tro" variant="outline" iconLeft="mail">
                    Đề xuất bổ sung
                </Button>
            }
        >
            MUONGLAB không tự đoán nghĩa tiếng Mường. Nếu bạn biết từ này từ người bản địa, hãy nhắn cho đội ngũ để được kiểm chứng và bổ
            sung.
        </EmptyState>
    ) : null;
    return (
        <div className="dict">
            <div className="dict__bar">
                <label className="dict__search">
                    <Icon name="search" size={20} />
                    <span className="sr-only">Tìm từ</span>
                    <input
                        type="search"
                        value={text}
                        onChange={(event) => refilter(setText)(event.target.value)}
                        placeholder={dir === 'vi' ? 'Tra từ tiếng Việt…' : 'Tra từ tiếng Mường hoặc tiếng Việt…'}
                        maxLength={100}
                    />
                </label>
                <div className="filter-row">
                    <FilterSelect
                        className="select"
                        value={topic}
                        onChange={(event) => refilter(setTopic)(event.target.value)}
                        aria-label="Chủ đề"
                    >
                        <option value="">Mọi chủ đề</option>
                        {[...new Set([...(topic ? [topic] : []), ...result.topics])].map((item) => (
                            <option key={item}>{item}</option>
                        ))}
                    </FilterSelect>
                    <FilterSelect
                        className="select"
                        value={type}
                        onChange={(event) => refilter(setType)(event.target.value)}
                        aria-label="Loại"
                    >
                        <option value="all">Tất cả loại</option>
                        <option value="word">Từ</option>
                        <option value="sentence">Mẫu câu</option>
                    </FilterSelect>
                </div>
            </div>
            <Book
                tabs={tabs}
                dir={dir}
                part={part}
                memory={memory}
                items={result.items}
                total={result.total}
                spread={result.spread}
                index={result.index}
                loading={result.loading}
                onSpread={setSpread}
                onLookup={refilter(setText)}
                isSaved={isSaved}
                onToggle={toggleSave}
                busyId={busyId}
            >
                {message}
            </Book>
            <p className="book__foot">
                <i className="be__pending" /> Cần đối chiếu: chờ người bản ngữ xác nhận, chưa dùng trong bài học và đề thi. Bấm vào từ để
                xem ví dụ và nguồn.
            </p>
        </div>
    );
}

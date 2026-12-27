import { useState, useEffect, useMemo } from 'react';
import Icon from '../../components/Icon.jsx';
import Flashcards from '../../components/learn/Flashcards.jsx';
import { Button, EmptyState, ErrorState, Skeleton } from '../../components/ui.jsx';
import { useToast } from '../../context/ToastContext.jsx';
import useAsync from '../../hooks/useAsync.js';
import Book from './Book.jsx';
import { PAGE_SIZE, byHeadword, letterMarks } from './book.js';
import { notebook } from '../../services/api.js';

const clean = (text) =>
    String(text ?? '')
        .normalize('NFC')
        .toLowerCase()
        .trim();

const foldText = (text) => clean(text).normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/đ/g, 'd');

const NONE = [];

const isSaved = (entry) => entry.saved;

export default function MyWords({ onBrowse, tabs, part, memory }) {
    const toast = useToast();
    const { data, error, loading, reload } = useAsync(
        () => notebook.list().then((result) => result.map((item) => ({ ...item, saved: true }))),
        []
    );
    const [entries, setEntries] = useState(null);
    const list = entries ?? NONE;
    const waiting = !error && (loading || !entries);
    const [text, setText] = useState('');
    const [type, setType] = useState('all');
    const [topic, setTopic] = useState('all');
    const [cards, setCards] = useState(null);
    const [busyId, setBusyId] = useState(null);
    const [page, setPage] = useState(0);
    useEffect(() => {
        if (data) setEntries(data);
    }, [data]);
    const topics = useMemo(() => [...new Set(list.map((item) => item.topic))].sort((a, b) => a.localeCompare(b, 'vi')), [list]);
    const savedCount = list.filter((item) => item.saved).length;
    const filtered = useMemo(() => {
        const needle = foldText(text);
        return list.filter(
            (item) =>
                (type === 'all' || item.type === type) &&
                (topic === 'all' || item.topic === topic) &&
                (!needle ||
                    foldText(item.text).includes(needle) ||
                    foldText(item.meaning).includes(needle) ||
                    foldText(item.topic).includes(needle))
        );
    }, [list, type, topic, text]);
    const shown = useMemo(() => filtered.filter((item) => item.saved).sort(byHeadword('all')), [filtered]);
    const index = useMemo(() => letterMarks(shown, 'all'), [shown]);
    const spread = Math.min(page, Math.max(0, Math.ceil(shown.length / PAGE_SIZE) - 1));
    useEffect(() => setPage(0), [text, type, topic]);
    async function toggleSave(entry) {
        setBusyId(entry.id);
        try {
            if (entry.saved) {
                await notebook.remove(entry.id);
                toast(`Đã bỏ “${entry.text}” khỏi sổ tay`);
            } else {
                await notebook.save({ type: entry.type, ref: entry.ref });
                toast(`Đã lưu “${entry.text}” vào sổ tay`);
            }
            setEntries((old) =>
                old.map((item) =>
                    item.id === entry.id ? { ...item, saved: !entry.saved, favorite: entry.saved ? false : item.favorite } : item
                )
            );
        } catch (error) {
            toast(error.message, { tone: 'error' });
        } finally {
            setBusyId(null);
        }
    }
    if (cards) {
        return (
            <div className="practice practice--round">
                <Button variant="text" iconLeft="arrow-left" onClick={() => setCards(null)}>
                    Về danh sách đã lưu
                </Button>
                <Flashcards cards={cards} onMark={(card, known) => notebook.markCard(card.id, known)} />
            </div>
        );
    }
    return (
        <div>
            <div className="dict__bar">
                <label className="dict__search">
                    <Icon name="search" size={20} />
                    <span className="sr-only">Tìm trong mục đã lưu</span>
                    <input
                        type="search"
                        value={text}
                        onChange={(event) => setText(event.target.value)}
                        placeholder="Tìm trong mục đã lưu"
                        maxLength={100}
                    />
                </label>
                <div className="filter-row">
                    <select className="select" value={topic} onChange={(event) => setTopic(event.target.value)} aria-label="Chủ đề">
                        <option value="all">Mọi chủ đề</option>
                        {topics.map((item) => (
                            <option key={item}>{item}</option>
                        ))}
                    </select>
                    <select className="select" value={type} onChange={(event) => setType(event.target.value)} aria-label="Loại">
                        <option value="all">Tất cả loại</option>
                        <option value="word">Từ</option>
                        <option value="sentence">Mẫu câu</option>
                    </select>
                </div>
            </div>
            {savedCount > 0 && (
                <div className="notebook__cta">
                    <span className="muted small" role="status">
                        {shown.length}/{savedCount} mục đã lưu
                    </span>
                    <Button
                        iconLeft="layers"
                        disabled={!shown.length}
                        onClick={() =>
                            setCards(
                                shown.map((item) => ({
                                    id: item.id,
                                    word: item.text,
                                    meaning: item.meaning,
                                    topic: item.topic,
                                    audioUrl: item.audioUrl,
                                }))
                            )
                        }
                    >
                        Ôn {shown.length} mục này
                    </Button>
                </div>
            )}
            <Book
                tabs={tabs}
                dir="all"
                part={part}
                memory={memory}
                loading={waiting}
                items={shown.slice(spread * PAGE_SIZE, (spread + 1) * PAGE_SIZE)}
                total={shown.length}
                spread={spread}
                index={index}
                onSpread={setPage}
                isSaved={isSaved}
                onToggle={toggleSave}
                busyId={busyId}
            >
                {error ? (
                    <ErrorState onRetry={reload}>{error.message}</ErrorState>
                ) : waiting ? (
                    <Skeleton h={420} r={12} />
                ) : shown.length ? null : savedCount ? (
                    <EmptyState title="Không tìm thấy kết quả">Hãy thử từ khoá khác hoặc bỏ bớt bộ lọc.</EmptyState>
                ) : (
                    <EmptyState
                        title="Bạn chưa lưu từ nào"
                        mood="study"
                        action={
                            <Button variant="primary" iconLeft="search" onClick={onBrowse}>
                                Tra từ để lưu
                            </Button>
                        }
                    >
                        Bấm dấu trang cạnh một từ khi tra cứu hoặc khi làm bài, rồi quay lại đây để ôn.
                    </EmptyState>
                )}
            </Book>
            <p className="book__foot">Bấm vào từ để xem ví dụ và nguồn.</p>
        </div>
    );
}

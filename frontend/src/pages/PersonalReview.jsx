import { useState } from 'react';
import { Link } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import NextSteps from '../components/NextSteps.jsx';
import { Button, EmptyState, ErrorState, Skeleton } from '../components/ui.jsx';
import useAsync from '../hooks/useAsync.js';
import { review } from '../services/api.js';
import { formatDue } from '../utils/format.js';

const PART_ICONS = { listen: 'headphones', build: 'puzzle', shadow: 'mic' };

function PersonalReview() {
    const { data, error, loading, reload } = useAsync(() => review.list(), []);
    const [tab, setTab] = useState('active');
    if (error) {
        return <ErrorState onRetry={reload}>{error.message}</ErrorState>;
    }
    if (loading) {
        return <Skeleton h={280} r={18} />;
    }
    const active = data.filter((item) => !item.mastered);
    const due = active.filter((item) => item.isDue);
    const mastered = data.filter((item) => item.mastered);
    const shown = tab === 'active' ? active : mastered;
    if (data.length) {
        return (
            <div className="rq">
                <div className="rq__hero">
                    <div>
                        <h2>{due.length ? `${due.length} câu cần ôn hôm nay` : 'Hôm nay không có câu cần ôn'}</h2>
                        <p>
                            Trả lời đúng thì lần ôn sau giãn ra 1, 3 rồi 7 ngày, đúng 4 lần liên tiếp là thuộc. Trả lời sai thì ôn lại ngay.
                        </p>
                        <div className="rq__stats">
                            <span>
                                <strong>{active.length}</strong> đang ôn
                            </span>
                            <span>
                                <strong>{mastered.length}</strong> đã thuộc
                            </span>
                        </div>
                    </div>
                    {due.length > 0 ? (
                        <Button to="/on-tap/phien" size="lg" variant="primary" iconRight="arrow-right">
                            Bắt đầu ôn
                        </Button>
                    ) : (
                        active.length > 0 && (
                            <Button to="/on-tap/phien?scope=all" size="lg" variant="outline" iconLeft="refresh">
                                Ôn thêm trước lịch
                            </Button>
                        )
                    )}
                </div>
                <div className="chips" role="tablist" aria-label="Lọc danh sách">
                    <button role="tab" aria-selected={tab === 'active'} className="chip" onClick={() => setTab('active')}>
                        Đang ôn ({active.length})
                    </button>
                    <button role="tab" aria-selected={tab === 'mastered'} className="chip" onClick={() => setTab('mastered')}>
                        Đã thuộc ({mastered.length})
                    </button>
                </div>
                {shown.length === 0 ? (
                    <p className="muted rq__none">
                        {tab === 'active' ? 'Không còn câu nào đang ôn.' : 'Chưa có câu nào được đánh dấu là đã thuộc.'}
                    </p>
                ) : (
                    <ul className="rq__list">
                        {shown.map((item) => (
                            <li key={item.itemId} className={item.isDue ? 'is-due' : ''}>
                                <span className="rq__icon">
                                    <Icon name={PART_ICONS[item.part]} size={20} />
                                </span>
                                <span className="rq__main">
                                    <strong>{item.label}</strong>
                                    <small>
                                        {item.partTitle} · Bài {item.lessonNumber} · sai {item.wrong} lần
                                        {item.right ? `, đúng ${item.right} lần khi ôn` : ''}
                                    </small>
                                </span>
                                <span className="boxes" role="img" aria-label={`Mức ghi nhớ ${item.box}/5`}>
                                    {[1, 2, 3, 4, 5].map((box) => (
                                        <i key={box} className={box <= item.box ? 'on' : ''} />
                                    ))}
                                </span>
                                <span className={`rq__due ${item.isDue ? 'is-due' : ''}`}>
                                    {formatDue(item.mastered ? null : item.due)}
                                </span>
                                {!item.mastered && (
                                    <Link to={`/on-tap/phien?items=${item.itemId}`} className="rq__go" aria-label={`Ôn câu ${item.label}`}>
                                        <Icon name="arrow-right" size={20} />
                                    </Link>
                                )}
                            </li>
                        ))}
                    </ul>
                )}
            </div>
        );
    }
    return (
        <>
            <EmptyState title="Chưa có câu làm sai" mood="cheer">
                Câu bạn làm sai sẽ tự vào đây và được nhắc lại sau 1, 3 rồi 7 ngày cho đến khi thuộc.
            </EmptyState>
            <NextSteps
                steps={[
                    { to: '/bai-hoc', icon: 'book', title: 'Học bài tiếp theo', why: 'Mỗi bài khoảng 5 phút.' },
                    { to: '/so-tay?tab=mine', icon: 'layers', title: 'Lật thẻ ghi nhớ', why: 'Ôn từ vựng hoặc các từ đã lưu.' },
                    { to: '/on-luyen?tab=quiz', icon: 'target', title: 'Trắc nghiệm từ vựng', why: 'Tự kiểm tra nghĩa của từ.' },
                ]}
            />
        </>
    );
}
export default PersonalReview;

import Icon from '../../components/Icon.jsx';
import { Button } from '../../components/ui.jsx';
import { LEVELS, PARTS, coverOf } from './parts.js';

export default function ExamCard({ exam, parts, attempt, loading, disabled, onStart }) {
    const count = exam.sections.filter((s) => parts.includes(s.key)).reduce((sum, s) => sum + s.total, 0);
    const minutes = Math.max(1, Math.round((count * exam.minutes) / exam.questions));
    const score = attempt?.score ?? (parts.length === PARTS.length && exam.attempts ? exam.best : null);
    const tried = !!attempt || score != null;
    return (
        <article data-component="Card/Exam" className="p12-card exam18">
            <div className={`p12-cover tone${(Number(exam.key) - 1) % 4}`}>
                <img src={coverOf(exam.key)} alt="" loading="lazy" />
                {count > 0 && (
                    <span className="duration18" title="Thời gian làm bài dự kiến">
                        {count} câu · {minutes} phút
                    </span>
                )}
                <span className={`status18 ${tried ? 'done18' : ''}`}>
                    {tried && <Icon name="check" size={14} />}
                    {tried ? `Đã làm${score != null ? `: ${score}%` : ''}` : 'Mới'}
                </span>
            </div>
            <div className="examBody18">
                <div className="levelLine18">
                    <small className={`level17 lev${LEVELS.indexOf(exam.level.title)}`}>{exam.level.title}</small>
                </div>
                <h3>{exam.title}</h3>
                <div className="topics18">
                    {exam.topics.slice(0, 3).map((topic) => (
                        <span key={topic}>{topic}</span>
                    ))}
                </div>
                <Button
                    variant={tried ? 'outline' : 'primary'}
                    iconRight={tried ? 'refresh' : 'arrow-right'}
                    loading={loading}
                    disabled={!count || disabled}
                    onClick={onStart}
                    aria-label={`${tried ? 'Làm lại' : 'Bắt đầu'} ${exam.title}`}
                >
                    {tried ? 'Làm lại đề' : 'Bắt đầu làm bài'}
                </Button>
            </div>
        </article>
    );
}

import Icon from '../../components/Icon.jsx';
import { Button, Ring } from '../../components/ui.jsx';
import { PART_ICONS, PART_LABELS } from './parts.js';

/** `result` is a graded attempt from the server; speaking is self-assessed and never scored. */
export default function PracticeResult({ result, again, back }) {
    const { score, correct, total, sections } = result;
    const speaking = sections.find((s) => s.self);
    return (
        <div className="p12-end">
            <h1>Kết quả luyện đề</h1>
            <p>
                {result.title} · {result.level.title}
            </p>
            <div className="panel p12-score">
                <div className="p12-ring">
                    <Ring value={score ?? (speaking.practiced * 100) / speaking.total} size={128} stroke={12}>
                        <strong className="ring__num">{score != null ? `${score}%` : `${speaking.practiced}/${speaking.total}`}</strong>
                    </Ring>
                    <small>{score != null ? `${correct}/${total} câu đúng` : 'Đã tự đánh giá'}</small>
                </div>
                <div className="p12-stats">
                    {sections.map((s) => (
                        <div key={s.key} className="p12-stat">
                            <Icon name={PART_ICONS[s.key]} size={20} />
                            {PART_LABELS[s.key]}
                            <strong>{s.self ? `${s.practiced}/${s.total} đã tự đánh giá` : `${s.correct}/${s.total} đúng`}</strong>
                        </div>
                    ))}
                    {speaking && <small>Các phần tự đánh giá không tính vào điểm.</small>}
                </div>
            </div>
            <div className="p12-actions">
                <Button variant="outline" iconLeft="arrow-left" onClick={back}>
                    Về Luyện đề
                </Button>
                <Button iconLeft="refresh" onClick={again}>
                    Làm lại
                </Button>
            </div>
        </div>
    );
}

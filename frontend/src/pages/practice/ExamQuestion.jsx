import Icon from '../../components/Icon.jsx';
import AudioPlayer, { VoiceNote } from '../../components/learn/AudioPlayer.jsx';
import { BuildExercise, fromSubmission, toSubmission } from '../../components/learn/Exercises.jsx';
import ShadowExercise from '../../components/learn/ShadowExercise.jsx';

export const isAnswered = (e) => (Array.isArray(e) ? e.length > 0 : typeof e == 'string' && e.trim() !== '');

function Choices({ options, value, onChange }) {
    return (
        <div className="choices" role="radiogroup" aria-label="Các lựa chọn">
            {options.map((option, index) => (
                <button
                    key={option}
                    type="button"
                    role="radio"
                    aria-checked={value === option}
                    className={`choice ${value === option ? 'is-picked' : ''}`}
                    onClick={() => onChange(option)}
                >
                    <span className="choice__key">{String.fromCharCode(65 + index)}</span>
                    <span className="choice__text">{option}</span>
                    {value === option && <Icon name="check" size={20} strokeWidth={2.5} className="choice__mark" />}
                </button>
            ))}
        </div>
    );
}

export default function ExamQuestion({ q, value, onChange, playerRef }) {
    if (q.kind === 'speak') {
        return <ShadowExercise item={q.item} rating={value ?? null} onRate={onChange} playerRef={playerRef} exam={true} />;
    }
    if (q.kind === 'order') {
        return (
            <BuildExercise
                item={q.item}
                response={fromSubmission(q.item, value ?? null)}
                setResponse={(r) => onChange(r == null ? null : toSubmission(q.item, r))}
                result={null}
            />
        );
    }
    return (
        <>
            {q.audioText && (
                <div className="ex__audio">
                    <AudioPlayer ref={playerRef} src={q.audioUrl || undefined} text={q.audioText} autoPlay={true} />
                    <VoiceNote src={q.audioUrl} />
                </div>
            )}
            {q.text && (
                <p className="exam-q__text" lang={q.form === 'read' || q.form === 'gap' ? 'mtq' : undefined}>
                    {q.text}
                </p>
            )}
            {q.hint && <p className="muted">{q.hint}</p>}
            {q.kind === 'choice' ? (
                <Choices options={q.options} value={value} onChange={onChange} />
            ) : (
                <>
                    <label className="field-label" htmlFor="exam-input">
                        Câu trả lời bằng tiếng Mường
                    </label>
                    <input
                        id="exam-input"
                        className="drill__input"
                        lang="mtq"
                        autoComplete="off"
                        autoCapitalize="off"
                        spellCheck={false}
                        maxLength={200}
                        value={value ?? ''}
                        onChange={(event) => onChange(event.target.value)}
                        placeholder="Gõ đủ dấu thanh"
                    />
                </>
            )}
        </>
    );
}

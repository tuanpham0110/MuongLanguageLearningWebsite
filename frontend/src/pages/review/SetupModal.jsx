import { useState } from 'react';
import Icon from '../../components/Icon.jsx';
import Modal from '../../components/Modal.jsx';
import { Button } from '../../components/ui.jsx';
import SkillArt from './SkillArt.jsx';
import { ALL_TOPICS, COUNTS, LEVELS, SCOPES, TOPICS, minutesFor, skillOf } from './board.js';

function Options({ label, items, value, onPick, className = 'review-setup__row' }) {
    return (
        <div className={className} role="group" aria-label={label}>
            {items.map(({ key, title }) => (
                <button
                    key={key}
                    type="button"
                    className={key === value ? 'is-picked' : ''}
                    aria-pressed={key === value}
                    onClick={() => onPick(key)}
                >
                    {className === 'review-setup__scopes' && <i aria-hidden="true" />}
                    {title}
                </button>
            ))}
        </div>
    );
}

function Field({ label, children }) {
    return (
        <div className="review-setup__field">
            <span className="review-setup__label">{label}</span>
            {children}
        </div>
    );
}

/** Topic, content and length of a session. `available(setup)` = how many entries fit it. */
export default function SetupModal({ setup, onChange, available, lessons, onStart, onClose }) {
    const [choosingTopic, setChoosingTopic] = useState(false);
    const change = (patch) => onChange({ ...setup, ...patch });

    if (choosingTopic) {
        return (
            <Modal open className="modal--review" title="Chọn chủ đề" onClose={() => setChoosingTopic(false)}>
                <div className="review-setup__topics">
                    {TOPICS.map((topic) => (
                        <button
                            key={topic}
                            type="button"
                            className={topic === setup.topic ? 'is-picked' : ''}
                            aria-pressed={topic === setup.topic}
                            onClick={() => {
                                change({ topic, lesson: 0 });
                                setChoosingTopic(false);
                            }}
                        >
                            {topic}
                            {topic === setup.topic && <Icon name="check" size={20} />}
                        </button>
                    ))}
                </div>
            </Modal>
        );
    }

    const skill = skillOf(setup.skill);
    const count = Math.min(setup.count, available(setup));
    return (
        <Modal
            open
            className="modal--review"
            icon={<SkillArt skill={skill.key} />}
            title={`Luyện ${skill.title.toLowerCase()}`}
            onClose={onClose}
        >
            <Field label="Chủ đề">
                <button type="button" className="review-setup__select" aria-haspopup="dialog" onClick={() => setChoosingTopic(true)}>
                    {setup.topic}
                    <Icon name="chevron-down" size={20} />
                </button>
            </Field>
            <Field label="Nội dung luyện tập">
                <Options
                    label="Nội dung luyện tập"
                    className="review-setup__scopes"
                    items={SCOPES}
                    value={setup.scope}
                    onPick={(scope) => change({ scope })}
                />
                <p className="review-setup__hint">{SCOPES.find((s) => s.key === setup.scope).hint}</p>
            </Field>
            {setup.scope === 'extend' && (
                <Field label="Trình độ">
                    <Options
                        label="Trình độ"
                        items={LEVELS.map((title, key) => ({ key, title }))}
                        value={setup.level}
                        onPick={(level) => change({ level })}
                    />
                </Field>
            )}
            {setup.scope === 'learned' && (
                <Field label="Bài học">
                    <select
                        className="review-setup__select"
                        aria-label="Bài học"
                        value={setup.lesson}
                        onChange={(e) => change({ lesson: Number(e.target.value), topic: ALL_TOPICS })}
                    >
                        <option value={0}>Tất cả bài đã học</option>
                        {lessons.map((l) => (
                            <option key={l.id} value={l.id}>
                                Bài {l.number ?? l.id} · {l.title}
                            </option>
                        ))}
                    </select>
                </Field>
            )}
            <Field label="Số lượng câu">
                <Options
                    label="Số lượng câu"
                    items={COUNTS.map((n) => ({ key: n, title: `${n} câu` }))}
                    value={setup.count}
                    onPick={(n) => change({ count: n })}
                />
            </Field>
            <Button size="lg" block iconRight="arrow-right" disabled={!count} onClick={onStart}>
                Bắt đầu luyện
            </Button>
            <p className="review-setup__hint review-setup__total" role="status">
                {count
                    ? `${count < setup.count ? `${count} câu phù hợp · ` : ''}Khoảng ${minutesFor(count)} phút`
                    : 'Chưa có câu phù hợp. Hãy đổi chủ đề hoặc nội dung.'}
            </p>
        </Modal>
    );
}

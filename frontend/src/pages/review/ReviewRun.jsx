import { useLayoutEffect, useRef, useState } from 'react';
import { openChat } from '../../components/ChatBox.jsx';
import Icon from '../../components/Icon.jsx';
import Modal from '../../components/Modal.jsx';
import AudioPlayer, { VoiceNote } from '../../components/learn/AudioPlayer.jsx';
import { Feedback } from '../../components/learn/ExerciseStage.jsx';
import { LETTERS, ListenExercise, OrderExercise } from '../../components/learn/Exercises.jsx';
import FeedbackSoundToggle from '../../components/learn/FeedbackSoundToggle.jsx';
import SaveButton from '../../components/learn/SaveButton.jsx';
import { Button, SkillBadge } from '../../components/ui.jsx';
import useFeedbackSound from '../../hooks/useFeedbackSound.js';
import ReviewFrame from './ReviewFrame.jsx';
import {
    answerStep,
    chunksOf,
    currentStep,
    hasResponse,
    isCorrect,
    isLast,
    nextStep,
    optionsFor,
    patchStep,
    previousStep,
    skillOf,
    tilesFor,
    topicOf,
} from './board.js';

function Choices({ options, response, answer, locked, revealed, onPick }) {
    const stateOf = (option) => {
        if (revealed && option === answer) return 'is-correct';
        if (option === response) return locked ? 'is-wrong' : 'is-picked';
        return locked ? 'is-dim' : '';
    };
    return (
        <div className="choices" role="radiogroup" aria-label="Các lựa chọn">
            {options.map((option, i) => {
                const state = stateOf(option);
                return (
                    <button
                        key={option}
                        type="button"
                        role="radio"
                        aria-checked={option === response}
                        className={`choice ${state}`}
                        disabled={locked}
                        onClick={() => onPick(option)}
                    >
                        <span className="choice__key">{LETTERS[i]}</span>
                        <span className="choice__text">{option}</span>
                        {locked && state !== 'is-dim' && (
                            <Icon name={state === 'is-correct' ? 'check' : 'x'} size={20} className="choice__mark" />
                        )}
                    </button>
                );
            })}
        </div>
    );
}

export default function ReviewRun({ session, entries, entry, onChange, onFinish, onExit, saveState, onSave }) {
    const [pausing, setPausing] = useState(false);
    const sound = useFeedbackSound();
    const footRef = useRef(null);
    const { stage, response, mistake } = currentStep(session);
    const skill = skillOf(session.skill);
    const learning = stage === 'learn';
    const wrong = stage === 'wrong';
    const revealed = stage === 'correct' || stage === 'explain';
    const locked = wrong || revealed;
    const speaking = skill.key === 'speak' && !learning;
    const choosing = ['vocab', 'read', 'listen'].includes(skill.key) && !learning;
    const options = choosing ? optionsFor(entries, entry) : [];
    const total = session.queue.length;

    useLayoutEffect(() => {
        if (locked) footRef.current?.scrollIntoView({ block: 'nearest' });
    }, [locked]);

    const pick = (value) => onChange(patchStep(session, { response: value }));
    const advance = (patch) => (isLast(session) ? onFinish(patch) : onChange(nextStep(session, patch)));
    const retry = () => onChange(patchStep(session, { stage: 'question', response: null }));
    function check() {
        const correct = isCorrect(entries, entry, skill.key, response);
        sound.prepare();
        sound.play(correct);
        onChange(answerStep(session, correct));
    }
    function submit() {
        if (learning) onChange(patchStep(session, { stage: 'question' }));
        else if (revealed) advance();
        else if (wrong) retry();
        else if (hasResponse(entry, skill.key, response)) check();
    }

    function onKeyDown(e) {
        if (pausing || e.ctrlKey || e.metaKey || e.altKey || e.target.closest?.('[role=dialog]') || document.getElementById('ai-chat'))
            return;
        if (e.key === 'Escape') setPausing(true);
        else if (e.key.toLowerCase() === 'r' && !learning && !e.target.closest?.('input'))
            document.querySelector('.review181 .player__btn')?.click();
        else if (choosing && !locked && options[Number(e.key) - 1]) pick(options[Number(e.key) - 1]);
        else if (e.key === 'Enter' && !speaking && !e.target.closest?.('button:not(.choice)')) {
            e.preventDefault();
            submit();
        }
    }

    let content;
    if (learning) {
        content = (
            <div className="ex">
                <p className="prompt181" lang="mtq">
                    {entry.text}
                </p>
                <p className="review-meaning">{entry.meaning}</p>
            </div>
        );
    } else if (skill.key === 'grammar') {
        const chunks = chunksOf(entry);
        content = (
            <OrderExercise
                item={{ id: entry.id, tokens: tilesFor(entry).map((i) => chunks[i]) }}
                response={response ?? []}
                setResponse={pick}
                result={locked ? { correct: stage === 'correct', answer: chunks } : null}
            />
        );
    } else if (skill.key === 'listen') {
        content = (
            <ListenExercise
                item={{ id: entry.id, options, audioText: entry.text, audioUrl: entry.audioUrl }}
                response={response}
                setResponse={pick}
                result={locked ? { correct: stage === 'correct', hideSolution: wrong, answer: entry.meaning } : null}
                autoPlay={false}
            />
        );
    } else if (speaking) {
        content = (
            <div className="ex ex--listen">
                <p className="prompt181" lang="mtq">
                    {entry.text}
                </p>
                <div className="ex__audio">
                    <AudioPlayer text={entry.text} src={entry.audioUrl || undefined} />
                    <VoiceNote src={entry.audioUrl} />
                </div>
            </div>
        );
    } else if (skill.key === 'write') {
        content = (
            <div className="ex">
                <p className="prompt181">{entry.meaning}</p>
                <input
                    className="write181"
                    lang="mtq"
                    aria-label="Câu trả lời"
                    placeholder="Nhập từ tiếng Mường"
                    autoComplete="off"
                    autoCapitalize="off"
                    spellCheck={false}
                    maxLength={200}
                    value={response ?? ''}
                    disabled={locked}
                    onChange={(e) => pick(e.target.value)}
                />
            </div>
        );
    } else {
        content = (
            <div className="ex">
                <p className="prompt181" lang="mtq">
                    {entry.text}
                </p>
                <Choices options={options} response={response} answer={entry.meaning} locked={locked} revealed={revealed} onPick={pick} />
            </div>
        );
    }

    const ask = (
        <Button
            variant="outline"
            size="sm"
            className="feedback-ask1611"
            iconLeft="sparkle"
            onClick={() =>
                openChat(
                    `Giải thích giúp mình cách dùng “${entry.text}” (${entry.meaning}) trong tiếng Mường.`,
                    { label: `Ôn tập · ${skill.title}` },
                    { send: true }
                )
            }
        >
            Hỏi Ếch Mường
        </Button>
    );
    const hint =
        skill.key === 'listen'
            ? 'Nghe lại rồi thử chọn đáp án khác.'
            : skill.key === 'write'
              ? 'Kiểm tra lại cách viết và dấu thanh.'
              : `Thử chọn lại nghĩa phù hợp với chủ đề ${topicOf(entry)}.`;

    let secondary = null;
    if (wrong) {
        secondary = (
            <Button variant="outline" iconLeft="refresh" className="question-step167" onClick={retry}>
                Thử lại
            </Button>
        );
    } else if (speaking) {
        secondary = (
            <Button variant="outline" onClick={() => advance({ again: true })}>
                Cần luyện thêm
            </Button>
        );
    } else if (session.index > 0 && revealed) {
        secondary = (
            <Button variant="outline" iconLeft="arrow-left" className="question-step167" onClick={() => onChange(previousStep(session))}>
                Câu trước
            </Button>
        );
    }
    const nextLabel = isLast(session) ? 'Xem kết quả' : 'Câu tiếp';

    return (
        <ReviewFrame
            title={`Ôn tập · ${skill.title} · ${topicOf(entry)}`}
            count={`Câu ${session.index + 1}/${total}`}
            value={(session.index / total) * 100}
            onExit={() => setPausing(true)}
            exitLabel="Tạm dừng"
            step={session.index}
            onKeyDown={onKeyDown}
        >
            <div className="stage" key={entry.id}>
                <header className="stage__head">
                    <SkillBadge skill={skill.key} size={24} className="stage__icon" />
                    <div>
                        <h2>{learning ? 'Làm quen với từ mới' : skill.task}</h2>
                        <p>{learning ? 'Đọc và ghi nhớ trước khi thực hành.' : (skill.hint ?? `“${entry.meaning}”`)}</p>
                    </div>
                    <FeedbackSoundToggle />
                </header>
                <div className="stage__card">
                    {content}
                    {(learning || speaking) && (
                        <div className="saveLine19">
                            <SaveButton state={saveState} click={onSave} />
                        </div>
                    )}
                </div>
                {locked && (
                    <Feedback
                        hideFeedbackMascot
                        result={{
                            correct: stage === 'correct',
                            answer: skill.key === 'write' || skill.key === 'grammar' ? entry.text : entry.meaning,
                            explain: entry.note || `“${entry.text}” nghĩa là “${entry.meaning}”.`,
                        }}
                        mode={mistake ? 'retry' : 'first'}
                        hint={wrong ? hint : null}
                        saveState={saveState}
                        onSave={onSave}
                        ask={
                            wrong ? (
                                <div className="ask19">
                                    <Button variant="text" size="sm" onClick={() => onChange(patchStep(session, { stage: 'explain' }))}>
                                        Xem đáp án
                                    </Button>
                                    {ask}
                                </div>
                            ) : (
                                ask
                            )
                        }
                    />
                )}
                <footer className="stage__foot" ref={footRef}>
                    <div className="stage__secondary">{secondary}</div>
                    {speaking ? (
                        <Button className="stage__primary" onClick={() => advance({ again: false })}>
                            Đã tự tin
                        </Button>
                    ) : (
                        <Button
                            className="stage__primary"
                            iconRight={locked ? 'arrow-right' : undefined}
                            disabled={!learning && !locked && !hasResponse(entry, skill.key, response)}
                            onClick={wrong ? () => advance({ stage: 'explain' }) : submit}
                        >
                            {learning ? 'Thực hành' : locked ? nextLabel : 'Kiểm tra'}
                        </Button>
                    )}
                </footer>
            </div>
            <Modal
                open={pausing}
                onClose={() => setPausing(false)}
                title="Tạm dừng phiên ôn?"
                footer={
                    <>
                        <Button variant="outline" onClick={onExit}>
                            Lưu và thoát
                        </Button>
                        <Button onClick={() => setPausing(false)}>Tiếp tục luyện</Button>
                    </>
                }
            >
                Bạn đã hoàn thành {session.index}/{total} câu. Bạn có thể tiếp tục từ trang Ôn tập.
            </Modal>
        </ReviewFrame>
    );
}

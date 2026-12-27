import { useState, useEffect, useRef } from 'react';
import Modal from '../../components/Modal.jsx';
import { Button, Progress } from '../../components/ui.jsx';
import ExamQuestion, { isAnswered } from './ExamQuestion.jsx';
import PairsQuestion from './PairsQuestion.jsx';
import { PART_LABELS, partList } from './parts.js';

export default function PracticeRun({ session, save, finish, exit }) {
    const [dialog, show] = useState('');
    const [busy, setBusy] = useState(false);
    const [error, fail] = useState('');
    const ref = useRef(null);
    const nav = useRef(null);
    const questions = session.questions;
    const answers = session.answers;
    const index = session.index;
    const q = questions[index];
    const answered = (z) =>
        isAnswered(answers[z.id]) && (z.kind !== 'pairs' || z.pairs.every((pair) => JSON.parse(answers[z.id])[pair.key]));
    const count = questions.filter(answered).length;
    const flag = session.flags.includes(q.id);
    function move(n) {
        if (n < 0 || n >= questions.length) return;
        save({ ...session, index: n });
        window.scrollTo(0, 0);
        nav.current?.focus();
    }
    const change = (v) => save({ ...session, answers: { ...answers, [q.id]: v } });
    function mark() {
        save({ ...session, flags: flag ? session.flags.filter((flag) => flag !== q.id) : [...session.flags, q.id] });
    }
    useEffect(() => {
        const press = (event) => {
            if (
                dialog ||
                busy ||
                event.defaultPrevented ||
                event.target.closest('input,textarea,select,[role=dialog]') ||
                event.ctrlKey ||
                event.altKey ||
                event.metaKey
            )
                return;
            if (event.key === 'ArrowRight') move(index + 1);
            if (event.key === 'ArrowLeft') move(index - 1);
            if (event.key.toLowerCase() === 'f') mark();
            if (q.kind === 'choice' && q.options?.[Number(event.key) - 1]) change(q.options[Number(event.key) - 1]);
        };
        window.addEventListener('keydown', press);
        return () => window.removeEventListener('keydown', press);
    });
    async function submit() {
        if (busy) return;
        setBusy(true);
        try {
            await finish();
        } catch (error) {
            fail(error.message);
            show('');
            setBusy(false);
        }
    }
    return (
        <div className="p12-run">
            <div className="p12-line">
                <h1>{session.title}</h1>
                <Button variant="outline" onClick={() => show('pause')}>
                    Tạm dừng
                </Button>
            </div>
            <div className="p12-line">
                <span>{`${session.level} · ${partList(session.sections)}`}</span>
                <b>{count + '/' + questions.length + ' câu đã trả lời'}</b>
            </div>
            <Progress value={(count / questions.length) * 100} label="Tiến độ trả lời" />
            {error && <p role="alert">{error}</p>}
            <div className="p12-work">
                <div className="p12-main">
                    <section
                        key={q.id}
                        className={
                            'stage__card exam-q' +
                            (q.kind === 'choice' &&
                            q.options?.length === 4 &&
                            q.options.every((option) => typeof option === 'string' && option.length <= 10)
                                ? ' short17'
                                : '')
                        }
                    >
                        <div className="p12-line">
                            <b>{PART_LABELS[q.section] + ' · Câu ' + (index + 1) + ' / ' + questions.length}</b>
                            <Button size="sm" variant={flag ? 'secondary' : 'outline'} iconLeft="flag" aria-pressed={flag} onClick={mark}>
                                {flag ? 'Đã đánh dấu' : 'Đánh dấu'}
                            </Button>
                        </div>
                        <h2 tabIndex={-1} ref={nav}>
                            {q.prompt}
                        </h2>
                        {q.kind === 'speak' && <p>Nghe, nói lại và tự đánh giá. Phần này không tính điểm.</p>}
                        {q.kind === 'pairs' ? (
                            <PairsQuestion q={q} value={answers[q.id]} change={change} />
                        ) : (
                            <ExamQuestion q={q} value={answers[q.id]} onChange={change} playerRef={ref} />
                        )}
                    </section>
                    <div className="p12-line question-nav167">
                        <Button
                            size="lg"
                            className="question-step167"
                            iconLeft="arrow-left"
                            variant="outline"
                            disabled={index === 0}
                            onClick={() => move(index - 1)}
                        >
                            Câu trước
                        </Button>
                        {index + 1 === questions.length ? (
                            <Button onClick={() => show('submit')}>Hoàn thành</Button>
                        ) : (
                            <Button size="lg" className="question-step167" iconRight="arrow-right" onClick={() => move(index + 1)}>
                                Câu tiếp
                            </Button>
                        )}
                    </div>
                </div>
                <aside className="panel p12-map">
                    <h3>Danh sách câu hỏi</h3>
                    <div className="p12-numbers">
                        {questions.map((question, index2) => (
                            <button
                                key={question.id}
                                type="button"
                                className={(answered(question) ? 'answered ' : '') + (session.flags.includes(question.id) ? 'marked' : '')}
                                aria-current={index2 === index ? 'step' : undefined}
                                aria-label={
                                    'Câu ' +
                                    (index2 + 1) +
                                    (answered(question) ? ', đã trả lời' : '') +
                                    (session.flags.includes(question.id) ? ', đã đánh dấu' : '')
                                }
                                onClick={() => move(index2)}
                            >
                                {index2 + 1}
                            </button>
                        ))}
                    </div>
                    <small>{questions.length - count + ' chưa trả lời · ' + session.flags.length + ' đã đánh dấu'}</small>
                    {index + 1 < questions.length && (
                        <Button variant="outline" block onClick={() => show('submit')}>
                            Hoàn thành
                        </Button>
                    )}
                </aside>
            </div>
            <Modal
                open={!!dialog}
                onClose={() => !busy && show('')}
                title={dialog === 'pause' ? 'Tạm dừng luyện đề?' : 'Hoàn thành bài luyện?'}
                footer={
                    <>
                        <Button variant="outline" disabled={busy} onClick={() => show('')}>
                            Quay lại
                        </Button>
                        <Button loading={busy} onClick={dialog === 'pause' ? exit : submit}>
                            {dialog === 'pause' ? 'Tạm dừng' : 'Xem kết quả'}
                        </Button>
                    </>
                }
            >
                {dialog === 'pause'
                    ? 'Bạn có thể tiếp tục trên trình duyệt này.'
                    : count === questions.length
                      ? 'Bạn đã trả lời tất cả các câu.'
                      : 'Còn ' + (questions.length - count) + ' câu chưa trả lời. Câu bỏ trống sẽ không được điểm.'}
            </Modal>
        </div>
    );
}

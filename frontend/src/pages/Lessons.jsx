import { useState, useEffect } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { Button, ErrorState, Ring, Skeleton } from '../components/ui.jsx';
import useAsync from '../hooks/useAsync.js';
import { learning } from '../services/api.js';

export default function Lessons() {
    const { data, error, loading, reload } = useAsync(() => learning.overview(), []);
    const asked = Number(useSearchParams()[0].get('chang'));
    const [opened, update] = useState({});
    useEffect(() => {
        if (!data || !asked) return;
        update((old) => ({ ...old, [asked]: true }));
        const element = requestAnimationFrame(() => document.getElementById('phase16-' + asked)?.scrollIntoView({ block: 'start' }));
        return () => cancelAnimationFrame(element);
    }, [asked, data]);
    if (error) {
        return <ErrorState onRetry={reload}>{error.message}</ErrorState>;
    }
    if (loading || !data) {
        return <Skeleton h={420} r={12} />;
    }
    const next = data.resume?.lessonId ?? data.current?.lesson.id;
    const focus =
        data.stages.find((stage) => stage.lessons.some((lesson) => lesson.id === next)) ??
        data.stages.find((stage) => stage.unlocked && !stage.complete) ??
        data.stages[0];
    const askedStage = data.stages.find((stage) => stage.id === asked);
    const available = data.stages
        .filter((stage) => stage.unlocked)
        .flatMap((stage) => stage.lessons)
        .filter((lesson) => lesson.published && ['current', 'done'].includes(lesson.status));
    const target =
        available.find((item) => item.id === next) ??
        data.recent?.map((attempt) => available.find((item) => item.id === attempt.lessonId)).find(Boolean) ??
        available.at(-1);
    return (
        <div className="v-journey">
            <header data-component="Learning/Hero" className="v-scenery">
                <img src="/assets/lesson-journey.webp" alt="" />
                <div className="v-title">
                    <h1>Hành trình học tiếng Mường</h1>
                    <p>{data.stages.length + ' chặng, ' + data.total + ' bài học'}</p>
                </div>
                <div className="v-total">
                    <Ring value={data.percent} size={96} stroke={10}>
                        <strong className="ring__num">{data.percent + '%'}</strong>
                    </Ring>
                    <b>Toàn bộ hành trình</b>
                    <small>{data.completed + '/' + data.total + ' bài đã hoàn thành'}</small>
                </div>
            </header>
            {target && (
                <div className="v-resume">
                    <span>
                        <Icon name="play" size={20} />
                    </span>
                    <div className="v-next">
                        <small>
                            {data.resume?.lessonId === target.id
                                ? 'Đang học'
                                : target.status === 'done'
                                  ? 'Bài đã học gần đây'
                                  : 'Bài tiếp theo'}
                        </small>
                        <strong>{`Bài ${target.number}: ${target.title}`}</strong>
                    </div>
                    <Button to={'/hoc/' + target.id} iconRight="arrow-right">
                        {target.inProgress ? 'Học tiếp' : target.status === 'done' ? 'Học lại' : 'Bắt đầu'}
                    </Button>
                </div>
            )}
            {data.stages.map((stage, index) => {
                const shown = opened[stage.id] ?? stage.id === (askedStage ?? focus).id;
                const toggle = () => update((prev) => ({ ...prev, [stage.id]: !shown }));
                return (
                    <section
                        key={stage.id}
                        id={'phase16-' + stage.id}
                        data-component="Card/Stage"
                        className={'phase16 ' + (stage.unlocked ? 'tone16-' + index : 'phase-locked')}
                    >
                        <h2>
                            <button
                                type="button"
                                data-component="Learning/StageHeader"
                                className="head16"
                                aria-controls={'units16-' + stage.id}
                                aria-expanded={shown}
                                onClick={toggle}
                            >
                                <span className="number16">{stage.code}</span>
                                <span className="name16">
                                    <strong>{stage.title}</strong>
                                    <small>{'Chặng ' + stage.id + ' · ' + stage.completed + '/' + stage.total + ' bài hoàn thành'}</small>
                                </span>
                                <span className="progress16">
                                    <span>
                                        <i style={{ width: stage.percent + '%' }} />
                                    </span>
                                    {stage.percent + '%'}
                                </span>
                                <span className="arrow16">
                                    <Icon name="chevron-down" size={19} />
                                </span>
                            </button>
                        </h2>
                        <div className="intro16">
                            {stage.unlocked ? stage.summary : 'Hoàn thành Chặng ' + stage.prevId + ' để mở khóa.'}
                        </div>
                        <ul id={'units16-' + stage.id} hidden={!shown}>
                            {stage.lessons.map((lesson) => {
                                const name = `Bài ${lesson.number}: ${lesson.title}`;
                                const done = lesson.status === 'done';
                                const locked =
                                    !stage.unlocked || !lesson.published || lesson.status === 'locked' || lesson.status === 'soon';
                                const active = !locked && lesson.inProgress;
                                const soon = !lesson.published;
                                const detail = soon
                                    ? lesson.minutes + ' phút'
                                    : locked
                                      ? lesson.lockReason
                                      : lesson.minutes + ' phút' + (lesson.best != null ? ' · Tốt nhất ' + lesson.best + '%' : '');
                                return (
                                    <li
                                        key={lesson.id}
                                        data-component="Card/Lesson"
                                        className={
                                            'unit16 ' +
                                            (locked ? 'lock16' : active ? 'ready16 active17' : done ? 'done16' : 'ready16 next17')
                                        }
                                    >
                                        <span className="state16">
                                            <Icon name={locked ? 'lock' : active ? 'play' : done ? 'check' : 'play'} size={16} />
                                        </span>
                                        <div className="title16">
                                            {locked ? <strong>{name}</strong> : <Link to={`/hoc/${lesson.id}`}>{name}</Link>}
                                            <small>{detail}</small>
                                        </div>
                                        <span className="label16">
                                            {locked ? 'Đang khóa' : active ? 'Đang học' : done ? 'Hoàn thành' : 'Chưa học'}
                                        </span>
                                        {locked ? (
                                            <span className="dash16" aria-hidden="true">
                                                <Icon name="lock" size={17} />
                                            </span>
                                        ) : (
                                            <Button
                                                variant={done ? 'outline' : 'primary'}
                                                to={'/hoc/' + lesson.id}
                                                aria-label={(active ? 'Học tiếp' : done ? 'Học lại' : 'Bắt đầu') + ' bài ' + lesson.number}
                                            >
                                                {active ? 'Học tiếp' : done ? 'Học lại' : 'Bắt đầu'}
                                            </Button>
                                        )}
                                    </li>
                                );
                            })}
                        </ul>
                    </section>
                );
            })}
        </div>
    );
}

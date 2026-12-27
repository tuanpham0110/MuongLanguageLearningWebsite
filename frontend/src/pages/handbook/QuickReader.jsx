import { useState, useRef, useLayoutEffect } from 'react';
import Icon from '../../components/Icon.jsx';
import { Button } from '../../components/ui.jsx';
import ArticleReader from './ArticleReader.jsx';
import { readingPlaces, savePlace } from './articles.js';
import { SaveArticleButton } from './parts.jsx';
import { QUICK_READS } from './quickReads.js';

export default function QuickReader(props) {
    const { article, back, backLabel, save } = props;
    const guide = QUICK_READS[article.id];
    const [step, setStep] = useState(() => {
        const place = readingPlaces()[article.id];
        return Number.isInteger(place) && place >= 0 && place < (guide?.steps.length ?? 0) ? place : 0;
    });
    const [full, setFull] = useState(false);
    const headingRef = useRef(null);
    const moved = useRef(false);
    useLayoutEffect(() => {
        if (moved.current) {
            window.scrollTo({ top: 0 });
            headingRef.current?.focus({ preventScroll: true });
        }
    }, [step, full]);
    if (!guide) {
        return <ArticleReader {...props} />;
    }
    const showFull = (open) => {
        moved.current = true;
        setFull(open);
    };
    if (full) {
        return <ArticleReader {...props} back={() => showFull(false)} backLabel="Bản ngắn" />;
    }
    const goTo = (next) => {
        moved.current = true;
        setStep(next);
        savePlace(article.id, next);
    };
    const last = step === guide.steps.length - 1;
    const [heading, ...paragraphs] = guide.steps[step];
    return (
        <section className="guide" aria-labelledby="guide-title">
            <div className="hb-read__bar">
                <button type="button" className={backLabel === 'Tiếng Mường' ? 'hb-save hb-save--named' : 'back-link'} onClick={back}>
                    <Icon name="arrow-left" size={20} /> {backLabel}
                </button>
                <SaveArticleButton article={article} named {...save} />
            </div>
            <header>
                <h1 id="guide-title">{guide.title}</h1>
                <span className="readTime173">
                    <Icon name="clock" size={16} />1 phút đọc
                </span>
            </header>
            <div className="guide__place">
                <img className="guide__bg" src="/assets/journey-landscape.webp" alt="" />
                <img className="guide__frog" src="/assets/mascot-point.webp" alt="" />
                <article className="guide__bubble">
                    <div key={step} className="guide__copy" aria-live="polite" aria-atomic="true">
                        <p className="guide__step">
                            Phần {step + 1}/{guide.steps.length}
                        </p>
                        <h2 tabIndex={-1} ref={headingRef}>
                            {heading}
                        </h2>
                        {paragraphs.map((item) => (
                            <p key={item}>{item}</p>
                        ))}
                    </div>
                    <div className="guide__actions">
                        <div className="guide__dots" role="group" aria-label="Chọn phần">
                            {guide.steps.map(([name], index) => (
                                <button
                                    key={name}
                                    type="button"
                                    aria-label={`Phần ${index + 1}: ${name}`}
                                    title={name}
                                    aria-current={index === step ? 'step' : undefined}
                                    className={index <= step ? 'is-read' : ''}
                                    onClick={() => goTo(index)}
                                />
                            ))}
                        </div>
                        {step > 0 && (
                            <Button variant="outline" iconLeft="arrow-left" onClick={() => goTo(step - 1)}>
                                Phần trước
                            </Button>
                        )}
                        {last ? (
                            <Button
                                iconRight="check"
                                onClick={() => {
                                    savePlace(article.id, 'done');
                                    back();
                                }}
                            >
                                Hoàn tất
                            </Button>
                        ) : (
                            <Button iconRight="arrow-right" onClick={() => goTo(step + 1)}>
                                Tiếp theo
                            </Button>
                        )}
                    </div>
                </article>
            </div>
            <footer>
                <button type="button" className="more-link" onClick={() => showFull(true)}>
                    <Icon name="book" size={20} /> Đọc bản đầy đủ và nguồn
                </button>
            </footer>
        </section>
    );
}

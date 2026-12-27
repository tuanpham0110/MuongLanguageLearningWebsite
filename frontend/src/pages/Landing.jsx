import { useState, useRef, useLayoutEffect } from 'react';
import ChatBox from '../components/ChatBox.jsx';
import Icon from '../components/Icon.jsx';
import WordChip from '../components/WordChip.jsx';
import AudioPlayer from '../components/learn/AudioPlayer.jsx';
import { Button } from '../components/ui.jsx';
import SkillArt from './review/SkillArt.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import useAsync from '../hooks/useAsync.js';
import { content } from '../services/api.js';

// Chip positions over the illustration, following the Figma composition.
const CHIP_LAYOUT = {
    em: { top: '8%', left: '-4%', '--delay': '0s' },
    moch: { top: '12%', right: '-2%', '--delay': '-1.2s' },
    hal: { top: '50%', left: '-8%', '--delay': '-2.4s' },
    pa: { top: '44%', right: '-6%', '--delay': '-0.6s' },
    pon: { bottom: '8%', right: '2%', '--delay': '-1.8s' },
};

const FEATURES = [
    { icon: 'book', title: 'Học bài bản', text: 'Từ cơ bản đến nâng cao' },
    { icon: 'target', title: 'Ôn tập hiệu quả', text: 'Ôn đúng câu bạn từng sai' },
    { icon: 'search', title: 'Tra cứu nhanh', text: 'Từ vựng, câu mẫu, cẩm nang' },
    { icon: 'user', title: 'Ứng dụng thực tế', text: 'Hỗ trợ giao tiếp công việc' },
];

/* Preview steps use only verified content from the course. */
const PREVIEW = [
    {
        tag: 'Phát âm',
        title: 'Nghe âm mũi /m/ và từ đầu tiên',
        word: 'ếm',
        meaning: 'tôi (đại từ nhân xưng)',
        tip: 'Khép môi và để luồng hơi đi qua mũi, tương đồng với âm /m/ trong tiếng Việt. Bấm nút loa nghe 2-3 lần rồi lặp lại.',
    },
    {
        tag: 'Số đếm',
        title: 'Đếm từ một đến bốn',
        word: 'mốch, hal, pa, pổn',
        meaning: 'một, hai, ba, bốn',
        tip: 'Ngắt nhịp đều giữa các số. Đọc chậm trước, sau đó tăng dần tốc độ.',
    },
    {
        tag: 'Câu hỏi',
        title: 'Câu hỏi đầu tiên',
        word: 'Nhà ja chiếm từ con cúi chẵng?',
        meaning: 'Nhà mày có con lợn không?',
        tip: 'Lên giọng ở cuối câu hỏi. Tách câu thành hai nhịp để dễ nói theo.',
    },
];

const METHOD = [
    {
        n: '01',
        skill: 'listen',
        title: 'Bắc âm cầu',
        text: 'Nghe âm thanh và chọn đáp án đúng. Phản hồi ngay, kèm giải thích cách phát âm.',
        demo: (
            <div className="mdemo mdemo--listen" aria-hidden="true">
                <span className="mdemo__play">
                    <Icon name="play" size={16} />
                </span>
                <span className="mdemo__wave">
                    {Array.from({ length: 18 }, (_, i) => (
                        <i key={i} style={{ '--h': 0.3 + 0.7 * Math.abs(Math.sin(i * 1.7)) }} />
                    ))}
                </span>
                <span className="mdemo__opt is-ok">A · minh</span>
                <span className="mdemo__opt">B · ấm</span>
            </div>
        ),
    },
    {
        n: '02',
        skill: 'grammar',
        title: 'Lắp khung câu',
        text: 'Chọn và sắp xếp từ thành câu hoàn chỉnh. Xem dịch nghĩa sau khi kiểm tra.',
        demo: (
            <div className="mdemo mdemo--build" aria-hidden="true">
                <span className="mdemo__line">
                    Nhà ja chiếm từ <b>con cúi</b> chẵng?
                </span>
                <span className="mdemo__chips">
                    <i className="is-used">Con cúi</i>
                    <i>Rọng</i>
                    <i>Cổ lại</i>
                </span>
            </div>
        ),
    },
    {
        n: '03',
        skill: 'speak',
        title: 'Luyện nói nhại theo',
        text: 'Nghe câu mẫu, ghi âm giọng mình, nghe lại và so sánh để chỉnh dần.',
        demo: (
            <div className="mdemo mdemo--shadow" aria-hidden="true">
                <span className="mdemo__mic">
                    <Icon name="mic" size={20} />
                </span>
                <span className="mdemo__compare">
                    <i>Mẫu</i>
                    <i>Bạn</i>
                </span>
            </div>
        ),
    },
];

function QuickStart({ user }) {
    const [i, setI] = useState(0);
    const step = PREVIEW[i];
    const last = i === PREVIEW.length - 1;
    return (
        <section className="quick" id="hoc-thu">
            <div className="container">
                <div className="quick__box">
                    <div className="quick__copy">
                        <span className="quick__pill">
                            <Icon name="clock" size={16} /> Khởi động nhanh
                        </span>
                        <h2>5 phút để bắt đầu giao tiếp bằng tiếng Mường</h2>
                        <p>Mỗi phút một việc nhỏ. Nghe, nhắc lại và hiểu nghĩa ngay - không cần tài khoản để thử.</p>
                        <ol className="quick__steps">
                            {PREVIEW.map((p, n) => (
                                <li key={p.title}>
                                    <button
                                        className={n === i ? 'is-on' : ''}
                                        onClick={() => setI(n)}
                                        aria-current={n === i ? 'step' : undefined}
                                    >
                                        <span className="quick__num">{n + 1}</span>
                                        {p.title}
                                        <small>1 phút</small>
                                    </button>
                                </li>
                            ))}
                        </ol>
                    </div>

                    <div className="quick__card">
                        <div className="quick__tags">
                            <span className="tag tag--sand">
                                Phút {i + 1}/{PREVIEW.length}
                            </span>
                            <span className="quick__tag">{step.tag}</span>
                        </div>
                        <h3>{step.title}</h3>
                        <div className="quick__word">
                            <strong lang="mtq">{step.word}</strong>
                            <span>= {step.meaning}</span>
                            <AudioPlayer text={step.word} label={`Nghe “${step.word}”`} />
                        </div>
                        <p className="quick__tip">
                            <Icon name="bulb" size={16} /> {step.tip}
                        </p>
                        <div className="quick__bar" aria-hidden="true">
                            <span style={{ width: `${((i + 1) / PREVIEW.length) * 100}%` }} />
                        </div>
                        <div className="quick__actions">
                            {last ? (
                                <Button to="/hoc-thu" iconRight="arrow-right">
                                    Học thử 5 phút
                                </Button>
                            ) : (
                                <Button onClick={() => setI(i + 1)} iconRight="arrow-right">
                                    Phút tiếp theo
                                </Button>
                            )}
                        </div>
                        <p className="quick__note">
                            <Icon name="info" size={16} /> Âm thanh dùng giọng đọc máy để tham khảo. {user ? '' : 'Đăng ký để lưu tiến độ.'}
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
}

function MethodShowcase() {
    const [pos, set] = useState(0);
    const [open, flip] = useState(false);
    function go(n) {
        flip(false);
        set((n + 3) % 3);
    }
    const start = useRef(null);
    return (
        <div
            className="mx14"
            role="region"
            aria-label="Ba bước học"
            onKeyDown={(event) => {
                if (event.key === 'ArrowLeft' || event.key === 'ArrowRight') {
                    event.preventDefault();
                    go(pos + (event.key === 'ArrowLeft' ? -1 : 1));
                }
                if (event.key === 'Escape') flip(false);
            }}
        >
            <div
                className="deck14"
                onTouchStart={(event) => (start.current = event.touches[0].clientX)}
                onTouchEnd={(event) => {
                    const delta = start.current - event.changedTouches[0].clientX;
                    if (Math.abs(delta) > 48) go(pos + Math.sign(delta));
                }}
            >
                {METHOD.map((item, index) => {
                    const side = [0, 1, -1][(index - pos + 3) % 3];
                    const back = !side && open;
                    return (
                        <button
                            key={item.n}
                            type="button"
                            className={'tile14 tone14' + index}
                            data-side={side}
                            aria-expanded={back}
                            aria-label={
                                side
                                    ? 'Xem bước ' + item.n + ' ' + item.title
                                    : back
                                      ? 'Đóng chi tiết ' + item.title
                                      : 'Xem chi tiết ' + item.title
                            }
                            onClick={() => (side ? go(index) : flip(!open))}
                        >
                            <div className="turn14">
                                <div className="face14">
                                    <span className="id14">{item.n}</span>
                                    <div className="icon14">
                                        <SkillArt skill={item.skill} className="art" />
                                    </div>
                                    <div className="label14">
                                        <strong>{item.title}</strong>
                                    </div>
                                </div>
                                <div className="face14 reverse14">
                                    {item.demo}
                                    <strong>{item.title}</strong>
                                    <p>{item.text}</p>
                                    <span className="close14">
                                        <Icon name="x" size={18} />
                                    </span>
                                </div>
                            </div>
                        </button>
                    );
                })}
            </div>
            <div className="nav14">
                <button onClick={() => go(pos - 1)} aria-label="Bước trước">
                    <Icon name="arrow-left" size={20} />
                </button>
                {METHOD.map((item, index) => (
                    <button
                        key={index}
                        aria-label={'Bước ' + (index + 1)}
                        aria-current={index === pos ? 'step' : undefined}
                        onClick={() => go(index)}
                    >
                        <i />
                    </button>
                ))}
                <button onClick={() => go(pos + 1)} aria-label="Bước sau">
                    <Icon name="arrow-right" size={20} />
                </button>
            </div>
        </div>
    );
}

function JourneySteps({ stages, ready }) {
    const ref = useRef(null);
    const pin = useRef(null);
    const [step, set] = useState(0);
    const measures = () => {
        const outer = ref.current;
        const view = pin.current;
        const start = outer.getBoundingClientRect().top + scrollY - parseFloat(getComputedStyle(view).top);
        return [start, Math.max(1, (outer.offsetHeight - view.offsetHeight) / Math.max(1, stages.length - 1))];
    };
    const go = useRef(null);
    useLayoutEffect(() => {
        const area = ref.current;
        const view = pin.current;
        const header = document.querySelector('.site-header');
        const last = stages.length - 1;
        const reduce = matchMedia('(prefers-reduced-motion: reduce)');
        if (last < 1) return;
        let frame = 0;
        let active = -1;
        let busy = 0;
        let tail = 0;
        let touch = null;
        function show(j) {
            if (j === active) return;
            active = j;
            set(j);
        }
        function update() {
            frame = 0;
            const [start, each] = measures();
            show(Math.max(0, Math.min(last, Math.round((scrollY - start) / each))));
        }
        function refresh() {
            if (!frame) frame = requestAnimationFrame(update);
        }
        function size() {
            area.style.setProperty('--head15', (header?.offsetHeight || 73) + 'px');
            refresh();
        }
        function travel(j) {
            const [start, each] = measures();
            busy = performance.now() + (reduce.matches ? 100 : 880);
            window.scrollTo({ top: start + j * each, behavior: 'instant' });
            show(j);
        }
        go.current = travel;
        function target(dir, distance) {
            const [start, each] = measures();
            const end = start + last * each;
            if (scrollY < start - 2) {
                if (dir > 0 && start - scrollY <= distance) return 0;
                return null;
            }
            if (scrollY > end + 2) {
                if (dir < 0 && scrollY - end <= distance) return last;
                return null;
            }
            const next = Math.round((scrollY - start) / each) + dir;
            if (next >= 0 && next <= last) return next;
            return null;
        }
        function wheel(event) {
            if (
                event.defaultPrevented ||
                event.ctrlKey ||
                event.metaKey ||
                Math.abs(event.deltaX) > Math.abs(event.deltaY) ||
                !event.deltaY ||
                !event.cancelable ||
                document.body.style.overflow === 'hidden'
            )
                return;
            const now = performance.now();
            const d = event.deltaY * (event.deltaMode === 1 ? 18 : event.deltaMode === 2 ? innerHeight : 1);
            const [start, each] = measures();
            if (scrollY < start - 2 || scrollY > start + each * last + 2) {
                tail = 0;
                busy = 0;
            }
            if (now < busy || now < tail) {
                event.preventDefault();
                tail = now + 125;
                return;
            }
            const j = target(Math.sign(d), Math.abs(d) + 2);
            if (j === null) return;
            event.preventDefault();
            if (Math.abs(d) < 1) return;
            travel(j);
            tail = now + 125;
        }
        function begin(e) {
            touch = e.touches.length === 1 ? { x: e.touches[0].clientX, y: e.touches[0].clientY, used: false } : null;
        }
        function move(event) {
            if (!touch || !event.cancelable || event.touches.length !== 1) return;
            if (touch.used || performance.now() < busy) {
                event.preventDefault();
                return;
            }
            const dy = touch.y - event.touches[0].clientY;
            if (Math.abs(dy) <= Math.abs(touch.x - event.touches[0].clientX)) return;
            const j = target(Math.sign(dy), 0);
            if (j === null) return;
            event.preventDefault();
            if (Math.abs(dy) > 30) {
                touch.used = true;
                travel(j);
            }
        }
        const ro = new ResizeObserver(size);
        if (header) ro.observe(header);
        ro.observe(area);
        size();
        update();
        window.addEventListener('scroll', refresh, { passive: true });
        window.addEventListener('wheel', wheel, { passive: false });
        window.addEventListener('resize', size);
        view.addEventListener('touchstart', begin, { passive: true });
        view.addEventListener('touchmove', move, { passive: false });
        return () => {
            ro.disconnect();
            cancelAnimationFrame(frame);
            window.removeEventListener('scroll', refresh);
            window.removeEventListener('resize', size);
            window.removeEventListener('wheel', wheel);
            view.removeEventListener('touchstart', begin);
            view.removeEventListener('touchmove', move);
            go.current = null;
        };
        // `measures` only reads the two refs, so the listeners need re-attaching only when the stages change
        // eslint-disable-next-line react-hooks/exhaustive-deps
    }, [stages.length]);
    const jump = (j) => go.current?.(j);
    return (
        <section id="hanh-trinh" className="route15">
            <div className="lp-head">
                <span className="eyebrow">Lộ trình</span>
                <h2>{ready ? stages.length + ' chặng học tiếng Mường' : 'Lộ trình học'}</h2>
                <p>Mỗi bài chỉ khoảng năm phút. Học xong chặng nào, dùng được ngay chặng đó.</p>
            </div>
            <div ref={ref} className="track15">
                <div ref={pin} className="pin15">
                    <div className="panels15" aria-live="polite">
                        {stages.map((stage, index) => (
                            <article
                                key={stage.id}
                                className={'chapter15 ch15' + index}
                                aria-hidden={index !== step}
                                style={{
                                    '--rise': index > step ? 1 : 0,
                                    '--away': index < step ? 1 : 0,
                                    transform: index > step ? 'translate3d(0,100%,0)' : 'translate3d(0,0,0)',
                                }}
                            >
                                <img
                                    src={
                                        ['/assets/journey-landscape.webp', '/assets/journey-start.webp', '/assets/journey-goal.webp'][index]
                                    }
                                    alt=""
                                    className="scene15"
                                />
                                <div className="container inner15">
                                    <div className="info15">
                                        <span className="number15">{'Chặng ' + stage.code}</span>
                                        <h3>{stage.title}</h3>
                                        <p>{stage.summary}</p>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                    <div className="container bar15">
                        <nav aria-label="Chọn chặng">
                            {stages.map((stage, index) => (
                                <button
                                    key={index}
                                    aria-current={index === step ? 'step' : undefined}
                                    onClick={() => jump(index)}
                                    aria-label={'Chặng ' + stage.code + ' ' + stage.title}
                                >
                                    {stage.code}
                                </button>
                            ))}
                        </nav>
                    </div>
                </div>
            </div>
            <div className="cta16">
                <Button to="/bai-hoc" variant="primary" size="lg" iconRight="arrow-right">
                    Xem lộ trình
                </Button>
            </div>
        </section>
    );
}

export default function Landing() {
    useLayoutEffect(() => {
        if (!window.IntersectionObserver || matchMedia('(prefers-reduced-motion: reduce)').matches) return;
        const nodes = document.querySelectorAll(
            '.lp .hero__copy,.lp .hero__art,.lp .features li,.lp .quick__copy,.lp .quick__card,.lp .method .lp-head,.lp .mx14,.lp .route15 .lp-head,.lp .cta16,.lp .lp-cta'
        );
        const watcher = new IntersectionObserver(
            (events) => {
                for (const e of events) {
                    if (e.isIntersecting) {
                        e.target.classList.add('in17');
                        watcher.unobserve(e.target);
                    }
                }
            },
            { rootMargin: '0px 0px -4% 0px', threshold: 0 }
        );
        nodes.forEach((node) => {
            node.classList.add('arrive17');
            watcher.observe(node);
        });
        return () => {
            watcher.disconnect();
            nodes.forEach((node) => node.classList.remove('arrive17', 'in17'));
        };
    }, []);
    const { user } = useAuth();
    const { data: summary } = useAsync(() => content.summary(), []);
    const STAGES = summary?.stages ?? [];
    const totalLessons = summary?.totalLessons ?? '…';
    const HERO_WORDS = (summary?.vocabulary ?? []).filter((v) => CHIP_LAYOUT[v.id] && v.id !== 'pon');
    return (
        <main className={user ? 'lp' : 'lp guest15'}>
            <ChatBox />
            {/* ───────── Hero ───────── */}
            <section className="hero">
                <div className="hero__glow" aria-hidden="true" />
                <div className="container hero__grid">
                    <div className="hero__copy">
                        <span className="hero__pill">
                            <span className="hero__dot" />
                            Mỗi ngày 5 phút, giao tiếp được ngay
                        </span>
                        <h1 className="hero__title">
                            Học tiếng Mường
                            <br />
                            Kết nối cộng đồng
                        </h1>
                        <p className="hero__lead">
                            Học tiếng Mường từ những cuộc trò chuyện hằng ngày. Tập nghe, ghép câu và luyện nói để tự tin giao tiếp với
                            người Mường.
                        </p>
                        <div className="hero__cta">
                            <Button to="/hoc-thu" size="lg" iconRight="arrow-right">
                                Học thử 5 phút
                            </Button>
                            <Button to={user ? '/tong-quan' : '/dang-nhap'} variant="secondary" size="lg">
                                {user ? 'Vào học' : 'Đăng nhập'}
                            </Button>
                        </div>
                        <p className="hero__hint">
                            <Icon name="tap" size={20} />
                            Chạm vào thẻ từ trong tranh để xem nghĩa.
                        </p>
                        <dl className="hero__facts">
                            <div>
                                <dt>{summary ? STAGES.length : '…'}</dt>
                                <dd>chặng học</dd>
                            </div>
                            <div>
                                <dt>{totalLessons}</dt>
                                <dd>bài ngắn</dd>
                            </div>
                            <div>
                                <dt>3</dt>
                                <dd>dạng luyện tập</dd>
                            </div>
                        </dl>
                    </div>

                    <div className="hero__art">
                        <div className="hero__stage">
                            <img
                                className="scenery14"
                                alt="Ếch MUONGLAB đọc sách giữa ruộng bậc thang và nhà sàn"
                                src="/assets/landing-hero.webp"
                            />
                            {HERO_WORDS.map((v) => (
                                <WordChip
                                    key={v.id}
                                    word={v.word}
                                    meaning={v.meaning}
                                    className="hero__chip"
                                    style={{
                                        ...CHIP_LAYOUT[v.id],
                                        ...{
                                            em: { top: '16%', left: '1%' },
                                            moch: { top: '16%', right: '1%' },
                                            hal: { top: '61%', left: '-3%' },
                                            pa: { top: '61%', right: '-3%' },
                                        }[v.id],
                                    }}
                                />
                            ))}
                        </div>
                    </div>
                </div>
                <a href="#tinh-nang" className="hero__scroll" aria-label="Cuộn xuống để xem thêm">
                    <Icon name="chevron-down" size={24} />
                </a>
            </section>

            {/* ───────── Feature strip ───────── */}
            <section className="container" id="tinh-nang">
                <ul className="features">
                    {FEATURES.map((f) => (
                        <li key={f.title}>
                            <span className="features__icon">
                                <Icon name={f.icon} size={20} />
                            </span>
                            <span>
                                <strong>{f.title}</strong>
                                <small>{f.text}</small>
                            </span>
                        </li>
                    ))}
                </ul>
            </section>

            <QuickStart user={user} />

            {/* ───────── Method ───────── */}
            <section className="method">
                <div className="container">
                    <div className="lp-head">
                        <span className="eyebrow">Phương pháp</span>
                        <h2>Mỗi bài học, ba bước từ nghe đến nói</h2>
                        <p>
                            Ba dạng bài lặp lại ở mọi bài với chủ đề và độ khó tăng dần.{' '}
                            {summary
                                ? `Đạt từ ${summary.threshold}% là mở khoá bài tiếp theo.`
                                : 'Đạt ngưỡng yêu cầu của bài để mở khoá bài tiếp theo.'}
                        </p>
                    </div>
                    <MethodShowcase />
                </div>
            </section>
            <JourneySteps stages={STAGES} ready={!!summary} />
            {/* ───────── CTA ───────── */}
            <section className="container">
                <div className="lp-cta">
                    <div>
                        <h2>Sẵn sàng nói câu tiếng Mường đầu tiên?</h2>
                        <p>Tạo tài khoản miễn phí để lưu tiến độ, ôn lại câu sai và mở khoá cả ba chặng.</p>
                        <div className="lp-cta__actions">
                            <Button to={user ? '/tong-quan' : '/dang-ky'} size="lg" iconRight="arrow-right">
                                {user ? 'Tiếp tục học' : 'Đăng ký miễn phí'}
                            </Button>
                            <Button to="/hoc-thu" variant="outline" size="lg">
                                Học thử trước
                            </Button>
                        </div>
                    </div>
                </div>
            </section>
        </main>
    );
}

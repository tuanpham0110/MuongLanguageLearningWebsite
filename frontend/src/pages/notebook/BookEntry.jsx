import { Link } from 'react-router-dom';
import Icon from '../../components/Icon.jsx';
import Modal from '../../components/Modal.jsx';
import SpeakButton from '../../components/learn/SpeakButton.jsx';
import { Alert, Button } from '../../components/ui.jsx';
import { entryTopic, headword, variantNote } from './book.js';

export function BookEntry({ entry, meaningNo = 0, sub, top, dir, saved, onToggle, onOpen, onLookup, busy }) {
    const vietnamese = dir === 'vi';
    const repeats = vietnamese && meaningNo > 1 && !top;
    const variant = variantNote(entry);
    return (
        <li className={`be ${sub ? 'is-sub' : ''} ${repeats ? 'is-again' : ''}`}>
            <div className="be__main">
                <button
                    type="button"
                    className="be__open"
                    onClick={() => onOpen(entry)}
                    aria-label={`Xem “${headword(entry, dir)}”: ${vietnamese ? entry.text : entry.meaning}`}
                >
                    {!repeats && (
                        <strong lang={vietnamese ? 'vi' : 'mtq'}>
                            {headword(entry, dir)}
                            {!vietnamese && meaningNo > 0 && <sup>{meaningNo}</sup>}
                        </strong>
                    )}{' '}
                    {!vietnamese && entry.pronunciation && <span className="be__pron">/{entry.pronunciation}/ </span>}
                    {!repeats && <i className="be__label">{entryTopic(entry).toLowerCase()}</i>}{' '}
                    {vietnamese && meaningNo > 0 && <b className="be__n">{meaningNo}.</b>}{' '}
                    <span className="be__meaning" lang={vietnamese ? 'mtq' : 'vi'}>
                        {vietnamese ? entry.text : entry.meaning}
                    </span>
                    {entry.approximate && <em>gần đúng</em>}
                    {entry.pending && (
                        <i
                            className="be__pending"
                            role="img"
                            aria-label="Chưa được người bản ngữ xác nhận"
                            title="Chưa được người bản ngữ xác nhận. Chọn từ để xem nguồn."
                        />
                    )}
                </button>
                {entry.examples?.map((example) => (
                    <p key={example.text} className="be__example">
                        <span lang="mtq">{example.text}</span> {example.meaning}
                    </p>
                ))}
                {!vietnamese && (variant || entry.same?.length > 0) && (
                    <p className="be__see">
                        {variant && (
                            <>
                                Cũng ghi <span lang="mtq">{variant}</span>.{' '}
                            </>
                        )}
                        {entry.same?.length > 0 && 'Xem thêm '}
                        {entry.same?.map((item, index) => (
                            <span key={item}>
                                {index > 0 && ', '}
                                {onLookup ? (
                                    <button type="button" className="link" lang="mtq" onClick={() => onLookup(item)}>
                                        {item}
                                    </button>
                                ) : (
                                    item
                                )}
                            </span>
                        ))}
                    </p>
                )}
            </div>
            <SpeakButton text={entry.text} src={entry.audioUrl || undefined} />
            <button
                type="button"
                className={`icon-btn be__save ${saved ? 'is-saved' : ''}`}
                onClick={() => onToggle(entry, saved)}
                disabled={busy}
                aria-pressed={saved}
                aria-label={`Lưu “${entry.text}” vào sổ tay`}
                title={saved ? 'Đã lưu, bấm để bỏ' : 'Lưu vào sổ tay'}
            >
                <Icon name={saved ? 'bookmark-filled' : 'bookmark'} size={20} />
            </button>
        </li>
    );
}

export function EntryDetail({ entry, saved, onToggle, busy, onClose }) {
    if (!entry) return null;
    const facts = [
        ['Chủ đề', entryTopic(entry)],
        ['Vùng', entry.dialect],
        ['Ghi chú', entry.note],
        ['Nguồn', entry.source],
    ].filter(([, value]) => value);
    return (
        <Modal open={true} onClose={onClose} title={entry.text}>
            <div className="wc">
                <p className="wc__meaning">
                    {entry.pronunciation && <span>/{entry.pronunciation}/</span>} {entry.meaning}
                </p>
                <div className="wc__actions">
                    <SpeakButton text={entry.text} src={entry.audioUrl || undefined} caption="Nghe" />
                    <Button
                        size="sm"
                        variant={saved ? 'secondary' : 'outline'}
                        iconLeft={saved ? 'bookmark-filled' : 'bookmark'}
                        aria-pressed={saved}
                        disabled={busy}
                        onClick={() => onToggle(entry, saved)}
                    >
                        {saved ? 'Đã lưu' : 'Lưu vào sổ tay'}
                    </Button>
                </div>
                {entry.pending && <Alert tone="warning">Cần đối chiếu: từ này lấy từ tài liệu, chưa được người bản ngữ xác nhận.</Alert>}
                {entry.examples?.length > 0 && (
                    <div>
                        <h3>Ví dụ</h3>
                        <ul className="wc__examples">
                            {entry.examples.map((example) => (
                                <li key={example.text}>
                                    <strong lang="mtq">{example.text}</strong> {example.meaning}
                                </li>
                            ))}
                        </ul>
                    </div>
                )}
                <dl className="wc__facts">
                    {facts.map(([label, value]) => (
                        <div key={label}>
                            <dt>{label}</dt>
                            <dd>{value}</dd>
                        </div>
                    ))}
                    {entry.lesson && (
                        <div>
                            <dt>Bài học</dt>
                            <dd>
                                <Link to={`/hoc/${entry.lesson.id}`} className="link">
                                    Bài {entry.lesson.number}: {entry.lesson.title}
                                </Link>
                            </dd>
                        </div>
                    )}
                </dl>
            </div>
        </Modal>
    );
}

import { ErrorState, Skeleton } from '../components/ui.jsx';
import Icon from '../components/Icon.jsx';
import Conversation from '../components/Conversation.jsx';
import { support } from '../services/api.js';
import usePolling from '../hooks/usePolling.js';
import useMeta from '../hooks/useMeta.js';
import { mergeMessages, SUPPORT_READ_EVENT } from '../utils/support.js';
import { useMessageNotifications } from '../context/MessageNotificationsContext.jsx';
import UnreadBadge from '../components/UnreadBadge.jsx';

const TOPICS = ['Tôi không nghe được âm thanh trong bài học', 'Tôi muốn góp ý về nội dung bài học', 'Tôi gặp lỗi khi đăng nhập / tài khoản', 'Tôi muốn đề xuất tính năng mới'];

/** Learner ↔ admin conversation, refreshed while visible. */
export default function Support() {
    const meta = useMeta();
    const notifications = useMessageNotifications();
    const { data: messages, error, loading, reload, setData } = usePolling((signal) => support.thread(signal), { merge: mergeMessages });

    async function send(body, clientMessageId) {
        const m = await support.send(body, clientMessageId);
        setData((list) => mergeMessages(list, [m]));
        reload();
    }
    async function markRead(messageIds, signal) {
        await support.markRead(messageIds, signal);
        if (signal.aborted) return;
        const read = new Set(messageIds);
        setData((list) => list?.map((message) => read.has(message.id) ? { ...message, read: true } : message));
        window.dispatchEvent(new Event(SUPPORT_READ_EVENT));
    }

    return (
        <div data-component="Support/Chat" className="support">
            <header className="page-head">
                <div>
                    <h1>Hỗ trợ</h1>
                    <p>Nhắn trực tiếp cho quản trị viên MUONGLAB khi bạn cần trợ giúp hoặc muốn góp ý.</p>
                </div>
            </header>

            <div className="support__grid">
                <section className="panel support__chat" aria-label="Trò chuyện với quản trị viên">
                    <header className="support__head">
                        <span className="support__avatar">
                            <img src="/assets/logo-mark.webp" alt="" />
                        </span>
                        <div>
                            <strong>Quản trị viên MUONGLAB <UnreadBadge count={notifications.support} /></strong>
                            <span>Thường trả lời trong vòng một ngày</span>
                        </div>
                    </header>
                    {error && messages && <p className="convo__error" role="status">Chưa cập nhật được tin nhắn. Đang tự kết nối lại…</p>}
                    {error && !messages ? (
                        <ErrorState onRetry={reload}>{error.message}</ErrorState>
                    ) : loading && !messages ? (
                        <div className="support__loading">
                            <Skeleton h={48} r={14} w="60%" />
                            <Skeleton h={48} r={14} w="45%" style={{ marginLeft: 'auto' }} />
                        </div>
                    ) : (
                        <Conversation
                            messages={messages ?? []}
                            mine={(m) => !m.fromAdmin}
                            onSend={send}
                            onRead={markRead}
                            otherLabel="Quản trị viên"
                            placeholder="Nhập nội dung cần hỗ trợ…"
                            suggestions={TOPICS}
                            empty={
                                <>
                                    <img src="/assets/mascot-point.webp" alt="" />
                                    <p>Bạn chưa có tin nhắn nào. Hãy mô tả điều bạn cần - càng cụ thể càng dễ hỗ trợ.</p>
                                </>
                            }
                        />
                    )}
                </section>

                <aside className="support__side">
                    {meta?.supportEmail && (
                        <section className="panel support__card">
                            <h2>
                                <Icon name="mail" size={20} /> Liên hệ qua email
                            </h2>
                            <p>Bạn có thể gửi tệp đính kèm hoặc báo lỗi đăng nhập qua email.</p>
                            <a className="support__mail" href={`mailto:${meta.supportEmail}?subject=${encodeURIComponent('[MUONGLAB] Cần hỗ trợ')}`}>
                                {meta.supportEmail}
                            </a>
                        </section>
                    )}
                    <section className="panel support__card hint162">
                        <h2>
                            <Icon name="bulb" size={20} /> Để được hỗ trợ nhanh
                        </h2>
                        <ul>
                            <li>Nói rõ bạn đang ở bài học hoặc trang nào.</li>
                            <li>Mô tả điều bạn mong đợi và điều thực tế xảy ra.</li>
                            <li>Câu hỏi về từ vựng, cách học: thử hỏi trợ lý AI “Ếch Mường” trước.</li>
                        </ul>
                    </section>
                </aside>
            </div>
        </div>
    );
}

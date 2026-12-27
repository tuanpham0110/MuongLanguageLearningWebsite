export default function UnreadBadge({ count, label = 'tin nhắn chưa đọc' }) {
    if (!(count > 0)) return null;
    return (
        <span className="message-badge" aria-label={`${count} ${label}`}>
            {count > 99 ? '99+' : count}
        </span>
    );
}

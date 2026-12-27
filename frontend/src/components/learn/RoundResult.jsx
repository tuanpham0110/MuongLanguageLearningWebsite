import NextSteps from '../NextSteps.jsx';
import { Button, Mascot } from '../ui.jsx';

export default function RoundResult({
    correct,
    total,
    verb = 'Bạn làm đúng',
    unit = 'câu',
    onAgain,
    againLabel = 'Luyện lượt mới',
    children,
    steps = [],
}) {
    const good = total > 0 && correct / total >= 0.8;
    return (
        <div className="round-result" role="status">
            <Mascot mood={good ? 'cheer' : 'guide'} size={140} />
            <h2>{correct === total ? 'Đúng hết, giỏi lắm!' : good ? 'Làm tốt lắm!' : 'Xong lượt luyện'}</h2>
            <p>
                {verb} <strong>{correct}</strong>/{total} {unit}.
            </p>
            {children}
            <Button iconLeft="refresh" onClick={onAgain}>
                {againLabel}
            </Button>
            <NextSteps steps={steps} heading="h3" />
        </div>
    );
}

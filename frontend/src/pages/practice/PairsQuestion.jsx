export default function PairsQuestion({ q: question, value, change }) {
    const current = value ? JSON.parse(value) : {};
    return (
        <div className="pairs13">
            {question.pairs.map((pair) => (
                <label key={pair.key}>
                    <strong>{pair.text}</strong>
                    <select
                        className="select"
                        value={current[pair.key] || ''}
                        onChange={(event) => {
                            const next = { ...current, [pair.key]: event.target.value };
                            change(Object.values(next).some(Boolean) ? JSON.stringify(next) : '');
                        }}
                    >
                        <option value="">Chọn nghĩa</option>
                        {Array.from(new Set(question.options)).map((item) => (
                            <option key={item} value={item}>
                                {item}
                            </option>
                        ))}
                    </select>
                </label>
            ))}
        </div>
    );
}

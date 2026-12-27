import { Link } from 'react-router-dom';
import Icon from './Icon.jsx';

export default function NextSteps({ steps, title = 'Nên làm tiếp', heading: _Component = 'h2' }) {
    const s = steps.filter(Boolean).slice(0, 3);
    if (s.length) {
        return (
            <section className="next-steps">
                <_Component>{title}</_Component>
                <ul>
                    {s.map((item) => (
                        <li key={item.to + item.title}>
                            <Link to={item.to} className="card-nav">
                                <Icon name={item.icon} size={24} />
                                <span>
                                    <strong>{item.title}</strong>
                                    <small>{item.why}</small>
                                </span>
                                <Icon name="arrow-right" size={20} />
                            </Link>
                        </li>
                    ))}
                </ul>
            </section>
        );
    }
    return null;
}

import Icon from './Icon.jsx';

export default function SearchField({ label, value, change }) {
    return (
        <label className="dict__search">
            <Icon name="search" size={20} />
            <span className="sr-only">{label}</span>
            <input type="search" placeholder={label} value={value} maxLength={100} onChange={(event) => change(event.target.value)} />
        </label>
    );
}

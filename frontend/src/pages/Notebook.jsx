import { useRef } from 'react';
import { useSearchParams } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import DictionaryBook from './notebook/DictionaryBook.jsx';
import MyWords from './notebook/MyWords.jsx';

const TABS = [
    { key: 'mtq', label: 'Mường - Việt', params: {} },
    { key: 'vi', label: 'Việt - Mường', params: { dir: 'vi' } },
    { key: 'mine', label: 'Đã lưu', icon: 'bookmark-filled', params: { tab: 'mine' } },
];

function Notebook() {
    const [params, setParams] = useSearchParams();
    const tab = params.get('tab') === 'mine' ? 'mine' : params.get('dir') === 'vi' ? 'vi' : 'mtq';
    const memory = useRef(null);
    const openTab = (target) =>
        setParams(target.key !== 'mine' && params.get('q') ? { ...target.params, q: params.get('q') } : target.params, { replace: true });
    const tabs = (
        <div className="book__tabs" role="tablist" aria-label="Các phần của sổ tay">
            {TABS.map((item) => (
                <button
                    key={item.key}
                    type="button"
                    role="tab"
                    aria-selected={tab === item.key}
                    className={`book__tab book__tab--${item.key}`}
                    onClick={() => openTab(item)}
                >
                    {item.icon && <Icon name={item.icon} size={16} />} {item.label}
                </button>
            ))}
        </div>
    );
    return (
        <div className="nb original-book">
            <header className="page-head">
                <div>
                    <h1>Sổ tay</h1>
                    <p>Tra từ, nghe đọc và lưu lại từ cần nhớ.</p>
                </div>
            </header>
            {tab === 'mine' ? (
                <MyWords tabs={tabs} part={2} memory={memory} onBrowse={() => openTab(TABS[0])} />
            ) : (
                <DictionaryBook key={tab} dir={tab === 'vi' ? 'vi' : 'all'} tabs={tabs} part={tab === 'vi' ? 1 : 0} memory={memory} />
            )}
        </div>
    );
}
export default Notebook;

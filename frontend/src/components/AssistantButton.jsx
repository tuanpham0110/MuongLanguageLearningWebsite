import { useState, useEffect } from 'react';
import ChatBox from './ChatBox.jsx';

export default function AssistantButton({ mobile }) {
    const [small, setSmall] = useState(() => matchMedia('(max-width:900px)').matches);
    useEffect(() => {
        const mq = matchMedia('(max-width:900px)');
        const change = () => setSmall(mq.matches);
        change();
        mq.addEventListener('change', change);
        return () => mq.removeEventListener('change', change);
    }, []);
    if (mobile === small) {
        return <ChatBox />;
    }
    return null;
}

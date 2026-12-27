import { Link, useSearchParams } from 'react-router-dom';
import Icon from '../components/Icon.jsx';
import { ErrorState, Skeleton } from '../components/ui.jsx';
import { useAuth } from '../context/AuthContext.jsx';
import useAsync from '../hooks/useAsync.js';
import { learning, notebook } from '../services/api.js';
import PersonalReview from './PersonalReview.jsx';
import ReviewBoard from './review/ReviewBoard.jsx';

function Board() {
    const { user } = useAuth();
    const [params, setParams] = useSearchParams();
    const { data, error, loading, reload } = useAsync(
        () => Promise.all([learning.overview(), learning.practiceWords(), notebook.catalog()]),
        [user.id]
    );
    if (error) return <ErrorState onRetry={reload}>{error.message}</ErrorState>;
    if (loading) return <Skeleton h={500} r={12} />;
    const [overview, words, catalog] = data;
    return (
        <ReviewBoard
            user={user}
            overview={overview}
            words={words}
            catalog={catalog}
            view={params.get('tab') === 'history' ? 'history' : 'home'}
            onView={(tab) => setParams({ tab })}
        />
    );
}

/** /on-tap – quick review by skill; ?tab=personal lists the learner's own mistakes and their schedule. */
export default function Review() {
    const [params] = useSearchParams();
    if (params.get('tab') !== 'personal') return <Board />;
    return (
        <div>
            <Link className="rv-back" to="/on-tap">
                <Icon name="arrow-left" size={18} /> Ôn tập
            </Link>
            <header className="page-head">
                <h1>Ôn tập cá nhân</h1>
            </header>
            <PersonalReview />
        </div>
    );
}

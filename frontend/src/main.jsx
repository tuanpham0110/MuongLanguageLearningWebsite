import React from 'react';
import ReactDOM from 'react-dom/client';
import { BrowserRouter } from 'react-router-dom';
import App from './App.jsx';
import { AuthProvider } from './context/AuthContext.jsx';
import { ToastProvider } from './context/ToastContext.jsx';
import { MessageNotificationsProvider } from './context/MessageNotificationsContext.jsx';
import { installPressFeedback } from './utils/pressFeedback.js';

// The order matters: later files refine the earlier ones.
import './styles/tokens.css';
import './styles/reviews.css';
import './styles/book.css';
import './styles/exams.css';
import './styles/articles.css';
import './styles/base.css';
import './styles/components.css';
import './styles/layout.css';
import './styles/landing.css';
import './styles/pages.css';
import './styles/landing-v2.css';
import './styles/app.css';
import './styles/learn.css';
import './styles/auth.css';
import './styles/features.css';
import './styles/community.css';
import './styles/messages.css';
import './styles/activity.css';
import './styles/buttons.css';
import './styles/theme.css';
import './styles/controls.css';
import './styles/handbook.css';
import './styles/reading.css';
import './styles/article-actions.css';
import './styles/dashboard.css';
import './styles/exam-catalog.css';
import './styles/exam-filters.css';
import './styles/mobile-navigation.css';
import './styles/review-shell.css';
import './styles/select-controls.css';
import './styles/hero.css';
import './styles/landing-sections.css';
import './styles/landing-actions.css';
import './styles/landing-journey.css';
import './styles/review-and-exams.css';
import './styles/review-feedback.css';
import './styles/results.css';
import './styles/landing-motion.css';
import './styles/notebook.css';
import './styles/typography.css';
import './styles/review-board.css';

installPressFeedback();

ReactDOM.createRoot(document.getElementById('root')).render(
    <React.StrictMode>
        <BrowserRouter future={{ v7_startTransition: true, v7_relativeSplatPath: true }}>
            <ToastProvider>
                <AuthProvider>
                    <MessageNotificationsProvider>
                        <App />
                    </MessageNotificationsProvider>
                </AuthProvider>
            </ToastProvider>
        </BrowserRouter>
    </React.StrictMode>
);

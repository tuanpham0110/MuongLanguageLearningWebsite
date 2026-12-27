import { useEffect } from 'react';
import { Navigate, Route, Routes, useLocation, useParams } from 'react-router-dom';
import PublicLayout from './layouts/PublicLayout.jsx';
import AppLayout from './layouts/AppLayout.jsx';
import AuthLayout from './layouts/AuthLayout.jsx';
import { RequireAuth, useAuth } from './context/AuthContext.jsx';

import Landing from './pages/Landing.jsx';
import Login from './pages/auth/Login.jsx';
import Register from './pages/auth/Register.jsx';
import ForgotPassword from './pages/auth/ForgotPassword.jsx';
import VerifyOtp from './pages/auth/VerifyOtp.jsx';
import ResetPassword from './pages/auth/ResetPassword.jsx';
import Dashboard from './pages/Dashboard.jsx';
import Lessons from './pages/Lessons.jsx';
import Review from './pages/Review.jsx';
import Practice from './pages/Practice.jsx';
import LessonPlayer from './pages/LessonPlayer.jsx';
import ReviewSession from './pages/ReviewSession.jsx';
import Notebook from './pages/Notebook.jsx';
import Handbook from './pages/Handbook.jsx';
import Account from './pages/Account.jsx';
import History from './pages/History.jsx';
import Support from './pages/Support.jsx';
import Community from './pages/Community.jsx';
import Admin from './pages/Admin.jsx';
import { Privacy, Terms } from './pages/Legal.jsx';
import NotFound from './pages/NotFound.jsx';

function ScrollToTop() {
    const { pathname } = useLocation();
    useEffect(() => {
        window.scrollTo(0, 0);
    }, [pathname]);
    return null;
}

/** UI guard only – every admin endpoint is checked on the server as well. */
function AdminOnly({ children }) {
    const { user } = useAuth();
    return user?.role === 'admin' ? children : <Navigate to="/tong-quan" replace />;
}

function GuestOnly({ children }) {
    const { user } = useAuth();
    const location = useLocation();
    return user ? <Navigate to={location.state?.from || '/tong-quan'} replace /> : children;
}

/* Addresses of earlier versions, still in bookmarks and messages. */
function Moved({ to }) {
    const { search } = useLocation();
    return <Navigate to={to + search} replace />;
}
function StageMoved() {
    const { id } = useParams();
    return <Navigate to={`/bai-hoc?chang=${id}`} replace />;
}
function LessonMoved() {
    const { lessonId } = useParams();
    return <Navigate to={`/hoc/${lessonId}`} replace />;
}

export default function App() {
    return (
        <>
            <ScrollToTop />
            <Routes>
                <Route element={<PublicLayout />}>
                    <Route index element={<Landing />} />
                    <Route path="dieu-khoan" element={<Terms />} />
                    <Route path="bao-mat" element={<Privacy />} />
                </Route>

                {/* Focus layouts – no site chrome while learning */}
                <Route path="hoc-thu" element={<LessonPlayer trial />} />
                <Route
                    path="hoc/:lessonId"
                    element={
                        <RequireAuth>
                            <LessonPlayer />
                        </RequireAuth>
                    }
                />
                <Route
                    path="quan-tri/xem-truoc/:lessonId"
                    element={
                        <RequireAuth>
                            <AdminOnly>
                                <LessonPlayer preview />
                            </AdminOnly>
                        </RequireAuth>
                    }
                />
                <Route
                    path="on-tap/phien"
                    element={
                        <RequireAuth>
                            <ReviewSession />
                        </RequireAuth>
                    }
                />

                <Route path="on-luyen/phien" element={<Moved to="/on-tap/phien" />} />

                <Route
                    element={
                        <GuestOnly>
                            <AuthLayout />
                        </GuestOnly>
                    }
                >
                    <Route path="dang-nhap" element={<Login />} />
                    <Route path="dang-ky" element={<Register />} />
                    <Route path="quen-mat-khau" element={<ForgotPassword />} />
                    <Route path="xac-thuc" element={<VerifyOtp />} />
                    <Route path="dat-lai-mat-khau" element={<ResetPassword />} />
                </Route>

                <Route
                    element={
                        <RequireAuth>
                            <AppLayout />
                        </RequireAuth>
                    }
                >
                    <Route path="tong-quan" element={<Dashboard />} />
                    <Route path="bai-hoc" element={<Lessons />} />
                    <Route path="bai-hoc/chang/:id" element={<StageMoved />} />
                    <Route path="bai-hoc/:lessonId" element={<LessonMoved />} />
                    <Route path="on-tap" element={<Review />} />
                    <Route path="on-luyen" element={<Practice />} />
                    <Route path="tu-dien" element={<Moved to="/so-tay" />} />
                    <Route path="so-tay" element={<Notebook />} />
                    <Route path="cam-nang" element={<Handbook />} />
                    <Route path="tai-khoan" element={<Account />} />
                    <Route path="lich-su" element={<History />} />
                    <Route path="ho-tro" element={<Support />} />
                    <Route path="phong-chat" element={<Community />} />
                    <Route path="quan-tri" element={<Admin />} />
                </Route>

                <Route path="*" element={<NotFound />} />
            </Routes>
        </>
    );
}

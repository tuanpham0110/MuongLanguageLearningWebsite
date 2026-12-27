import { Outlet } from 'react-router-dom';
import { Logo } from '../components/ui.jsx';

export default function AuthLayout() {
    return (
        <main className="auth12">
            <div data-component="Auth/Panel" className="auth12-wrap">
                <Logo />
                <img src="/assets/auth-scene.webp" alt="Ếch Mường đọc sách giữa ruộng bậc thang" />
                <section className="auth12-form">
                    <div>
                        <Outlet />
                    </div>
                </section>
            </div>
        </main>
    );
}

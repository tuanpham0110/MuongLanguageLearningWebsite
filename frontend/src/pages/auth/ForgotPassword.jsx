import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button, TextField } from '../../components/ui.jsx';
import Icon from '../../components/Icon.jsx';
import { auth } from '../../services/api.js';
import useMeta from '../../hooks/useMeta.js';
import { FormAlert, isEmail } from './shared.jsx';

export default function ForgotPassword() {
    const navigate = useNavigate();
    const [email, setEmail] = useState('');
    const [error, setError] = useState('');
    const [loading, setLoading] = useState(false);
    // production servers without SMTP cannot deliver the code
    const meta = useMeta();
    const unavailable = meta?.passwordReset === false;
    const contactEmail = meta?.supportEmail;

    async function onSubmit(e) {
        e.preventDefault();
        if (unavailable) return;
        const msg = !email ? 'Vui lòng nhập email.' : !isEmail(email) ? 'Email chưa đúng định dạng.' : '';
        setError(msg);
        if (msg) return;
        setLoading(true);
        try {
            await auth.requestReset({ email });
            navigate('/xac-thuc');
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    }

    return (
        <>
            <Link to="/dang-nhap" className="auth-back">
                <Icon name="arrow-left" size={16} />
                Quay lại đăng nhập
            </Link>
            <div className="auth-head">
                <h1>Quên mật khẩu</h1>
                <p>Nhập email của bạn để nhận mã xác thực.</p>
            </div>
            <form className="auth-form" onSubmit={onSubmit} noValidate>
                {unavailable && (
                    <FormAlert>
                        Máy chủ chưa bật gửi email nên chưa thể đặt lại mật khẩu lúc này.{' '}
                        {contactEmail ? <>Vui lòng liên hệ quản trị viên qua {contactEmail} để được hỗ trợ.</> : 'Vui lòng thử lại sau.'}
                    </FormAlert>
                )}
                <TextField
                    label="Email"
                    icon="mail"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => {
                        setEmail(e.target.value);
                        setError('');
                    }}
                    error={error}
                    disabled={unavailable}
                    autoFocus
                />
                <Button type="submit" size="lg" block loading={loading} disabled={unavailable}>
                    Gửi mã
                </Button>
            </form>
        </>
    );
}

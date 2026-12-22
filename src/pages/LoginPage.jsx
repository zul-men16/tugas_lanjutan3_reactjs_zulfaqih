import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import {
  AlertCircle,
  CheckCircle2,
  Eye,
  EyeOff,
  KeyRound,
  Loader2,
  Lock,
  Mail,
  ShieldCheck,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import { parseAuthError } from '../services/AuthService';
import './Register.css';

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;

export default function LoginPage() {
  const location = useLocation();
  const navigate = useNavigate();
  const { login, isAuthenticated, user } = useAuth();
  const { showToast } = useToast();

  const registeredEmail = location.state?.registeredEmail || '';
  const registeredMessage = location.state?.registeredMessage || '';

  const [formData, setFormData] = useState({
    email: registeredEmail,
    password: '',
  });
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [apiError, setApiError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (apiError) setApiError('');
  };

  const validate = () => {
    const nextErrors = {};
    const trimmedEmail = formData.email.trim();
    if (!trimmedEmail) {
      nextErrors.email = 'Alamat email wajib diisi.';
    } else if (!EMAIL_REGEX.test(trimmedEmail)) {
      nextErrors.email = 'Format email tidak valid.';
    }

    if (!formData.password) {
      nextErrors.password = 'Password wajib diisi.';
    }

    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting || !validate()) return;

    setIsSubmitting(true);
    setApiError('');
    try {
      const loggedUser = await login({
        email: formData.email.trim().toLowerCase(),
        password: formData.password,
      });

      showToast(`Selamat datang, ${loggedUser.name}!`, 'success');
      if (loggedUser.role === 'admin') {
        navigate('/admin', { replace: true });
      } else {
        navigate('/', { replace: true });
      }
    } catch (err) {
      const parsed = parseAuthError(err, 'Login gagal. Periksa email dan password Anda.');
      setApiError(parsed.message);
      if (Object.keys(parsed.fieldErrors).length > 0) {
        setErrors((prev) => ({ ...prev, ...parsed.fieldErrors }));
      }
      showToast(parsed.message, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section className="auth-page-section" aria-labelledby="login-page-title">
      <div className="auth-page-container auth-login-container">
        <div className="auth-login-card">
          <div className="auth-form-header">
            <span className="auth-form-eyebrow">Autentikasi Akun</span>
            <h1 id="login-page-title" className="auth-form-title">
              Masuk ke SIS 2.0
            </h1>
            <p className="auth-form-subtitle">
              Gunakan email dan password akun yang telah terdaftar untuk masuk ke sistem.
            </p>
          </div>

          {registeredMessage && !apiError && (
            <div className="register-alert register-alert-success" role="status">
              <CheckCircle2 size={18} className="register-alert-icon" />
              <span>{registeredMessage}</span>
            </div>
          )}

          {isAuthenticated && user && (
            <div className="register-alert register-alert-info" role="status">
              <ShieldCheck size={18} className="register-alert-icon" />
              <span>
                Anda saat ini sudah masuk sebagai <strong>{user.name}</strong> ({user.role}).
              </span>
            </div>
          )}

          {apiError && (
            <div className="register-alert register-alert-error" role="alert">
              <AlertCircle size={18} className="register-alert-icon" />
              <span>{apiError}</span>
            </div>
          )}

          <form onSubmit={handleSubmit} noValidate className="register-form">
            <div className={`register-field ${errors.email ? 'has-error' : ''}`}>
              <label htmlFor="login-email" className="register-label">
                Email <span className="register-required">*</span>
              </label>
              <div className="register-input-wrap">
                <span className="register-input-icon" aria-hidden="true">
                  <Mail size={18} />
                </span>
                <input
                  id="login-email"
                  name="email"
                  type="email"
                  className="register-input"
                  placeholder="nama@email.com"
                  value={formData.email}
                  onChange={handleChange}
                  autoComplete="email"
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.email)}
                />
              </div>
              {errors.email && <span className="register-error-text">{errors.email}</span>}
            </div>

            <div className={`register-field ${errors.password ? 'has-error' : ''}`}>
              <label htmlFor="login-password" className="register-label">
                Password <span className="register-required">*</span>
              </label>
              <div className="register-input-wrap">
                <span className="register-input-icon" aria-hidden="true">
                  <Lock size={18} />
                </span>
                <input
                  id="login-password"
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  className="register-input has-trailing-action"
                  placeholder="Masukkan password Anda"
                  value={formData.password}
                  onChange={handleChange}
                  autoComplete="current-password"
                  disabled={isSubmitting}
                  aria-invalid={Boolean(errors.password)}
                />
                <button
                  type="button"
                  className="register-password-toggle"
                  onClick={() => setShowPassword((prev) => !prev)}
                  aria-label={showPassword ? 'Sembunyikan password' : 'Tampilkan password'}
                  aria-pressed={showPassword}
                  disabled={isSubmitting}
                >
                  {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
                </button>
              </div>
              {errors.password && <span className="register-error-text">{errors.password}</span>}
            </div>

            <button
              type="submit"
              className="register-submit-btn"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={19} className="spin" />
                  <span>Memproses Login...</span>
                </>
              ) : (
                <>
                  <KeyRound size={19} />
                  <span>Masuk</span>
                </>
              )}
            </button>

            <p className="register-switch-text">
              Belum memiliki akun?{' '}
              <Link to="/register" className="register-switch-link">
                Daftar Sekarang
              </Link>
            </p>
          </form>
        </div>
      </div>
    </section>
  );
}

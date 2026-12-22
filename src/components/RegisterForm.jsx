import { useEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import {
  AlertCircle,
  AtSign,
  CheckCircle2,
  Eye,
  EyeOff,
  Loader2,
  Lock,
  Mail,
  User,
  UserPlus,
} from 'lucide-react';
import { parseAuthError, registerUser } from '../services/AuthService';
import { useToast } from '../context/ToastContext';

const INITIAL_FORM = {
  fullName: '',
  email: '',
  username: '',
  password: '',
};

const EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const USERNAME_REGEX = /^[a-zA-Z0-9._]+$/;

/**
 * Validasi tunggal untuk setiap field form registrasi.
 */
function validateField(fieldName, value) {
  const raw = value ?? '';
  const trimmed = raw.trim();

  switch (fieldName) {
    case 'fullName':
      if (!trimmed) return 'Nama lengkap wajib diisi.';
      if (trimmed.length < 3) return 'Nama lengkap minimal 3 karakter.';
      if (trimmed.length > 255) return 'Nama lengkap maksimal 255 karakter.';
      return '';

    case 'email':
      if (!trimmed) return 'Alamat email wajib diisi.';
      if (!EMAIL_REGEX.test(trimmed)) {
        return 'Format email tidak valid (contoh: nama@domain.com).';
      }
      if (trimmed.length > 255) return 'Alamat email maksimal 255 karakter.';
      return '';

    case 'username':
      if (!trimmed) return 'Username wajib diisi.';
      if (trimmed.length < 3) return 'Username minimal 3 karakter.';
      if (trimmed.length > 30) return 'Username maksimal 30 karakter.';
      if (!USERNAME_REGEX.test(trimmed)) {
        return 'Username hanya boleh berisi huruf, angka, titik (.), atau garis bawah (_) tanpa spasi.';
      }
      return '';

    case 'password':
      if (!raw) return 'Password wajib diisi.';
      if (raw.length < 8) return 'Password minimal harus terdiri dari 8 karakter.';
      return '';

    default:
      return '';
  }
}

function getPasswordStrength(password) {
  if (!password) return { level: 0, label: 'Minimal 8 karakter', tone: 'idle' };
  let score = 0;
  if (password.length >= 8) score += 1;
  if (/[A-Z]/.test(password) && /[a-z]/.test(password)) score += 1;
  if (/\d/.test(password)) score += 1;
  if (/[^A-Za-z0-9]/.test(password) || password.length >= 12) score += 1;

  if (password.length < 8) {
    return { level: 1, label: `${password.length}/8 karakter (terlalu pendek)`, tone: 'weak' };
  }
  if (score <= 2) {
    return { level: 2, label: 'Cukup kuat (8+ karakter terpenuhi)', tone: 'fair' };
  }
  if (score === 3) {
    return { level: 3, label: 'Kuat', tone: 'good' };
  }
  return { level: 4, label: 'Sangat kuat', tone: 'strong' };
}

export default function RegisterForm({ onSuccess }) {
  const { showToast } = useToast();
  const redirectTimerRef = useRef(null);

  const [formData, setFormData] = useState(INITIAL_FORM);
  const [errors, setErrors] = useState({});
  const [showPassword, setShowPassword] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [statusFeedback, setStatusFeedback] = useState(null);

  useEffect(() => {
    return () => {
      if (redirectTimerRef.current) {
        clearTimeout(redirectTimerRef.current);
      }
    };
  }, []);

  const validateAll = (values) => {
    const nextErrors = {};
    Object.keys(INITIAL_FORM).forEach((key) => {
      const msg = validateField(key, values[key]);
      if (msg) nextErrors[key] = msg;
    });
    return nextErrors;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));

    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (statusFeedback?.type === 'error') {
      setStatusFeedback(null);
    }
  };

  const handleBlur = (e) => {
    const { name, value } = e.target;
    const fieldError = validateField(name, value);
    if (fieldError) {
      setErrors((prev) => ({ ...prev, [name]: fieldError }));
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (isSubmitting) return;

    const validationErrors = validateAll(formData);
    if (Object.keys(validationErrors).length > 0) {
      setErrors(validationErrors);
      setStatusFeedback({
        type: 'error',
        message: 'Mohon periksa kembali field yang ditandai sebelum mendaftar.',
      });

      const firstInvalidField = Object.keys(validationErrors)[0];
      const targetEl = document.getElementById(`register-${firstInvalidField}`);
      targetEl?.focus();
      return;
    }

    setIsSubmitting(true);
    setStatusFeedback(null);

    try {
      const registeredEmail = formData.email.trim().toLowerCase();
      const registeredName = formData.fullName.trim();

      const res = await registerUser(formData);

      const successMessage =
        res?.message && res.message !== 'Registrasi berhasil'
          ? res.message
          : `Registrasi berhasil untuk ${registeredName}! Mengalihkan ke halaman Login...`;

      setStatusFeedback({
        type: 'success',
        message: successMessage,
      });
      showToast(successMessage, 'success');
      setFormData(INITIAL_FORM);
      setErrors({});

      redirectTimerRef.current = setTimeout(() => {
        onSuccess?.({
          email: registeredEmail,
          name: registeredName,
          message: 'Akun Anda berhasil didaftarkan! Silakan masuk menggunakan email dan password Anda.',
        });
      }, 1100);
    } catch (err) {
      const parsed = parseAuthError(
        err,
        'Registrasi gagal. Silakan periksa data Anda dan coba lagi.',
      );

      if (Object.keys(parsed.fieldErrors).length > 0) {
        setErrors((prev) => ({ ...prev, ...parsed.fieldErrors }));
      }
      setStatusFeedback({
        type: 'error',
        message: parsed.message,
      });
      showToast(parsed.message, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const passwordStrength = getPasswordStrength(formData.password);

  return (
    <div className="register-form-wrapper">
      {statusFeedback && (
        <div
          className={`register-alert ${
            statusFeedback.type === 'success' ? 'register-alert-success' : 'register-alert-error'
          }`}
          role="alert"
        >
          {statusFeedback.type === 'success' ? (
            <CheckCircle2 size={18} className="register-alert-icon" />
          ) : (
            <AlertCircle size={18} className="register-alert-icon" />
          )}
          <span>{statusFeedback.message}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="register-form">
        {/* 1. Nama Lengkap */}
        <div className={`register-field ${errors.fullName ? 'has-error' : ''}`}>
          <label htmlFor="register-fullName" className="register-label">
            Nama Lengkap <span className="register-required">*</span>
          </label>
          <div className="register-input-wrap">
            <span className="register-input-icon" aria-hidden="true">
              <User size={18} />
            </span>
            <input
              id="register-fullName"
              name="fullName"
              type="text"
              className="register-input"
              placeholder="Contoh: Zulfaqih Ashar Hasan"
              value={formData.fullName}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="name"
              disabled={isSubmitting}
              aria-invalid={Boolean(errors.fullName)}
              aria-describedby={errors.fullName ? 'register-fullName-error' : undefined}
            />
          </div>
          {errors.fullName && (
            <span id="register-fullName-error" className="register-error-text">
              {errors.fullName}
            </span>
          )}
        </div>

        {/* 2. Email */}
        <div className={`register-field ${errors.email ? 'has-error' : ''}`}>
          <label htmlFor="register-email" className="register-label">
            Email <span className="register-required">*</span>
          </label>
          <div className="register-input-wrap">
            <span className="register-input-icon" aria-hidden="true">
              <Mail size={18} />
            </span>
            <input
              id="register-email"
              name="email"
              type="email"
              className="register-input"
              placeholder="nama@email.com"
              value={formData.email}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="email"
              disabled={isSubmitting}
              aria-invalid={Boolean(errors.email)}
              aria-describedby={errors.email ? 'register-email-error' : undefined}
            />
          </div>
          {errors.email && (
            <span id="register-email-error" className="register-error-text">
              {errors.email}
            </span>
          )}
        </div>

        {/* 3. Username */}
        <div className={`register-field ${errors.username ? 'has-error' : ''}`}>
          <label htmlFor="register-username" className="register-label">
            Username <span className="register-required">*</span>
          </label>
          <div className="register-input-wrap">
            <span className="register-input-icon" aria-hidden="true">
              <AtSign size={18} />
            </span>
            <input
              id="register-username"
              name="username"
              type="text"
              className="register-input"
              placeholder="contoh: zulfaqih.ashar"
              value={formData.username}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="username"
              disabled={isSubmitting}
              aria-invalid={Boolean(errors.username)}
              aria-describedby={errors.username ? 'register-username-error' : 'register-username-hint'}
            />
          </div>
          {errors.username ? (
            <span id="register-username-error" className="register-error-text">
              {errors.username}
            </span>
          ) : (
            <span id="register-username-hint" className="register-hint-text">
              3–30 karakter (huruf, angka, titik, atau garis bawah tanpa spasi).
            </span>
          )}
        </div>

        {/* 4. Password */}
        <div className={`register-field ${errors.password ? 'has-error' : ''}`}>
          <label htmlFor="register-password" className="register-label">
            Password <span className="register-required">*</span>
          </label>
          <div className="register-input-wrap">
            <span className="register-input-icon" aria-hidden="true">
              <Lock size={18} />
            </span>
            <input
              id="register-password"
              name="password"
              type={showPassword ? 'text' : 'password'}
              className="register-input has-trailing-action"
              placeholder="Minimal 8 karakter"
              value={formData.password}
              onChange={handleChange}
              onBlur={handleBlur}
              autoComplete="new-password"
              disabled={isSubmitting}
              aria-invalid={Boolean(errors.password)}
              aria-describedby={errors.password ? 'register-password-error' : 'register-password-strength'}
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

          <div id="register-password-strength" className="register-password-meter">
            <div className="register-meter-bars" aria-hidden="true">
              {[1, 2, 3, 4].map((step) => (
                <span
                  key={step}
                  className={`register-meter-segment ${
                    passwordStrength.level >= step ? `tone-${passwordStrength.tone}` : ''
                  }`}
                />
              ))}
            </div>
            <span className={`register-meter-label tone-${passwordStrength.tone}`}>
              {passwordStrength.label}
            </span>
          </div>

          {errors.password && (
            <span id="register-password-error" className="register-error-text">
              {errors.password}
            </span>
          )}
        </div>

        <button
          type="submit"
          className="register-submit-btn"
          disabled={isSubmitting}
        >
          {isSubmitting ? (
            <>
              <Loader2 size={19} className="spin" />
              <span>Mendaftarkan Akun...</span>
            </>
          ) : (
            <>
              <UserPlus size={19} />
              <span>Daftar Sekarang</span>
            </>
          )}
        </button>

        <p className="register-switch-text">
          Sudah memiliki akun?{' '}
          <Link to="/login" className="register-switch-link">
            Masuk ke Halaman Login
          </Link>
        </p>
      </form>
    </div>
  );
}

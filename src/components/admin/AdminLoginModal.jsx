import { useState } from 'react';
import { AlertCircle, KeyRound, Loader2, ShieldCheck } from 'lucide-react';
import AdminModal from './AdminModal';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import { extractApiError } from '../../api/services';

export default function AdminLoginModal({ isOpen, onClose, onSuccess }) {
  const { login } = useAuth();
  const { showToast } = useToast();

  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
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
    if (!formData.email.trim()) {
      nextErrors.email = 'Email wajib diisi.';
    }
    if (!formData.password) {
      nextErrors.password = 'Kata sandi wajib diisi.';
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setApiError('');
    try {
      const loggedUser = await login({
        email: formData.email.trim(),
        password: formData.password,
      });
      showToast(`Login berhasil sebagai ${loggedUser.name} (${loggedUser.role}).`, 'success');
      setFormData({ email: '', password: '' });
      onClose?.();
      onSuccess?.(loggedUser);
    } catch (err) {
      const parsed = extractApiError(err, 'Login gagal. Periksa email dan kata sandi.');
      setApiError(parsed.message);
      if (Object.keys(parsed.fieldErrors).length > 0) {
        setErrors(parsed.fieldErrors);
      }
      showToast(parsed.message, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const fillSeededAdmin = () => {
    setFormData({ email: 'admin@example.com', password: 'password' });
    setErrors({});
    setApiError('');
  };

  return (
    <AdminModal
      isOpen={isOpen}
      onClose={onClose}
      badge="Autentikasi REST API"
      title="Login Admin Dashboard"
      subtitle="Masuk menggunakan akun Admin Laravel Sanctum untuk dapat menambahkan data Genre & Author."
      maxWidth={480}
    >
      <div className="admin-login-hint">
        <div className="admin-login-hint-text">
          <ShieldCheck size={18} />
          <div>
            <strong>Akun Seeder Laravel:</strong> <code>admin@example.com</code> /{' '}
            <code>password</code>
          </div>
        </div>
        <button
          type="button"
          className="btn-link-inline"
          onClick={fillSeededAdmin}
        >
          Isi Otomatis
        </button>
      </div>

      {apiError && (
        <div className="admin-alert admin-alert-danger" role="alert">
          <AlertCircle size={18} />
          <span>{apiError}</span>
        </div>
      )}

      <form onSubmit={handleSubmit} noValidate className="admin-form">
        <div className="admin-form-group">
          <label htmlFor="admin-login-email" className="admin-form-label">
            Email Admin <span className="required">*</span>
          </label>
          <input
            id="admin-login-email"
            name="email"
            type="email"
            className={`admin-form-input ${errors.email ? 'is-invalid' : ''}`}
            placeholder="admin@example.com"
            value={formData.email}
            onChange={handleChange}
            autoComplete="email"
          />
          {errors.email && <span className="admin-form-error">{errors.email}</span>}
        </div>

        <div className="admin-form-group">
          <label htmlFor="admin-login-password" className="admin-form-label">
            Kata Sandi <span className="required">*</span>
          </label>
          <input
            id="admin-login-password"
            name="password"
            type="password"
            className={`admin-form-input ${errors.password ? 'is-invalid' : ''}`}
            placeholder="Masukkan kata sandi"
            value={formData.password}
            onChange={handleChange}
            autoComplete="current-password"
          />
          {errors.password && <span className="admin-form-error">{errors.password}</span>}
        </div>

        <div className="admin-form-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={onClose}
            disabled={isSubmitting}
          >
            Batal
          </button>
          <button
            type="submit"
            className="btn btn-primary"
            disabled={isSubmitting}
          >
            {isSubmitting ? (
              <>
                <Loader2 size={17} className="spin" />
                <span>Memproses...</span>
              </>
            ) : (
              <>
                <KeyRound size={17} />
                <span>Masuk Admin</span>
              </>
            )}
          </button>
        </div>
      </form>
    </AdminModal>
  );
}

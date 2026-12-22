import { useNavigate } from 'react-router-dom';
import { BookOpenCheck, CheckCircle2, Info, ShieldCheck, Sparkles } from 'lucide-react';
import RegisterForm from '../components/RegisterForm';
import './Register.css';

export default function RegisterPage() {
  const navigate = useNavigate();

  const handleRegisterSuccess = ({ email, message }) => {
    navigate('/login', {
      replace: true,
      state: {
        registeredEmail: email,
        registeredMessage: message,
      },
    });
  };

  return (
    <section className="auth-page-section" aria-labelledby="register-page-title">
      <div className="auth-page-container">
        <div className="auth-split-card">
          {/* Left Visual / Info Panel */}
          <aside className="auth-aside-panel">
            <div className="auth-aside-top">
              <span className="auth-aside-badge">
                <Sparkles size={14} />
                <span>Portal Registrasi SIS 2.0</span>
              </span>
              <h1 id="register-page-title" className="auth-aside-title">
                Bergabung di Ekosistem Akademik &amp; BookSales
              </h1>
              <p className="auth-aside-desc">
                Daftarkan akun pengguna Anda untuk mengakses layanan portal, katalog pustaka akademik, serta autentikasi terintegrasi REST API.
              </p>
            </div>

            <ul className="auth-benefit-list">
              <li className="auth-benefit-item">
                <span className="auth-benefit-icon">
                  <CheckCircle2 size={18} />
                </span>
                <div>
                  <strong>Validasi Real-Time &amp; Aman</strong>
                  <span>Data diverifikasi sebelum dikirim dan password di-hash di server Laravel.</span>
                </div>
              </li>
              <li className="auth-benefit-item">
                <span className="auth-benefit-icon">
                  <BookOpenCheck size={18} />
                </span>
                <div>
                  <strong>Terhubung dengan Katalog Buku</strong>
                  <span>Otomatis membuat profil pengguna &amp; customer pada backend.</span>
                </div>
              </li>
              <li className="auth-benefit-item">
                <span className="auth-benefit-icon">
                  <ShieldCheck size={18} />
                </span>
                <div>
                  <strong>Autentikasi Sanctum Token</strong>
                  <span>Siap digunakan untuk masuk melalui halaman Login resmi aplikasi.</span>
                </div>
              </li>
            </ul>

            <div className="auth-api-note">
              <Info size={16} className="auth-api-note-icon" />
              <p>
                Terhubung ke endpoint <code>POST /api/register</code>. Catatan backend: tabel <code>users</code> Laravel saat ini menyimpan <code>name</code>, <code>email</code>, <code>password</code> (hash), dan <code>role</code>; dukungan persistensi kolom <code>username</code> dapat ditambahkan pada migrasi backend.
              </p>
            </div>
          </aside>

          {/* Right Form Card */}
          <div className="auth-form-panel">
            <div className="auth-form-header">
              <span className="auth-form-eyebrow">Buat Akun Baru</span>
              <h2 className="auth-form-title">Registrasi Pengguna</h2>
              <p className="auth-form-subtitle">
                Lengkapi seluruh data di bawah ini untuk membuat akun baru.
              </p>
            </div>

            <RegisterForm onSuccess={handleRegisterSuccess} />
          </div>
        </div>
      </div>
    </section>
  );
}

import { Link } from 'react-router-dom';

export default function Footer() {
  const currentYear = 2026;

  return (
    <footer className="footer-wrapper">
      <div className="footer-container">
        <div className="footer-brand-section">
          <div className="footer-logo">
            <div className="footer-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
                <path d="M6 12v5c3 3 9 3 12 0v-5" />
              </svg>
            </div>
            <span className="footer-title">SIS 2.0</span>
          </div>
          <p className="footer-desc">
            Sistem Informasi Akademik Versi 2.0 — Portal akademik modern dan Admin Dashboard manajemen Genre &amp; Author yang terintegrasi dengan REST API.
          </p>
        </div>

        <div className="footer-nav-section">
          <h4 className="footer-heading">Navigasi Halaman</h4>
          <ul className="footer-links">
            <li>
              <Link to="/" className="footer-link">Home</Link>
            </li>
            <li>
              <Link to="/books" className="footer-link">Katalog Buku</Link>
            </li>
            <li>
              <Link to="/team" className="footer-link">Team &amp; Stakeholder</Link>
            </li>
            <li>
              <Link to="/contact" className="footer-link">Contact &amp; Saran</Link>
            </li>
            <li>
              <Link to="/register" className="footer-link">Registrasi Akun</Link>
            </li>
            <li>
              <Link to="/login" className="footer-link">Login Pengguna</Link>
            </li>
            <li>
              <Link to="/admin" className="footer-link">Admin Dashboard</Link>
            </li>
          </ul>
        </div>

        <div className="footer-info-section">
          <h4 className="footer-heading">Status Sistem</h4>
          <div className="footer-status-pill">
            <span className="status-indicator"></span>
            <span>React JS + REST API Ready</span>
          </div>
          <p className="footer-note">
            Universitas Trisakti &mdash; Tugas React JS Lanjutan #3: Registrasi Pengguna &amp; Admin Dashboard.
          </p>
        </div>
      </div>

      <div className="footer-bottom">
        <div className="footer-bottom-container">
          <p className="footer-copyright">
            &copy; {currentYear} SIS 2.0 &mdash; Sistem Informasi Akademik. Seluruh hak cipta dilindungi.
          </p>
          <p className="footer-author">
            Universitas Trisakti &bull; React JS Lanjutan
          </p>
        </div>
      </div>
    </footer>
  );
}

import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <div className="page-container not-found-page">
      <div className="not-found-card">
        <div className="not-found-badge">Error 404</div>
        <div className="not-found-illustration">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="8" x2="12" y2="12" />
            <line x1="12" y1="16" x2="12.01" y2="16" />
          </svg>
        </div>
        <h1 className="not-found-title">Halaman Tidak Ditemukan</h1>
        <p className="not-found-desc">
          Maaf, rute halaman atau URL yang Anda tuju tidak terdaftar dalam sistem navigasi SIS 2.0. Halaman mungkin telah dipindahkan atau tautan yang dimasukkan salah.
        </p>
        <div className="not-found-actions">
          <Link to="/" className="btn btn-primary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="btn-icon">
              <path d="M3 9l9-7 9 7v11a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z" />
              <polyline points="9 22 9 12 15 12 15 22" />
            </svg>
            <span>Kembali ke Beranda Utama</span>
          </Link>
          <Link to="/contact" className="btn btn-outline">
            <span>Laporkan Tautan Rusak</span>
          </Link>
        </div>
      </div>
    </div>
  );
}

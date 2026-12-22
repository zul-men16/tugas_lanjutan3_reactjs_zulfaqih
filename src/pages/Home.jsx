import { useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import BookCard from '../components/BookCard';
import BookDetailModal from '../components/BookDetailModal';
import initialBooks from '../Utils/books';

export default function Home() {
  const outletContext = useOutletContext();
  const books = outletContext?.books || initialBooks;
  const [selectedBook, setSelectedBook] = useState(null);

  const recommendedBooks = books.slice(0, 3);

  const features = [
    {
      id: 'krs',
      title: 'Informasi KRS',
      badge: 'Rencana Studi',
      desc: 'Simulasi perencanaan studi semester, pemilihan mata kuliah pilihan, dan verifikasi persetujuan Dosen Pembimbing Akademik (PA).',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M14 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V8z" />
          <polyline points="14 2 14 8 20 8" />
          <line x1="16" y1="13" x2="8" y2="13" />
          <line x1="16" y1="17" x2="8" y2="17" />
          <polyline points="10 9 9 9 8 9" />
        </svg>
      ),
      highlight: 'Validasi SKS Cepat',
    },
    {
      id: 'jadwal',
      title: 'Jadwal Perkuliahan',
      badge: 'Waktu & Ruang',
      desc: 'Pengorganisasian jadwal tatap muka mingguan, alokasi ruang kelas terpadu, serta pemantauan waktu kuliah bebas bentrok.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
          <line x1="16" y1="2" x2="16" y2="6" />
          <line x1="8" y1="2" x2="8" y2="6" />
          <line x1="3" y1="10" x2="21" y2="10" />
        </svg>
      ),
      highlight: 'Sinkronisasi Waktu Nyata',
    },
    {
      id: 'nilai',
      title: 'Informasi Nilai',
      badge: 'KHS & Transkrip',
      desc: 'Pemantauan Indeks Prestasi Semester (IPS), Indeks Prestasi Kumulatif (IPK), dan rekapitulasi nilai capaian matakuliah secara berkala.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <line x1="18" y1="20" x2="18" y2="10" />
          <line x1="12" y1="20" x2="12" y2="4" />
          <line x1="6" y1="20" x2="6" y2="14" />
        </svg>
      ),
      highlight: 'Transparansi Capaian',
    },
    {
      id: 'akademik',
      title: 'Informasi Akademik',
      badge: 'Pemberitahuan',
      desc: 'Pusat pengumuman resmi universitas, agenda kalender akademik, tahapan registrasi ulang, serta informasi wisuda dan beasiswa.',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
          <path d="M13.73 21a2 2 0 0 1-3.46 0" />
        </svg>
      ),
      highlight: 'Terpadu & Terkini',
    },
  ];

  return (
    <div className="page-container home-page">
      <section className="hero-section" aria-labelledby="hero-title">
        <div className="hero-content">
          <div className="hero-badge">
            <span className="hero-badge-dot"></span>
            <span>Konsep Arsitektur Portal Akademik</span>
          </div>
          <h1 id="hero-title" className="hero-title">
            Sistem Informasi Akademik Versi 2.0
          </h1>
          <p className="hero-description">
            Kelola kebutuhan akademik, katalog pustaka, serta data master Genre &amp; Author melalui portal terpadu dan Admin Dashboard yang modern.
          </p>
          <div className="hero-actions">
            <a
              href="#fitur-layanan"
              onClick={(e) => {
                e.preventDefault();
                const el = document.getElementById('fitur-layanan');
                if (el) el.scrollIntoView({ behavior: 'smooth' });
              }}
              className="btn btn-primary"
            >
              <span>Lihat Fitur</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="btn-icon">
                <line x1="12" y1="5" x2="12" y2="19" />
                <polyline points="19 12 12 19 5 12" />
              </svg>
            </a>
            <Link to="/books" className="btn btn-outline">
              <span>Katalog Buku</span>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="btn-icon">
                <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
                <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
              </svg>
            </Link>
            <Link to="/admin" className="btn btn-secondary">
              <span>Buka Admin Dashboard</span>
            </Link>
          </div>
        </div>

        <div className="hero-card-preview">
          <div className="preview-card-header">
            <div className="preview-indicator">
              <span className="dot red"></span>
              <span className="dot yellow"></span>
              <span className="dot green"></span>
            </div>
            <span className="preview-title">Dashboard Akademik SIS 2.0</span>
          </div>
          <div className="preview-card-body">
            <div className="preview-stat-grid">
              <div className="stat-box">
                <span className="stat-num">24</span>
                <span className="stat-label">SKS Maksimal</span>
              </div>
              <div className="stat-box">
                <span className="stat-num">3.92</span>
                <span className="stat-label">Indeks Prestasi</span>
              </div>
              <div className="stat-box">
                <span className="stat-num">{books.length}</span>
                <span className="stat-label">Koleksi Buku</span>
              </div>
            </div>
            <div className="preview-info-strip">
              <span className="status-chip success">KRS Disetujui</span>
              <span className="preview-semester">Tahun Ajaran 2026/2027 &bull; Semester Ganjil</span>
            </div>
          </div>
        </div>
      </section>

      <section className="notice-banner" aria-label="Informasi Sistem">
        <div className="notice-icon">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
            <circle cx="12" cy="12" r="10" />
            <line x1="12" y1="16" x2="12" y2="12" />
            <line x1="12" y1="8" x2="12.01" y2="8" />
          </svg>
        </div>
        <div className="notice-text">
          <strong>Integrasi Admin Dashboard:</strong> Modul manajemen <strong>Genre</strong> dan <strong>Author</strong> kini tersedia pada menu <Link to="/admin" style={{ color: 'var(--color-accent)', fontWeight: 600, textDecoration: 'underline' }}>Admin Dashboard</Link> dan terhubung ke REST API Laravel (`/api/genres` &amp; `/api/authors`).
        </div>
      </section>

      <section id="fitur-layanan" className="features-section" aria-labelledby="features-title">
        <div className="section-header">
          <span className="section-pill">Fitur Unggulan</span>
          <h2 id="features-title" className="section-title">Modul Layanan Akademik</h2>
          <p className="section-desc">
            Empat pilar utama pelayanan akademik yang dirancang untuk mempermudah kegiatan mahasiswa dan dosen.
          </p>
        </div>

        <div className="features-grid">
          {features.map((item) => (
            <article key={item.id} className="feature-card">
              <div className="feature-top">
                <div className="feature-icon-wrapper">{item.icon}</div>
                <span className="feature-badge">{item.badge}</span>
              </div>
              <h3 className="feature-title">{item.title}</h3>
              <p className="feature-desc">{item.desc}</p>
              <div className="feature-footer">
                <span className="feature-highlight">{item.highlight}</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section className="recommended-books-section" aria-labelledby="books-recommendation-title">
        <div className="section-header">
          <span className="section-pill">Pustaka Akademik</span>
          <h2 id="books-recommendation-title" className="section-title">Rekomendasi Buku</h2>
          <p className="section-desc">
            Koleksi buku pilihan mengenai pemrograman, teknologi informasi, basis data, dan rekayasa perangkat lunak untuk menunjang kompetensi akademik mahasiswa.
          </p>
        </div>

        <div className="books-grid books-recommended-grid">
          {recommendedBooks.map((book) => (
            <BookCard
              key={book.id}
              book={book}
              onSelectDetail={(selected) => setSelectedBook(selected)}
            />
          ))}
        </div>

        <div className="books-more-action">
          <Link to="/books" className="btn btn-primary btn-lg">
            <span>Lihat Semua Buku</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="btn-icon">
              <line x1="5" y1="12" x2="19" y2="12" />
              <polyline points="12 5 19 12 12 19" />
            </svg>
          </Link>
        </div>
      </section>

      <section className="flexibility-section" aria-labelledby="flexibility-title">
        <div className="flexibility-card">
          <div className="flexibility-content">
            <span className="section-pill pill-light">Arsitektur Terbuka</span>
            <h2 id="flexibility-title" className="flexibility-title">
              Dapat Disesuaikan dengan Kebutuhan Perguruan Tinggi
            </h2>
            <p className="flexibility-desc">
              SIS Versi 2.0 dirancang dengan pendekatan modular yang fleksibel. Setiap perguruan tinggi memiliki keunikan dalam tata kelola kurikulum, aturan penilaian, dan sistem penomoran induk. Arsitektur ini memungkinkan kustomisasi skema akademik tanpa harus merombak fondasi sistem secara keseluruhan.
            </p>
            <div className="flexibility-points">
              <div className="point-item">
                <div className="point-check">&#10003;</div>
                <div>
                  <strong>Kompatibel Beragam Jenjang:</strong> Mendukung diploma, sarjana, hingga pascasarjana.
                </div>
              </div>
              <div className="point-item">
                <div className="point-check">&#10003;</div>
                <div>
                  <strong>Standarisasi Format Data:</strong> Memudahkan integrasi dengan sistem pelaporan eksternal.
                </div>
              </div>
              <div className="point-item">
                <div className="point-check">&#10003;</div>
                <div>
                  <strong>Akses Multi-Device:</strong> Optimal dibuka melalui desktop, laptop, tablet, dan smartphone.
                </div>
              </div>
            </div>
            <div className="flexibility-actions">
              <Link to="/team" className="btn btn-primary">
                Eksplorasi Stakeholder Sistem
              </Link>
            </div>
          </div>
        </div>
      </section>

      {selectedBook && (
        <BookDetailModal book={selectedBook} onClose={() => setSelectedBook(null)} />
      )}
    </div>
  );
}

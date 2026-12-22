import { Link } from 'react-router-dom';

export default function Team() {
  const stakeholders = [
    {
      id: 1,
      category: 'Manajemen Universitas',
      role: 'Pimpinan & Pengambil Kebijakan',
      badge: 'Tata Kelola',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M3 21h18M3 10h18M5 6l7-3 7 3M4 10v11M20 10v11M8 14v4M12 14v4M16 14v4" />
        </svg>
      ),
      description:
        'Bertanggung jawab menetapkan arah kebijakan akademik institusi, regulasi kalender pendidikan, dan pengawasan mutu tata kelola perguruan tinggi.',
      responsibilities: [
        'Penyusunan Rencana Strategis Akademik',
        'Pemberian Otorisasi Kurikulum & Semester',
        'Audit Kinerja & Akreditasi Program Studi',
      ],
    },
    {
      id: 2,
      category: 'Mahasiswa',
      role: 'Pengguna Utama Layanan Akademik',
      badge: 'Peserta Didik',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M22 10v6M2 10l10-5 10 5-10 5z" />
          <path d="M6 12v5c3 3 9 3 12 0v-5" />
        </svg>
      ),
      description:
        'Aktor sentral yang memanfaatkan sistem untuk pengisian rencana studi (KRS), presensi kuliah, pengunduhan materi, dan pemantauan transkrip nilai semester.',
      responsibilities: [
        'Pengisian & Perubahan Kartu Rencana Studi (KRS)',
        'Akses Jadwal Kuliah & Ruang Pembelajaran',
        'Evaluasi Dosen & Pencapaian Hasil Belajar (KHS)',
      ],
    },
    {
      id: 3,
      category: 'Admin Akademik',
      role: 'Operator & Verifikator Operasional',
      badge: 'Administrasi',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M16 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
          <circle cx="8.5" cy="7" r="4" />
          <polyline points="17 11 19 13 23 9" />
        </svg>
      ),
      description:
        'Mengelola administrasi harian kampus, validasi data registrasi ulang mahasiswa, input alokasi ruang kelas, serta penerbitan transkrip resmi.',
      responsibilities: [
        'Pengaturan Kuota Kelas & Penjadwalan Ruang',
        'Pengecekan Prasyarat Akademik & Yudisium',
        'Layanan Bantuan Administrasi & Surat Keterangan',
      ],
    },
    {
      id: 4,
      category: 'Tim IT / Developer',
      role: 'Pengembang & Pemelihara Sistem',
      badge: 'Teknologi',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <polyline points="16 18 22 12 16 6" />
          <polyline points="8 6 2 12 8 18" />
          <line x1="12" y1="2" x2="12" y2="22" />
        </svg>
      ),
      description:
        'Merancang arsitektur aplikasi web frontend, integrasi API, pengujian keamanan sistem informasi, serta memastikan ketersediaan server berkinerja tinggi.',
      responsibilities: [
        'Desain Komponen UI/UX Responsif',
        'Implementasi Routing & State Management React',
        'Pemeliharaan Stabilitas & Skalabilitas Sistem',
      ],
    },
    {
      id: 5,
      category: 'Dosen',
      role: 'Pendidik & Pembimbing Akademik (PA)',
      badge: 'Tenaga Pendidik',
      icon: (
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
          <path d="M2 3h6a4 4 0 0 1 4 4v14a3 3 0 0 0-3-3H2z" />
          <path d="M22 3h-6a4 4 0 0 0-4 4v14a3 3 0 0 1 3-3h7z" />
        </svg>
      ),
      description:
        'Melakukan persetujuan konsultasi KRS mahasiswa bimbingan, mengisi presensi perkuliahan, memasukkan komponen penilaian tugas, UTS, dan UAS.',
      responsibilities: [
        'Validasi & Persetujuan Rencana Studi Mahasiswa',
        'Input Nilai Komponen Semester Tepat Waktu',
        'Monitoring Kemajuan Perkuliahan & Bimbingan Skripsi',
      ],
    },
  ];

  return (
    <div className="page-container team-page">
      {/* Header Section */}
      <section className="section-header team-header" aria-labelledby="team-heading">
        <span className="section-pill">Struktur Ekosistem</span>
        <h1 id="team-heading" className="section-title">Stakeholder Proyek SIS 2.0</h1>
        <p className="section-desc">
          Sistem Informasi Akademik Versi 2.0 dikembangkan untuk melayani dan menghubungkan lima pilar pemangku kepentingan (stakeholders) dalam ekosistem perguruan tinggi.
        </p>

        {/* Stakeholder Clarification Notice */}
        <div className="team-clarification-card">
          <div className="clarification-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
              <circle cx="12" cy="12" r="10" />
              <line x1="12" y1="16" x2="12" y2="12" />
              <line x1="12" y1="8" x2="12.01" y2="8" />
            </svg>
          </div>
          <div className="clarification-text">
            <strong>Keterangan Stakeholder Proyek:</strong> Daftar berikut merepresentasikan kelompok entitas dan peran kunci yang menjadi pengguna sekaligus pengarah konsep SIS 2.0, bukan profil identitas pengembang individu.
          </div>
        </div>
      </section>

      {/* Stakeholders Grid */}
      <section className="team-grid-section" aria-label="Daftar Stakeholder">
        <div className="team-grid">
          {stakeholders.map((item) => (
            <article key={item.id} className="stakeholder-card">
              <div className="stakeholder-header">
                <div className="stakeholder-icon-box">{item.icon}</div>
                <div className="stakeholder-title-group">
                  <span className="stakeholder-category-badge">{item.badge}</span>
                  <h2 className="stakeholder-name">{item.category}</h2>
                  <span className="stakeholder-role">{item.role}</span>
                </div>
              </div>

              <div className="stakeholder-body">
                <p className="stakeholder-desc">{item.description}</p>
                
                <div className="responsibilities-block">
                  <h4 className="responsibilities-title">Peran & Tanggung Jawab:</h4>
                  <ul className="responsibilities-list">
                    {item.responsibilities.map((resp, index) => (
                      <li key={index} className="responsibility-item">
                        <span className="resp-bullet">&bull;</span>
                        <span>{resp}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Navigation Return Action */}
      <section className="page-back-action" aria-label="Aksi Navigasi">
        <div className="back-action-card">
          <div className="back-action-text">
            <h3>Ingin Kembali Meninjau Fitur Utama?</h3>
            <p>Jelajahi kembali ringkasan layanan KRS, jadwal kuliah, dan informasi nilai pada beranda.</p>
          </div>
          <div className="back-action-buttons">
            <Link to="/" className="btn btn-primary">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="btn-icon">
                <line x1="19" y1="12" x2="5" y2="12" />
                <polyline points="12 19 5 12 12 5" />
              </svg>
              <span>Kembali ke Home</span>
            </Link>
            <Link to="/contact" className="btn btn-outline">
              <span>Beri Masukan / Hubungi Tim</span>
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}

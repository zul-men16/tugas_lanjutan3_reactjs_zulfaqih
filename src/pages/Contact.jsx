import { useState } from 'react';

export default function Contact() {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    category: '',
    message: '',
  });

  const [errors, setErrors] = useState({});
  const [validatedData, setValidatedData] = useState(null);

  const categories = [
    { value: '', label: '-- Pilih Kategori Pesan --' },
    { value: 'Pertanyaan Layanan Akademik', label: 'Pertanyaan Layanan Akademik' },
    { value: 'Masukan & Saran Fitur SIS', label: 'Masukan & Saran Fitur SIS' },
    { value: 'Kerjasama Perguruan Tinggi', label: 'Kerjasama Perguruan Tinggi' },
    { value: 'Laporan Kendala Prototype', label: 'Laporan Kendala Prototype' },
    { value: 'Lainnya', label: 'Lainnya' },
  ];

  const validate = () => {
    const newErrors = {};

    // Validate Full Name
    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Nama lengkap wajib diisi.';
    } else if (formData.fullName.trim().length < 3) {
      newErrors.fullName = 'Nama lengkap minimal 3 karakter.';
    }

    // Validate Email
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!formData.email.trim()) {
      newErrors.email = 'Alamat email wajib diisi.';
    } else if (!emailRegex.test(formData.email.trim())) {
      newErrors.email = 'Format alamat email tidak valid (contoh: user@kampus.ac.id).';
    }

    // Validate Category
    if (!formData.category) {
      newErrors.category = 'Silakan pilih salah satu kategori pesan.';
    }

    // Validate Message
    if (!formData.message.trim()) {
      newErrors.message = 'Pesan tidak boleh kosong.';
    } else if (formData.message.trim().length < 10) {
      newErrors.message = 'Pesan minimal 10 karakter agar maksud tersampaikan dengan jelas.';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value,
    }));

    // Clear error for that field if present
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: '',
      }));
    }
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setValidatedData({
        ...formData,
        validatedAt: new Date().toLocaleTimeString('id-ID', {
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit',
        }),
      });
    }
  };

  const handleReset = () => {
    setFormData({
      fullName: '',
      email: '',
      category: '',
      message: '',
    });
    setErrors({});
    setValidatedData(null);
  };

  return (
    <div className="page-container contact-page">
      {/* Header */}
      <section className="section-header contact-header" aria-labelledby="contact-heading">
        <span className="section-pill">Pusat Bantuan & Saran</span>
        <h1 id="contact-heading" className="section-title">Hubungi Tim SIS 2.0</h1>
        <p className="section-desc">
          Sampaikan masukan, pertanyaan, atau tanggapan Anda mengenai konsep purwarupa Sistem Informasi Akademik Versi 2.0.
        </p>
      </section>

      {/* Main Content Grid */}
      <div className="contact-layout-grid">
        {/* Info Column */}
        <aside className="contact-info-panel">
          <div className="info-card">
            <h3 className="info-card-title">Kanal Informasi</h3>
            <p className="info-card-desc">
              Portal ini dirancang sebagai media komunikasi pengujian prototipe antarmuka bagi civitas akademika.
            </p>

            <div className="info-list">
              <div className="info-item">
                <div className="info-item-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                    <polyline points="22,6 12,13 2,6" />
                  </svg>
                </div>
                <div>
                  <span className="info-label">Email Akademik:</span>
                  <span className="info-value">support.sis2@universitas.ac.id</span>
                </div>
              </div>

              <div className="info-item">
                <div className="info-item-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z" />
                    <circle cx="12" cy="10" r="3" />
                  </svg>
                </div>
                <div>
                  <span className="info-label">Gedung Pusat Layanan:</span>
                  <span className="info-value">Biro Administrasi Akademik Lantai 2</span>
                </div>
              </div>

              <div className="info-item">
                <div className="info-item-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div>
                  <span className="info-label">Jam Operasional:</span>
                  <span className="info-value">Senin &ndash; Jumat, 08.00 &ndash; 16.00 WIB</span>
                </div>
              </div>
            </div>

            <div className="contact-note-box">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="note-box-icon">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="8" x2="12" y2="12" />
                <line x1="12" y1="16" x2="12.01" y2="16" />
              </svg>
              <p>
                Validasi dilakukan di browser menggunakan state React. Data tidak dikirimkan ke server eksternal karena belum tersedia backend API.
              </p>
            </div>
          </div>
        </aside>

        {/* Form Column */}
        <section className="contact-form-panel" aria-label="Formulir Kontak">
          {validatedData ? (
            <div className="validation-success-card" role="alert">
              <div className="success-header">
                <div className="success-icon">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </div>
                <div>
                  <h3 className="success-title">Formulir Berhasil Divalidasi!</h3>
                  <span className="success-timestamp">Waktu validasi lokal: {validatedData.validatedAt}</span>
                </div>
              </div>

              <div className="success-disclaimer">
                <strong>Catatan Prototype Frontend:</strong> Data formulir Anda telah lolos seluruh aturan validasi sisi klien. Karena project ini adalah purwarupa antarmuka tanpa backend, data <em>tidak dikirimkan</em> ke server database.
              </div>

              <div className="submitted-data-preview">
                <h4 className="preview-heading">Rekap Data yang Divalidasi:</h4>
                <dl className="preview-data-list">
                  <div className="data-row">
                    <dt>Nama Lengkap:</dt>
                    <dd>{validatedData.fullName}</dd>
                  </div>
                  <div className="data-row">
                    <dt>Alamat Email:</dt>
                    <dd>{validatedData.email}</dd>
                  </div>
                  <div className="data-row">
                    <dt>Kategori Pesan:</dt>
                    <dd className="category-tag">{validatedData.category}</dd>
                  </div>
                  <div className="data-row message-row">
                    <dt>Isi Pesan:</dt>
                    <dd>{validatedData.message}</dd>
                  </div>
                </dl>
              </div>

              <button type="button" onClick={handleReset} className="btn btn-primary btn-reset">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="btn-icon">
                  <path d="M2.5 2v6h6M21.5 22v-6h-6" />
                  <path d="M22 11.5A10 10 0 0 0 3.2 7.2M2 12.5a10 10 0 0 0 18.8 4.2" />
                </svg>
                <span>Uji Coba Formulir Lagi</span>
              </button>
            </div>
          ) : (
            <div className="form-card">
              <h2 className="form-title">Formulir Pesan & Masukan</h2>
              <p className="form-subtitle">Lengkapi isian formulir di bawah ini untuk menguji mekanisme validasi frontend.</p>

              <form onSubmit={handleSubmit} noValidate className="contact-form">
                {/* Full Name */}
                <div className={`form-group ${errors.fullName ? 'has-error' : ''}`}>
                  <label htmlFor="fullName" className="form-label">
                    Nama Lengkap <span className="required-star">*</span>
                  </label>
                  <input
                    type="text"
                    id="fullName"
                    name="fullName"
                    value={formData.fullName}
                    onChange={handleChange}
                    placeholder="Contoh: Zulfaqih Ashar Hasan"
                    className="form-control"
                    aria-describedby={errors.fullName ? 'fullName-error' : undefined}
                    aria-invalid={Boolean(errors.fullName)}
                  />
                  {errors.fullName && (
                    <span id="fullName-error" className="error-message">
                      {errors.fullName}
                    </span>
                  )}
                </div>

                {/* Email */}
                <div className={`form-group ${errors.email ? 'has-error' : ''}`}>
                  <label htmlFor="email" className="form-label">
                    Alamat Email <span className="required-star">*</span>
                  </label>
                  <input
                    type="email"
                    id="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    placeholder="Contoh: zulfaqih@trisakti.ac.id"
                    className="form-control"
                    aria-describedby={errors.email ? 'email-error' : undefined}
                    aria-invalid={Boolean(errors.email)}
                  />
                  {errors.email && (
                    <span id="email-error" className="error-message">
                      {errors.email}
                    </span>
                  )}
                </div>

                {/* Category Selection */}
                <div className={`form-group ${errors.category ? 'has-error' : ''}`}>
                  <label htmlFor="category" className="form-label">
                    Pilihan Kategori Pesan <span className="required-star">*</span>
                  </label>
                  <select
                    id="category"
                    name="category"
                    value={formData.category}
                    onChange={handleChange}
                    className="form-control"
                    aria-describedby={errors.category ? 'category-error' : undefined}
                    aria-invalid={Boolean(errors.category)}
                  >
                    {categories.map((cat, idx) => (
                      <option key={idx} value={cat.value} disabled={idx === 0}>
                        {cat.label}
                      </option>
                    ))}
                  </select>
                  {errors.category && (
                    <span id="category-error" className="error-message">
                      {errors.category}
                    </span>
                  )}
                </div>

                {/* Message Textarea */}
                <div className={`form-group ${errors.message ? 'has-error' : ''}`}>
                  <label htmlFor="message" className="form-label">
                    Isi Pesan <span className="required-star">*</span>
                  </label>
                  <textarea
                    id="message"
                    name="message"
                    rows="5"
                    value={formData.message}
                    onChange={handleChange}
                    placeholder="Tuliskan saran, pertanyaan, atau pesan Anda mengenai konsep SIS 2.0..."
                    className="form-control textarea"
                    aria-describedby={errors.message ? 'message-error' : undefined}
                    aria-invalid={Boolean(errors.message)}
                  ></textarea>
                  {errors.message && (
                    <span id="message-error" className="error-message">
                      {errors.message}
                    </span>
                  )}
                </div>

                {/* Submit Button */}
                <div className="form-actions">
                  <button type="submit" className="btn btn-primary btn-submit">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="btn-icon">
                      <line x1="22" y1="2" x2="11" y2="13" />
                      <polygon points="22 2 15 22 11 13 2 9 22 2" />
                    </svg>
                    <span>Kirim Pesan</span>
                  </button>
                  <button type="button" onClick={handleReset} className="btn btn-secondary">
                    Bersihkan
                  </button>
                </div>
              </form>
            </div>
          )}
        </section>
      </div>
    </div>
  );
}

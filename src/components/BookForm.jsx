import { useState } from 'react';

export default function BookForm({ onAddBook, onCancel }) {
  const [formData, setFormData] = useState({
    title: '',
    author: '',
    year: '',
    description: '',
    image: '',
  });
  const [errors, setErrors] = useState({});

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const validate = () => {
    const nextErrors = {};
    if (!formData.title.trim()) {
      nextErrors.title = 'Judul buku wajib diisi.';
    }
    if (!formData.author.trim()) {
      nextErrors.author = 'Nama penulis wajib diisi.';
    }
    if (!String(formData.year).trim()) {
      nextErrors.year = 'Tahun terbit wajib diisi.';
    } else {
      const yearNum = Number(formData.year);
      const currentYear = new Date().getFullYear();
      if (Number.isNaN(yearNum) || !Number.isInteger(yearNum) || yearNum < 1900 || yearNum > currentYear + 5) {
        nextErrors.year = `Tahun terbit harus berupa angka valid antara 1900 - ${currentYear + 5}.`;
      }
    }
    setErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!validate()) return;

    onAddBook({
      id: Date.now(),
      title: formData.title.trim(),
      author: formData.author.trim(),
      year: parseInt(formData.year, 10),
      description: formData.description.trim() || 'Deskripsi belum tersedia untuk buku ini.',
      image:
        formData.image.trim() ||
        'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=600&q=80',
    });

    setFormData({ title: '', author: '', year: '', description: '', image: '' });
  };

  return (
    <div className="book-form-card">
      <div className="form-card-header">
        <div className="form-header-text">
          <span className="section-pill">Formulir Tambah Data</span>
          <h3 className="form-title">Tambah Buku Baru ke Katalog</h3>
          <p className="form-subtitle">
            Gunakan formulir ini untuk menambahkan koleksi buku referensi akademik baru.
          </p>
        </div>
        {onCancel && (
          <button
            type="button"
            className="btn-close-form"
            onClick={onCancel}
            aria-label="Tutup form"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        )}
      </div>

      <div className="form-notice">
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="notice-icon">
          <circle cx="12" cy="12" r="10" />
          <line x1="12" y1="16" x2="12" y2="12" />
          <line x1="12" y1="8" x2="12.01" y2="8" />
        </svg>
        <p>
          <strong>Catatan State React:</strong> Data buku pada halaman katalog publik ini disimpan dalam memori state React dan langsung tampil di katalog tanpa reload halaman.
        </p>
      </div>

      <form onSubmit={handleSubmit} noValidate className="book-form">
        <div className="form-grid">
          <div className="form-group form-col-span-2">
            <label htmlFor="book-title" className="form-label">
              Judul Buku <span className="required">*</span>
            </label>
            <input
              id="book-title"
              name="title"
              type="text"
              className={`form-input ${errors.title ? 'is-invalid' : ''}`}
              placeholder="Contoh: Belajar JavaScript Dasar"
              value={formData.title}
              onChange={handleChange}
            />
            {errors.title && <span className="form-error-msg">{errors.title}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="book-author" className="form-label">
              Nama Penulis <span className="required">*</span>
            </label>
            <input
              id="book-author"
              name="author"
              type="text"
              className={`form-input ${errors.author ? 'is-invalid' : ''}`}
              placeholder="Contoh: Zulfaqih Ashar Hasan"
              value={formData.author}
              onChange={handleChange}
            />
            {errors.author && <span className="form-error-msg">{errors.author}</span>}
          </div>

          <div className="form-group">
            <label htmlFor="book-year" className="form-label">
              Tahun Terbit <span className="required">*</span>
            </label>
            <input
              id="book-year"
              name="year"
              type="number"
              className={`form-input ${errors.year ? 'is-invalid' : ''}`}
              placeholder="Contoh: 2024"
              value={formData.year}
              onChange={handleChange}
              min="1900"
              max="2099"
            />
            {errors.year && <span className="form-error-msg">{errors.year}</span>}
          </div>

          <div className="form-group form-col-span-2">
            <label htmlFor="book-image" className="form-label">
              URL Gambar Sampul (Opsional)
            </label>
            <input
              id="book-image"
              name="image"
              type="url"
              className="form-input"
              placeholder="Contoh: https://images.unsplash.com/... (Kosongkan untuk sampul otomatis)"
              value={formData.image}
              onChange={handleChange}
            />
            <span className="form-hint">Jika dikosongkan, sistem akan menyediakan sampul fallback yang rapi.</span>
          </div>

          <div className="form-group form-col-span-2">
            <label htmlFor="book-description" className="form-label">
              Deskripsi Singkat Buku
            </label>
            <textarea
              id="book-description"
              name="description"
              rows="3"
              className="form-textarea"
              placeholder="Tuliskan ringkasan materi, fokus pembahasan, atau manfaat buku ini..."
              value={formData.description}
              onChange={handleChange}
            />
          </div>
        </div>

        <div className="form-actions">
          {onCancel && (
            <button type="button" className="btn btn-secondary" onClick={onCancel}>
              Batal
            </button>
          )}
          <button type="submit" className="btn btn-primary">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="btn-icon">
              <line x1="12" y1="5" x2="12" y2="19" />
              <line x1="5" y1="12" x2="19" y2="12" />
            </svg>
            <span>Simpan Buku Baru</span>
          </button>
        </div>
      </form>
    </div>
  );
}

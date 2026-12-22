export default function BookDetailModal({ book, onClose }) {
  if (!book) return null;

  return (
    <div
      className="modal-backdrop"
      onClick={onClose}
      role="dialog"
      aria-modal="true"
      aria-labelledby="modal-book-title"
    >
      <div className="modal-container" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-badge-wrapper">
            <span className="badge-pill">Informasi Buku</span>
            <span className="badge-id">ID #{book.id}</span>
          </div>
          <button
            type="button"
            className="modal-close-btn"
            onClick={onClose}
            aria-label="Tutup modal"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <line x1="18" y1="6" x2="6" y2="18" />
              <line x1="6" y1="6" x2="18" y2="18" />
            </svg>
          </button>
        </div>

        <div className="modal-body">
          <div className="modal-media-col">
            <img
              src={book.image}
              alt={book.title}
              className="modal-book-image"
              onError={(e) => {
                e.currentTarget.onerror = null;
                e.currentTarget.src =
                  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='300' viewBox='0 0 400 300' fill='%230f2744'><rect width='400' height='300' fill='%230f2744'/><text x='200' y='150' fill='%23e0f2fe' font-size='16' font-family='sans-serif' text-anchor='middle'>Sampul Tidak Tersedia</text></svg>";
              }}
            />
          </div>

          <div className="modal-info-col">
            <h2 id="modal-book-title" className="modal-book-title">
              {book.title}
            </h2>

            <div className="modal-meta-grid">
              <div className="meta-item">
                <span className="meta-label">Penulis</span>
                <span className="meta-value">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="meta-icon">
                    <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
                    <circle cx="12" cy="7" r="4" />
                  </svg>
                  {book.author}
                </span>
              </div>

              <div className="meta-item">
                <span className="meta-label">Tahun Terbit</span>
                <span className="meta-value">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="meta-icon">
                    <rect x="3" y="4" width="18" height="18" rx="2" ry="2" />
                    <line x1="16" y1="2" x2="16" y2="6" />
                    <line x1="8" y1="2" x2="8" y2="6" />
                    <line x1="3" y1="10" x2="21" y2="10" />
                  </svg>
                  {book.year}
                </span>
              </div>
            </div>

            <div className="modal-desc-box">
              <h4 className="desc-heading">Deskripsi / Sinopsis</h4>
              <p className="desc-text">{book.description}</p>
            </div>

            <div className="modal-callout">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="callout-icon">
                <circle cx="12" cy="12" r="10" />
                <line x1="12" y1="16" x2="12" y2="12" />
                <line x1="12" y1="8" x2="12.01" y2="8" />
              </svg>
              <span>Koleksi referensi digital terintegrasi Perpustakaan SIS Versi 2.0.</span>
            </div>
          </div>
        </div>

        <div className="modal-footer">
          <button type="button" className="btn btn-secondary" onClick={onClose}>
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
}

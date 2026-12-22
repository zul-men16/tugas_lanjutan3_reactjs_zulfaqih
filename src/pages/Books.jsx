import { useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import BookCard from '../components/BookCard';
import BookDetailModal from '../components/BookDetailModal';
import BookForm from '../components/BookForm';
import initialBooks from '../Utils/books';

export default function Books() {
  const outletContext = useOutletContext();
  const [localBooks, setLocalBooks] = useState(initialBooks);

  const books = outletContext?.books || localBooks;
  const setBooks = outletContext?.setBooks || setLocalBooks;

  const [showForm, setShowForm] = useState(false);
  const [selectedBook, setSelectedBook] = useState(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [toastMsg, setToastMsg] = useState('');

  const handleAddBook = (newBook) => {
    if (outletContext?.handleAddBook) {
      outletContext.handleAddBook(newBook);
    } else {
      setBooks((prev) => [newBook, ...prev]);
    }
    setShowForm(false);
    setToastMsg(`Buku "${newBook.title}" berhasil ditambahkan ke katalog!`);
    setTimeout(() => setToastMsg(''), 4000);
  };

  const filteredBooks = books.filter((book) => {
    const query = searchQuery.toLowerCase();
    return (
      book.title.toLowerCase().includes(query) ||
      book.author.toLowerCase().includes(query)
    );
  });

  return (
    <div className="page-container books-page">
      {toastMsg && (
        <div className="toast-notification" role="status" aria-live="polite">
          <div className="toast-icon">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
              <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
              <polyline points="22 4 12 14.01 9 11.01" />
            </svg>
          </div>
          <span className="toast-text">{toastMsg}</span>
          <button
            type="button"
            className="toast-close"
            onClick={() => setToastMsg('')}
            aria-label="Tutup notifikasi"
          >
            &times;
          </button>
        </div>
      )}

      <section className="books-hero-section">
        <div className="books-header-content">
          <div className="books-pill-badge">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="pill-icon">
              <path d="M4 19.5A2.5 2.5 0 0 1 6.5 17H20" />
              <path d="M6.5 2H20v20H6.5A2.5 2.5 0 0 1 4 19.5v-15A2.5 2.5 0 0 1 6.5 2z" />
            </svg>
            <span>Katalog Perpustakaan Digital</span>
          </div>
          <h1 className="books-page-title">Katalog Buku</h1>
          <p className="books-page-desc">
            Eksplorasi koleksi literatur akademik, buku teks pemrograman, rekayasa perangkat lunak, dan teknologi sistem informasi untuk mendukung kegiatan pembelajaran mahasiswa.
          </p>
        </div>

        <div className="books-action-bar">
          <div className="search-box-wrapper">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="search-icon">
              <circle cx="11" cy="11" r="8" />
              <line x1="21" y1="21" x2="16.65" y2="16.65" />
            </svg>
            <input
              type="text"
              className="search-input"
              placeholder="Cari buku berdasarkan judul atau penulis..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Cari buku"
            />
            {searchQuery && (
              <button
                type="button"
                className="search-clear-btn"
                onClick={() => setSearchQuery('')}
                aria-label="Bersihkan pencarian"
              >
                &times;
              </button>
            )}
          </div>

          <button
            type="button"
            className={`btn ${showForm ? 'btn-secondary' : 'btn-primary'} btn-toggle-form`}
            onClick={() => setShowForm((prev) => !prev)}
            aria-expanded={showForm}
          >
            {showForm ? (
              <>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="btn-icon">
                  <line x1="18" y1="6" x2="6" y2="18" />
                  <line x1="6" y1="6" x2="18" y2="18" />
                </svg>
                <span>Tutup Formulir</span>
              </>
            ) : (
              <>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="btn-icon">
                  <line x1="12" y1="5" x2="12" y2="19" />
                  <line x1="5" y1="12" x2="19" y2="12" />
                </svg>
                <span>Tambah Buku</span>
              </>
            )}
          </button>
        </div>
      </section>

      {showForm && (
        <section className="form-toggle-section">
          <BookForm onAddBook={handleAddBook} onCancel={() => setShowForm(false)} />
        </section>
      )}

      <section className="books-grid-section" aria-label="Daftar Buku">
        <div className="catalog-meta-info">
          <span className="catalog-count">
            Menampilkan <strong>{filteredBooks.length}</strong> dari{' '}
            <strong>{books.length}</strong> total buku
          </span>
          {searchQuery && (
            <span className="search-active-pill">
              Hasil pencarian: &ldquo;{searchQuery}&rdquo;
            </span>
          )}
        </div>

        {filteredBooks.length === 0 ? (
          <div className="empty-catalog-state">
            <div className="empty-state-icon">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                <circle cx="11" cy="11" r="8" />
                <line x1="21" y1="21" x2="16.65" y2="16.65" />
                <line x1="8" y1="11" x2="14" y2="11" />
              </svg>
            </div>
            <h3 className="empty-state-title">Buku Tidak Ditemukan</h3>
            <p className="empty-state-desc">
              Tidak ada buku yang cocok dengan kata kunci &ldquo;{searchQuery}&rdquo;. Silakan coba kata kunci lain atau tambahkan buku baru.
            </p>
            <button
              type="button"
              className="btn btn-outline"
              onClick={() => setSearchQuery('')}
            >
              Reset Pencarian
            </button>
          </div>
        ) : (
          <div className="books-grid">
            {filteredBooks.map((book) => (
              <BookCard
                key={book.id}
                book={book}
                onSelectDetail={(selected) => setSelectedBook(selected)}
              />
            ))}
          </div>
        )}
      </section>

      {selectedBook && (
        <BookDetailModal book={selectedBook} onClose={() => setSelectedBook(null)} />
      )}
    </div>
  );
}

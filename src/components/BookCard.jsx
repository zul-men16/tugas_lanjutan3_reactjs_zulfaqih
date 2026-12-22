import { useState } from 'react';

const FALLBACK_IMAGE =
  "data:image/svg+xml;utf8,<svg xmlns='http://www.w3.org/2000/svg' width='400' height='260' viewBox='0 0 400 260' fill='%230f2744'><rect width='400' height='260' fill='%230f2744'/><rect x='20' y='20' width='360' height='220' rx='8' fill='%231e3a8a'/><path d='M200 80v60M170 110h60' stroke='%2338bdf8' stroke-width='4' stroke-linecap='round'/><text x='200' y='180' fill='%23e0f2fe' font-size='18' font-family='sans-serif' font-weight='600' text-anchor='middle'>Sampul Buku SIS 2.0</text></svg>";

export default function BookCard({ book, onSelectDetail, compact = false }) {
  const [imgSrc, setImgSrc] = useState(book.image || FALLBACK_IMAGE);
  const [hasError, setHasError] = useState(false);

  const handleImageError = () => {
    if (!hasError) {
      setHasError(true);
      setImgSrc(FALLBACK_IMAGE);
    }
  };

  return (
    <article className={`book-card ${compact ? 'book-card-compact' : ''}`}>
      <div className="book-card-media">
        <img
          src={imgSrc}
          alt={`Sampul buku ${book.title}`}
          className="book-card-image"
          loading="lazy"
          onError={handleImageError}
        />
        <span className="book-card-year-badge">{book.year}</span>
      </div>

      <div className="book-card-content">
        <div className="book-card-header">
          <span className="book-card-category">Buku Referensi</span>
          <h3 className="book-card-title" title={book.title}>
            {book.title}
          </h3>
          <p className="book-card-author">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="author-icon">
              <path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2" />
              <circle cx="12" cy="7" r="4" />
            </svg>
            <span>{book.author}</span>
          </p>
        </div>

        {book.description && (
          <p className="book-card-description">{book.description}</p>
        )}

        <div className="book-card-footer">
          <button
            type="button"
            className="btn btn-outline-primary btn-sm w-100"
            onClick={() => onSelectDetail && onSelectDetail(book)}
          >
            <span>Lihat Detail</span>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="btn-icon">
              <path d="M1 12s4-8 11-8 11 8 11 8-4 8-11 8-11-8-11-8z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          </button>
        </div>
      </div>
    </article>
  );
}

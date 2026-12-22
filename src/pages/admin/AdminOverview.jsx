import { useCallback, useEffect, useState } from 'react';
import { Link, useOutletContext } from 'react-router-dom';
import {
  ArrowRight,
  BookOpen,
  CheckCircle2,
  Database,
  KeyRound,
  Plus,
  RefreshCw,
  Tags,
  Users,
} from 'lucide-react';
import { authorsApi, booksApi, extractApiError, genresApi } from '../../api/services';
import { useAuth } from '../../context/AuthContext';

export default function AdminOverview() {
  const { openLoginModal } = useOutletContext() || {};
  const { isAdmin, user } = useAuth();

  const [stats, setStats] = useState({ genres: 0, authors: 0, books: 0 });
  const [recentGenres, setRecentGenres] = useState([]);
  const [recentAuthors, setRecentAuthors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  const loadDashboard = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [genresRes, authorsRes, booksRes] = await Promise.all([
        genresApi.getAll(),
        authorsApi.getAll(),
        booksApi.getAll(),
      ]);

      const genresList = Array.isArray(genresRes?.data) ? genresRes.data : [];
      const authorsList = Array.isArray(authorsRes?.data) ? authorsRes.data : [];
      const booksList = Array.isArray(booksRes?.data) ? booksRes.data : [];

      setStats({
        genres: genresList.length,
        authors: authorsList.length,
        books: booksList.length,
      });
      setRecentGenres(genresList.slice(0, 4));
      setRecentAuthors(authorsList.slice(0, 4));
    } catch (err) {
      const parsed = extractApiError(err, 'Gagal memuat ringkasan data dari REST API.');
      setError(parsed.message);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadDashboard();
  }, [loadDashboard]);

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <span className="admin-eyebrow">Admin Dashboard</span>
          <h1 className="admin-page-title">Ringkasan Manajemen Pustaka</h1>
          <p className="admin-page-desc">
            Pantau dan kelola master data Genre dan Author yang terhubung dengan REST API Laravel Book Sales.
          </p>
        </div>

        <div className="admin-header-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={loadDashboard}
            disabled={loading}
          >
            <RefreshCw size={16} className={loading ? 'spin' : ''} />
            <span>Refresh Data</span>
          </button>
          {!isAdmin && openLoginModal && (
            <button type="button" className="btn btn-primary" onClick={openLoginModal}>
              <KeyRound size={16} />
              <span>Login Admin</span>
            </button>
          )}
        </div>
      </div>

      {!isAdmin && (
        <div className="admin-banner-notice">
          <div className="admin-banner-icon">
            <KeyRound size={20} />
          </div>
          <div className="admin-banner-content">
            <strong>Autentikasi Diperlukan untuk Kelola Data (POST, PUT, DELETE):</strong> Endpoint{' '}
            <code>GET /api/genres</code> dan <code>GET /api/authors</code> bersifat publik, sedangkan{' '}
            <code>POST</code>, <code>PUT</code>, dan <code>DELETE</code> dilindungi middleware{' '}
            <code>auth:sanctum</code> &amp; role <code>admin</code>. Silakan login sebagai Admin untuk
            menambah, mengubah, atau menghapus data Genre dan Author.
          </div>
          {openLoginModal && (
            <button type="button" className="btn btn-primary btn-sm" onClick={openLoginModal}>
              Login Sekarang
            </button>
          )}
        </div>
      )}

      {error && (
        <div className="admin-alert admin-alert-danger" role="alert">
          <Database size={18} />
          <div>
            <strong>Koneksi API Bermasalah:</strong> {error}
          </div>
        </div>
      )}

      <div className="admin-stats-grid">
        <div className="admin-stat-card">
          <div className="admin-stat-icon blue">
            <Tags size={22} />
          </div>
          <div className="admin-stat-body">
            <span className="admin-stat-label">Total Genre</span>
            <strong className="admin-stat-value">{loading ? '...' : stats.genres}</strong>
            <Link to="/admin/genres" className="admin-stat-link">
              Kelola Genre <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon indigo">
            <Users size={22} />
          </div>
          <div className="admin-stat-body">
            <span className="admin-stat-label">Total Author</span>
            <strong className="admin-stat-value">{loading ? '...' : stats.authors}</strong>
            <Link to="/admin/authors" className="admin-stat-link">
              Kelola Author <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className="admin-stat-icon emerald">
            <BookOpen size={22} />
          </div>
          <div className="admin-stat-body">
            <span className="admin-stat-label">Total Buku (API)</span>
            <strong className="admin-stat-value">{loading ? '...' : stats.books}</strong>
            <Link to="/books" className="admin-stat-link">
              Lihat Katalog <ArrowRight size={14} />
            </Link>
          </div>
        </div>

        <div className="admin-stat-card">
          <div className={`admin-stat-icon ${isAdmin ? 'emerald' : 'amber'}`}>
            <CheckCircle2 size={22} />
          </div>
          <div className="admin-stat-body">
            <span className="admin-stat-label">Status Sesi</span>
            <strong className="admin-stat-value-sm">
              {isAdmin ? `Admin (${user?.name})` : 'Read-Only'}
            </strong>
            <span className="admin-stat-hint">
              {isAdmin ? 'Siap melakukan CRUD penuh' : 'Login Admin untuk Create, Edit & Delete'}
            </span>
          </div>
        </div>
      </div>

      <div className="admin-overview-grid">
        <section className="admin-panel-card">
          <div className="admin-panel-header">
            <div>
              <h2 className="admin-panel-title">Daftar Genre Terbaru</h2>
              <p className="admin-panel-sub">Kategori literatur dari endpoint GET /api/genres</p>
            </div>
            <Link to="/admin/genres" className="btn btn-primary btn-sm">
              <Plus size={15} />
              <span>Buka Genre</span>
            </Link>
          </div>

          {loading ? (
            <p className="admin-muted-note">Memuat daftar genre...</p>
          ) : recentGenres.length === 0 ? (
            <p className="admin-muted-note">Belum ada data genre tersedia.</p>
          ) : (
            <ul className="admin-preview-list">
              {recentGenres.map((genre) => (
                <li key={genre.id} className="admin-preview-item">
                  <div>
                    <strong className="admin-preview-name">{genre.name}</strong>
                    <p className="admin-preview-desc">
                      {genre.description || 'Tidak ada deskripsi'}
                    </p>
                  </div>
                  <span className="admin-id-chip">#{genre.id}</span>
                </li>
              ))}
            </ul>
          )}
        </section>

        <section className="admin-panel-card">
          <div className="admin-panel-header">
            <div>
              <h2 className="admin-panel-title">Daftar Author Terbaru</h2>
              <p className="admin-panel-sub">Data penulis dari endpoint GET /api/authors</p>
            </div>
            <Link to="/admin/authors" className="btn btn-primary btn-sm">
              <Plus size={15} />
              <span>Buka Author</span>
            </Link>
          </div>

          {loading ? (
            <p className="admin-muted-note">Memuat daftar author...</p>
          ) : recentAuthors.length === 0 ? (
            <p className="admin-muted-note">Belum ada data author tersedia.</p>
          ) : (
            <ul className="admin-preview-list">
              {recentAuthors.map((author) => (
                <li key={author.id} className="admin-preview-item">
                  <div>
                    <strong className="admin-preview-name">{author.name}</strong>
                    <p className="admin-preview-desc">
                      {author.country ? `${author.country} — ` : ''}
                      {author.bio || 'Belum ada biografi'}
                    </p>
                  </div>
                  <span className="admin-id-chip">#{author.id}</span>
                </li>
              ))}
            </ul>
          )}
        </section>
      </div>
    </div>
  );
}

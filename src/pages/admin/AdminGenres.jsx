import { useCallback, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import {
  AlertCircle,
  Loader2,
  Plus,
  RefreshCw,
  Save,
  Search,
  Tags,
  X,
} from 'lucide-react';
import { extractApiError, genresApi } from '../../api/services';
import AdminAuthWarning from '../../components/admin/AdminAuthWarning';
import AdminDeleteDialog from '../../components/admin/AdminDeleteDialog';
import AdminModal from '../../components/admin/AdminModal';
import AdminPagination from '../../components/admin/AdminPagination';
import AdminRowActions from '../../components/admin/AdminRowActions';
import {
  AdminEmptyState,
  AdminErrorState,
  AdminLoadingState,
} from '../../components/admin/ResourceState';
import { useAuth } from '../../context/AuthContext';
import { useToast } from '../../context/ToastContext';
import useAdminResource from '../../hooks/useAdminResource';
import { formatDate } from '../../Utils/formatters';

const INITIAL_FORM = { name: '', description: '' };

export default function AdminGenres() {
  const { openLoginModal } = useOutletContext() || {};
  const { isAdmin } = useAuth();
  const { showToast } = useToast();

  const filterGenre = useCallback((genre, query) => {
    const nameMatch = (genre.name || '').toLowerCase().includes(query);
    const descMatch = (genre.description || '').toLowerCase().includes(query);
    return nameMatch || descMatch;
  }, []);

  const {
    items: genres,
    filteredItems,
    paginatedItems,
    loading,
    error,
    searchQuery,
    setSearchQuery,
    currentPage,
    setCurrentPage,
    pageSize,
    reload,
    prependItem,
    updateItem,
    removeItem,
  } = useAdminResource({
    fetcher: genresApi.getAll,
    filterFn: filterGenre,
    pageSize: 6,
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [editingGenre, setEditingGenre] = useState(null);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [formErrors, setFormErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [deletingGenre, setDeletingGenre] = useState(null);
  const [deleteError, setDeleteError] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const isEditMode = Boolean(editingGenre);

  const openCreateModal = () => {
    setEditingGenre(null);
    setFormData(INITIAL_FORM);
    setFormErrors({});
    setSubmitError('');
    setModalOpen(true);
  };

  const openEditModal = (genre) => {
    setEditingGenre(genre);
    setFormData({
      name: genre.name || '',
      description: genre.description || '',
    });
    setFormErrors({});
    setSubmitError('');
    setModalOpen(true);
  };

  const closeFormModal = () => {
    if (isSubmitting) return;
    setModalOpen(false);
    setEditingGenre(null);
  };

  const openDeleteDialog = (genre) => {
    setDeletingGenre(genre);
    setDeleteError('');
  };

  const closeDeleteDialog = () => {
    if (isDeleting) return;
    setDeletingGenre(null);
    setDeleteError('');
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (formErrors[name]) {
      setFormErrors((prev) => ({ ...prev, [name]: '' }));
    }
    if (submitError) setSubmitError('');
  };

  const validate = () => {
    const nextErrors = {};
    const trimmedName = formData.name.trim();

    if (!trimmedName) {
      nextErrors.name = 'Nama genre wajib diisi dan tidak boleh kosong.';
    } else if (trimmedName.length > 255) {
      nextErrors.name = 'Nama genre maksimal 255 karakter.';
    }

    setFormErrors(nextErrors);
    return Object.keys(nextErrors).length === 0;
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!validate()) return;

    setIsSubmitting(true);
    setSubmitError('');
    try {
      const payload = {
        name: formData.name.trim(),
        description: formData.description.trim() || null,
      };

      if (isEditMode) {
        const res = await genresApi.update(editingGenre.id, payload);
        if (res?.data) {
          updateItem(res.data);
        } else {
          await reload();
        }
        showToast(`Genre "${payload.name}" berhasil diperbarui.`, 'success');
      } else {
        const res = await genresApi.create(payload);
        if (res?.data) {
          prependItem(res.data);
        } else {
          await reload();
        }
        showToast(`Genre "${payload.name}" berhasil ditambahkan.`, 'success');
      }

      setModalOpen(false);
      setEditingGenre(null);
      setFormData(INITIAL_FORM);
    } catch (err) {
      const parsed = extractApiError(
        err,
        isEditMode ? 'Gagal memperbarui data genre.' : 'Gagal menyimpan data genre.',
      );
      setSubmitError(parsed.message);
      if (Object.keys(parsed.fieldErrors).length > 0) {
        setFormErrors((prev) => ({ ...prev, ...parsed.fieldErrors }));
      }
      showToast(parsed.message, 'error');
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleConfirmDelete = async () => {
    if (!deletingGenre) return;

    setIsDeleting(true);
    setDeleteError('');
    try {
      await genresApi.remove(deletingGenre.id);
      removeItem(deletingGenre.id);
      showToast(`Genre "${deletingGenre.name}" berhasil dihapus.`, 'success');
      setDeletingGenre(null);
    } catch (err) {
      const parsed = extractApiError(err, 'Gagal menghapus data genre.');
      setDeleteError(parsed.message);
      showToast(parsed.message, 'error');
      if (parsed.status === 404) {
        removeItem(deletingGenre.id);
      }
    } finally {
      setIsDeleting(false);
    }
  };

  return (
    <div className="admin-page">
      <div className="admin-page-header">
        <div>
          <span className="admin-eyebrow">Master Data</span>
          <h1 className="admin-page-title">Data Genre</h1>
          <p className="admin-page-desc">
            Kelola daftar kategori atau genre buku yang tersedia di database sistem Book Sales.
          </p>
        </div>

        <div className="admin-header-actions">
          <button
            type="button"
            className="btn btn-secondary"
            onClick={reload}
            disabled={loading}
          >
            <RefreshCw size={16} className={loading ? 'spin' : ''} />
            <span>Muat Ulang</span>
          </button>
          <button
            type="button"
            className="btn btn-accent"
            onClick={openCreateModal}
          >
            <Plus size={18} />
            <span>Tambah Genre</span>
          </button>
        </div>
      </div>

      <div className="admin-panel-card">
        <div className="admin-toolbar">
          <div className="admin-search-box">
            <Search size={17} className="admin-search-icon" />
            <input
              type="text"
              className="admin-search-input"
              placeholder="Cari genre berdasarkan nama atau deskripsi..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Cari data genre"
            />
            {searchQuery && (
              <button
                type="button"
                className="admin-search-clear"
                onClick={() => setSearchQuery('')}
                aria-label="Hapus kata kunci pencarian"
              >
                <X size={15} />
              </button>
            )}
          </div>

          <div className="admin-toolbar-meta">
            <span className="admin-count-pill">
              Total: <strong>{filteredItems.length}</strong>
              {searchQuery ? ` dari ${genres.length}` : ''} genre
            </span>
          </div>
        </div>

        {loading ? (
          <AdminLoadingState label="Mengambil daftar genre dari GET /api/genres..." />
        ) : error ? (
          <AdminErrorState
            title="Gagal Memuat Data Genre"
            message={error}
            onRetry={reload}
          />
        ) : genres.length === 0 ? (
          <AdminEmptyState
            icon={<Tags size={32} />}
            title="Belum Ada Data Genre"
            description="Tabel genre pada backend masih kosong. Klik tombol Tambah Genre untuk membuat kategori pertama."
            actionLabel="Tambah Genre"
            onAction={openCreateModal}
          />
        ) : filteredItems.length === 0 ? (
          <AdminEmptyState
            icon={<Search size={32} />}
            title="Genre Tidak Ditemukan"
            description={`Tidak ada genre yang cocok dengan pencarian "${searchQuery}".`}
            actionLabel="Reset Pencarian"
            onAction={() => setSearchQuery('')}
          />
        ) : (
          <>
            <div className="admin-table-responsive">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th style={{ width: '72px' }}>ID</th>
                    <th style={{ width: '230px' }}>Nama Genre</th>
                    <th>Deskripsi</th>
                    <th style={{ width: '140px' }}>Dibuat</th>
                    <th style={{ width: '175px' }} className="admin-th-actions">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedItems.map((genre) => (
                    <tr key={genre.id}>
                      <td>
                        <span className="admin-id-chip">#{genre.id}</span>
                      </td>
                      <td>
                        <div className="admin-cell-primary">
                          <span className="admin-genre-dot" aria-hidden="true" />
                          <span>{genre.name}</span>
                        </div>
                      </td>
                      <td className="admin-cell-muted">
                        {genre.description || (
                          <span className="admin-empty-cell">Tidak ada deskripsi</span>
                        )}
                      </td>
                      <td className="admin-cell-date">{formatDate(genre.created_at)}</td>
                      <td>
                        <AdminRowActions
                          itemName={`genre ${genre.name}`}
                          onEdit={() => openEditModal(genre)}
                          onDelete={() => openDeleteDialog(genre)}
                        />
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            <AdminPagination
              currentPage={currentPage}
              totalItems={filteredItems.length}
              pageSize={pageSize}
              onPageChange={setCurrentPage}
            />
          </>
        )}
      </div>

      <AdminModal
        isOpen={modalOpen}
        onClose={closeFormModal}
        badge={
          isEditMode
            ? `Update Genre • PUT /api/genres/${editingGenre.id}`
            : 'Create Genre • POST /api/genres'
        }
        title={isEditMode ? 'Edit Data Genre' : 'Tambah Genre Baru'}
        subtitle={
          isEditMode
            ? `Perbarui informasi genre #${editingGenre.id} pada database REST API.`
            : 'Isi informasi genre buku yang akan disimpan ke database REST API.'
        }
      >
        <AdminAuthWarning
          isAdmin={isAdmin}
          openLoginModal={openLoginModal}
          onBeforeLogin={() => {
            setModalOpen(false);
            setEditingGenre(null);
          }}
          actionText={isEditMode ? 'Pembaruan data' : 'Penyimpanan data'}
        />

        {submitError && (
          <div className="admin-alert admin-alert-danger" role="alert">
            <AlertCircle size={18} />
            <span>{submitError}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} noValidate className="admin-form">
          <div className="admin-form-group">
            <label htmlFor="genre-name" className="admin-form-label">
              Nama Genre <span className="required">*</span>
            </label>
            <input
              id="genre-name"
              name="name"
              type="text"
              className={`admin-form-input ${formErrors.name ? 'is-invalid' : ''}`}
              placeholder="Contoh: Teknologi, Sains Fiksi, Biografi"
              value={formData.name}
              onChange={handleChange}
              maxLength={255}
              disabled={isSubmitting}
              autoFocus
            />
            {formErrors.name && (
              <span className="admin-form-error">{formErrors.name}</span>
            )}
          </div>

          <div className="admin-form-group">
            <label htmlFor="genre-description" className="admin-form-label">
              Deskripsi Genre
            </label>
            <textarea
              id="genre-description"
              name="description"
              rows="4"
              className={`admin-form-textarea ${formErrors.description ? 'is-invalid' : ''}`}
              placeholder="Tuliskan penjelasan singkat mengenai genre buku ini (opsional)..."
              value={formData.description}
              onChange={handleChange}
              disabled={isSubmitting}
            />
            {formErrors.description && (
              <span className="admin-form-error">{formErrors.description}</span>
            )}
          </div>

          <div className="admin-form-actions">
            <button
              type="button"
              className="btn btn-secondary"
              onClick={closeFormModal}
              disabled={isSubmitting}
            >
              Batal
            </button>
            <button
              type="submit"
              className="btn btn-accent"
              disabled={isSubmitting}
            >
              {isSubmitting ? (
                <>
                  <Loader2 size={17} className="spin" />
                  <span>{isEditMode ? 'Menyimpan Perubahan...' : 'Menyimpan...'}</span>
                </>
              ) : isEditMode ? (
                <>
                  <Save size={17} />
                  <span>Simpan Perubahan</span>
                </>
              ) : (
                <>
                  <Plus size={17} />
                  <span>Simpan</span>
                </>
              )}
            </button>
          </div>
        </form>
      </AdminModal>

      <AdminDeleteDialog
        isOpen={Boolean(deletingGenre)}
        onClose={closeDeleteDialog}
        onConfirm={handleConfirmDelete}
        isDeleting={isDeleting}
        badge={deletingGenre ? `Delete Genre • DELETE /api/genres/${deletingGenre.id}` : ''}
        title="Konfirmasi Hapus Genre"
        description={
          deletingGenre
            ? `Apakah Anda yakin ingin menghapus genre "${deletingGenre.name}"?`
            : ''
        }
        warningNote="Buku yang menggunakan genre ini tetap tersimpan namun relasi genrenya akan dikosongkan."
        details={
          deletingGenre
            ? [
                { label: 'ID Genre', value: `#${deletingGenre.id}` },
                { label: 'Nama Genre', value: deletingGenre.name },
                {
                  label: 'Deskripsi',
                  value: deletingGenre.description || 'Tidak ada deskripsi',
                },
              ]
            : []
        }
        errorMessage={deleteError}
        isAdmin={isAdmin}
        openLoginModal={openLoginModal}
        confirmLabel="Hapus Genre"
      />
    </div>
  );
}

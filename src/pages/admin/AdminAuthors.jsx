import { useCallback, useState } from 'react';
import { useOutletContext } from 'react-router-dom';
import {
  AlertCircle,
  Globe,
  Loader2,
  Plus,
  RefreshCw,
  Save,
  Search,
  Users,
  X,
} from 'lucide-react';
import { authorsApi, extractApiError } from '../../api/services';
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
import { formatDate, getInitials } from '../../Utils/formatters';

const INITIAL_FORM = { name: '', country: '', bio: '' };

export default function AdminAuthors() {
  const { openLoginModal } = useOutletContext() || {};
  const { isAdmin } = useAuth();
  const { showToast } = useToast();

  const filterAuthor = useCallback((author, query) => {
    const nameMatch = (author.name || '').toLowerCase().includes(query);
    const countryMatch = (author.country || '').toLowerCase().includes(query);
    const bioMatch = (author.bio || '').toLowerCase().includes(query);
    return nameMatch || countryMatch || bioMatch;
  }, []);

  const {
    items: authors,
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
    fetcher: authorsApi.getAll,
    filterFn: filterAuthor,
    pageSize: 6,
  });

  const [modalOpen, setModalOpen] = useState(false);
  const [editingAuthor, setEditingAuthor] = useState(null);
  const [formData, setFormData] = useState(INITIAL_FORM);
  const [formErrors, setFormErrors] = useState({});
  const [submitError, setSubmitError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);

  const [deletingAuthor, setDeletingAuthor] = useState(null);
  const [deleteError, setDeleteError] = useState('');
  const [isDeleting, setIsDeleting] = useState(false);

  const isEditMode = Boolean(editingAuthor);

  const openCreateModal = () => {
    setEditingAuthor(null);
    setFormData(INITIAL_FORM);
    setFormErrors({});
    setSubmitError('');
    setModalOpen(true);
  };

  const openEditModal = (author) => {
    setEditingAuthor(author);
    setFormData({
      name: author.name || '',
      country: author.country || '',
      bio: author.bio || '',
    });
    setFormErrors({});
    setSubmitError('');
    setModalOpen(true);
  };

  const closeFormModal = () => {
    if (isSubmitting) return;
    setModalOpen(false);
    setEditingAuthor(null);
  };

  const openDeleteDialog = (author) => {
    setDeletingAuthor(author);
    setDeleteError('');
  };

  const closeDeleteDialog = () => {
    if (isDeleting) return;
    setDeletingAuthor(null);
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
    const trimmedCountry = formData.country.trim();

    if (!trimmedName) {
      nextErrors.name = 'Nama author wajib diisi dan tidak boleh kosong.';
    } else if (trimmedName.length > 255) {
      nextErrors.name = 'Nama author maksimal 255 karakter.';
    }

    if (trimmedCountry.length > 100) {
      nextErrors.country = 'Nama negara maksimal 100 karakter.';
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
        country: formData.country.trim() || null,
        bio: formData.bio.trim() || null,
      };

      if (isEditMode) {
        const res = await authorsApi.update(editingAuthor.id, payload);
        if (res?.data) {
          updateItem(res.data);
        } else {
          await reload();
        }
        showToast(`Author "${payload.name}" berhasil diperbarui.`, 'success');
      } else {
        const res = await authorsApi.create(payload);
        if (res?.data) {
          prependItem(res.data);
        } else {
          await reload();
        }
        showToast(`Author "${payload.name}" berhasil ditambahkan.`, 'success');
      }

      setModalOpen(false);
      setEditingAuthor(null);
      setFormData(INITIAL_FORM);
    } catch (err) {
      const parsed = extractApiError(
        err,
        isEditMode ? 'Gagal memperbarui data author.' : 'Gagal menyimpan data author.',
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
    if (!deletingAuthor) return;

    setIsDeleting(true);
    setDeleteError('');
    try {
      await authorsApi.remove(deletingAuthor.id);
      removeItem(deletingAuthor.id);
      showToast(`Author "${deletingAuthor.name}" berhasil dihapus.`, 'success');
      setDeletingAuthor(null);
    } catch (err) {
      const parsed = extractApiError(err, 'Gagal menghapus data author.');
      setDeleteError(parsed.message);
      showToast(parsed.message, 'error');
      if (parsed.status === 404) {
        removeItem(deletingAuthor.id);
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
          <h1 className="admin-page-title">Data Author</h1>
          <p className="admin-page-desc">
            Kelola daftar penulis (author) beserta asal negara dan biografi singkat pada database Book Sales.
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
            <span>Tambah Author</span>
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
              placeholder="Cari author berdasarkan nama, negara, atau biografi..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              aria-label="Cari data author"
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
              {searchQuery ? ` dari ${authors.length}` : ''} author
            </span>
          </div>
        </div>

        {loading ? (
          <AdminLoadingState label="Mengambil daftar author dari GET /api/authors..." />
        ) : error ? (
          <AdminErrorState
            title="Gagal Memuat Data Author"
            message={error}
            onRetry={reload}
          />
        ) : authors.length === 0 ? (
          <AdminEmptyState
            icon={<Users size={32} />}
            title="Belum Ada Data Author"
            description="Tabel author pada backend masih kosong. Klik tombol Tambah Author untuk menambahkan penulis baru."
            actionLabel="Tambah Author"
            onAction={openCreateModal}
          />
        ) : filteredItems.length === 0 ? (
          <AdminEmptyState
            icon={<Search size={32} />}
            title="Author Tidak Ditemukan"
            description={`Tidak ada author yang cocok dengan pencarian "${searchQuery}".`}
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
                    <th style={{ width: '230px' }}>Nama Author</th>
                    <th style={{ width: '160px' }}>Negara</th>
                    <th>Biografi</th>
                    <th style={{ width: '130px' }}>Dibuat</th>
                    <th style={{ width: '175px' }} className="admin-th-actions">
                      Aksi
                    </th>
                  </tr>
                </thead>
                <tbody>
                  {paginatedItems.map((author) => (
                    <tr key={author.id}>
                      <td>
                        <span className="admin-id-chip">#{author.id}</span>
                      </td>
                      <td>
                        <div className="admin-cell-primary">
                          <span className="admin-author-avatar" aria-hidden="true">
                            {getInitials(author.name)}
                          </span>
                          <span>{author.name}</span>
                        </div>
                      </td>
                      <td>
                        {author.country ? (
                          <span className="admin-country-badge">
                            <Globe size={13} />
                            <span>{author.country}</span>
                          </span>
                        ) : (
                          <span className="admin-empty-cell">-</span>
                        )}
                      </td>
                      <td className="admin-cell-muted">
                        {author.bio || (
                          <span className="admin-empty-cell">Belum ada biografi</span>
                        )}
                      </td>
                      <td className="admin-cell-date">{formatDate(author.created_at)}</td>
                      <td>
                        <AdminRowActions
                          itemName={`author ${author.name}`}
                          onEdit={() => openEditModal(author)}
                          onDelete={() => openDeleteDialog(author)}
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
            ? `Update Author • PUT /api/authors/${editingAuthor.id}`
            : 'Create Author • POST /api/authors'
        }
        title={isEditMode ? 'Edit Data Author' : 'Tambah Author Baru'}
        subtitle={
          isEditMode
            ? `Perbarui informasi penulis #${editingAuthor.id} pada database REST API.`
            : 'Masukkan profil penulis baru untuk disimpan ke database REST API.'
        }
      >
        <AdminAuthWarning
          isAdmin={isAdmin}
          openLoginModal={openLoginModal}
          onBeforeLogin={() => {
            setModalOpen(false);
            setEditingAuthor(null);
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
            <label htmlFor="author-name" className="admin-form-label">
              Nama Author <span className="required">*</span>
            </label>
            <input
              id="author-name"
              name="name"
              type="text"
              className={`admin-form-input ${formErrors.name ? 'is-invalid' : ''}`}
              placeholder="Contoh: Pramoedya Ananta Toer"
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
            <label htmlFor="author-country" className="admin-form-label">
              Negara Asal
            </label>
            <input
              id="author-country"
              name="country"
              type="text"
              className={`admin-form-input ${formErrors.country ? 'is-invalid' : ''}`}
              placeholder="Contoh: Indonesia (opsional)"
              value={formData.country}
              onChange={handleChange}
              maxLength={100}
              disabled={isSubmitting}
            />
            {formErrors.country && (
              <span className="admin-form-error">{formErrors.country}</span>
            )}
          </div>

          <div className="admin-form-group">
            <label htmlFor="author-bio" className="admin-form-label">
              Biografi Singkat
            </label>
            <textarea
              id="author-bio"
              name="bio"
              rows="4"
              className={`admin-form-textarea ${formErrors.bio ? 'is-invalid' : ''}`}
              placeholder="Tuliskan latar belakang atau karya terkenal dari author ini (opsional)..."
              value={formData.bio}
              onChange={handleChange}
              disabled={isSubmitting}
            />
            {formErrors.bio && (
              <span className="admin-form-error">{formErrors.bio}</span>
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
        isOpen={Boolean(deletingAuthor)}
        onClose={closeDeleteDialog}
        onConfirm={handleConfirmDelete}
        isDeleting={isDeleting}
        badge={deletingAuthor ? `Delete Author • DELETE /api/authors/${deletingAuthor.id}` : ''}
        title="Konfirmasi Hapus Author"
        description={
          deletingAuthor
            ? `Apakah Anda yakin ingin menghapus author "${deletingAuthor.name}"?`
            : ''
        }
        warningNote="Buku yang terhubung langsung dengan author ini juga dapat ikut terhapus sesuai relasi database."
        details={
          deletingAuthor
            ? [
                { label: 'ID Author', value: `#${deletingAuthor.id}` },
                { label: 'Nama Author', value: deletingAuthor.name },
                { label: 'Negara', value: deletingAuthor.country || '-' },
                {
                  label: 'Biografi',
                  value: deletingAuthor.bio || 'Belum ada biografi',
                },
              ]
            : []
        }
        errorMessage={deleteError}
        isAdmin={isAdmin}
        openLoginModal={openLoginModal}
        confirmLabel="Hapus Author"
      />
    </div>
  );
}

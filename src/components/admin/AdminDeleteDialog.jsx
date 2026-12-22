import { AlertCircle, AlertTriangle, Loader2, Trash2 } from 'lucide-react';
import AdminAuthWarning from './AdminAuthWarning';
import AdminModal from './AdminModal';

/**
 * Dialog konfirmasi penghapusan data yang menampilkan ringkasan item sebelum aksi DELETE dijalankan.
 */
export default function AdminDeleteDialog({
  isOpen,
  onClose,
  onConfirm,
  isDeleting,
  badge,
  title,
  description,
  warningNote,
  details = [],
  errorMessage = '',
  isAdmin,
  openLoginModal,
  confirmLabel = 'Ya, Hapus',
}) {
  return (
    <AdminModal
      isOpen={isOpen}
      onClose={onClose}
      badge={badge}
      title={title}
      subtitle="Tindakan ini bersifat permanen dan akan menghapus data dari database."
      maxWidth={500}
    >
      <AdminAuthWarning
        isAdmin={isAdmin}
        openLoginModal={openLoginModal}
        onBeforeLogin={onClose}
        actionText="Penghapusan data"
      />

      {errorMessage && (
        <div className="admin-alert admin-alert-danger" role="alert">
          <AlertCircle size={18} />
          <span>{errorMessage}</span>
        </div>
      )}

      <div className="admin-delete-banner">
        <div className="admin-delete-banner-icon">
          <AlertTriangle size={22} />
        </div>
        <div className="admin-delete-banner-text">
          <p>{description}</p>
          {warningNote && <p className="admin-delete-warning-note">{warningNote}</p>}
        </div>
      </div>

      {details.length > 0 && (
        <dl className="admin-delete-summary">
          {details.map((detail) => (
            <div key={detail.label} className="admin-delete-summary-row">
              <dt>{detail.label}</dt>
              <dd>{detail.value}</dd>
            </div>
          ))}
        </dl>
      )}

      <div className="admin-form-actions">
        <button
          type="button"
          className="btn btn-secondary"
          onClick={onClose}
          disabled={isDeleting}
        >
          Batal
        </button>
        <button
          type="button"
          className="btn btn-danger"
          onClick={onConfirm}
          disabled={isDeleting}
        >
          {isDeleting ? (
            <>
              <Loader2 size={17} className="spin" />
              <span>Menghapus...</span>
            </>
          ) : (
            <>
              <Trash2 size={17} />
              <span>{confirmLabel}</span>
            </>
          )}
        </button>
      </div>
    </AdminModal>
  );
}

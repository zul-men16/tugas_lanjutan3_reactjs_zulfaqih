import { AlertCircle } from 'lucide-react';

/**
 * Menampilkan peringatan ketika pengguna belum login sebagai Admin pada modal aksi (Create/Update/Delete).
 */
export default function AdminAuthWarning({ isAdmin, openLoginModal, onBeforeLogin, actionText = 'Perubahan data' }) {
  if (isAdmin) return null;

  return (
    <div className="admin-alert admin-alert-warning" role="alert">
      <AlertCircle size={18} />
      <div className="admin-alert-inline">
        <span>
          Anda belum login sebagai Admin. {actionText} ke server membutuhkan token Admin.
        </span>
        {openLoginModal && (
          <button
            type="button"
            className="btn-link-inline"
            onClick={() => {
              onBeforeLogin?.();
              openLoginModal();
            }}
          >
            Login Admin
          </button>
        )}
      </div>
    </div>
  );
}

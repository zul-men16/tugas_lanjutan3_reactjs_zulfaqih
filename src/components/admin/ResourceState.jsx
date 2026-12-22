import { AlertTriangle, Inbox, Loader2, RefreshCw } from 'lucide-react';

export function AdminLoadingState({ label = 'Memuat data dari server...' }) {
  return (
    <div className="admin-state-box" role="status" aria-live="polite">
      <div className="admin-state-icon loading">
        <Loader2 size={32} className="spin" />
      </div>
      <h3 className="admin-state-title">Sedang Memuat Data</h3>
      <p className="admin-state-desc">{label}</p>
    </div>
  );
}

export function AdminErrorState({
  title = 'Gagal Memuat Data',
  message,
  onRetry,
}) {
  return (
    <div className="admin-state-box is-error" role="alert">
      <div className="admin-state-icon error">
        <AlertTriangle size={32} />
      </div>
      <h3 className="admin-state-title">{title}</h3>
      <p className="admin-state-desc">{message}</p>
      {onRetry && (
        <button type="button" className="btn btn-primary" onClick={onRetry}>
          <RefreshCw size={16} />
          <span>Coba Muat Ulang</span>
        </button>
      )}
    </div>
  );
}

export function AdminEmptyState({
  title = 'Belum Ada Data',
  description = 'Data masih kosong. Tambahkan data baru untuk mulai mengelola.',
  actionLabel,
  onAction,
  icon,
}) {
  return (
    <div className="admin-state-box">
      <div className="admin-state-icon empty">{icon || <Inbox size={32} />}</div>
      <h3 className="admin-state-title">{title}</h3>
      <p className="admin-state-desc">{description}</p>
      {actionLabel && onAction && (
        <button type="button" className="btn btn-primary" onClick={onAction}>
          <span>{actionLabel}</span>
        </button>
      )}
    </div>
  );
}

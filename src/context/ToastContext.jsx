import { createContext, useCallback, useContext, useState } from 'react';
import { AlertCircle, CheckCircle2, Info, X } from 'lucide-react';

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toasts, setToasts] = useState([]);

  const dismissToast = useCallback((id) => {
    setToasts((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const showToast = useCallback(
    (message, type = 'success', duration = 4500) => {
      const id = `${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
      setToasts((prev) => [...prev, { id, message, type }]);
      if (duration > 0) {
        setTimeout(() => {
          dismissToast(id);
        }, duration);
      }
    },
    [dismissToast],
  );

  const renderIcon = (type) => {
    if (type === 'error') return <AlertCircle size={19} />;
    if (type === 'info') return <Info size={19} />;
    return <CheckCircle2 size={19} />;
  };

  return (
    <ToastContext.Provider value={{ showToast, dismissToast }}>
      {children}
      {toasts.length > 0 && (
        <div className="admin-toast-stack" role="region" aria-label="Notifikasi">
          {toasts.map((toast) => (
            <div
              key={toast.id}
              className={`admin-toast admin-toast-${toast.type}`}
              role="status"
              aria-live="polite"
            >
              <span className="admin-toast-icon">{renderIcon(toast.type)}</span>
              <span className="admin-toast-message">{toast.message}</span>
              <button
                type="button"
                className="admin-toast-close"
                onClick={() => dismissToast(toast.id)}
                aria-label="Tutup notifikasi"
              >
                <X size={16} />
              </button>
            </div>
          ))}
        </div>
      )}
    </ToastContext.Provider>
  );
}

export function useToast() {
  const ctx = useContext(ToastContext);
  if (!ctx) {
    throw new Error('useToast harus digunakan di dalam ToastProvider.');
  }
  return ctx;
}

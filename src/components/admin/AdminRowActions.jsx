import { Pencil, Trash2 } from 'lucide-react';

/**
 * Tombol aksi Edit dan Delete yang konsisten pada setiap baris tabel Admin.
 */
export default function AdminRowActions({ itemName, onEdit, onDelete }) {
  return (
    <div className="admin-actions-cell">
      <button
        type="button"
        className="admin-action-btn edit"
        onClick={onEdit}
        aria-label={`Edit ${itemName}`}
        title={`Edit ${itemName}`}
      >
        <Pencil size={14} />
        <span>Edit</span>
      </button>
      <button
        type="button"
        className="admin-action-btn delete"
        onClick={onDelete}
        aria-label={`Hapus ${itemName}`}
        title={`Hapus ${itemName}`}
      >
        <Trash2 size={14} />
        <span>Delete</span>
      </button>
    </div>
  );
}

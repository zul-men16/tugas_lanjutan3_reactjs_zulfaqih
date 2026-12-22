import { useState } from 'react';
import { Link, NavLink, Outlet, useLocation } from 'react-router-dom';
import {
  ArrowLeft,
  BookOpen,
  LayoutDashboard,
  LogIn,
  LogOut,
  Menu,
  ShieldAlert,
  ShieldCheck,
  Tags,
  Users,
  X,
} from 'lucide-react';
import { useAuth } from '../context/AuthContext';
import { useToast } from '../context/ToastContext';
import AdminLoginModal from '../components/admin/AdminLoginModal';

const NAV_ITEMS = [
  { to: '/admin', label: 'Overview', icon: LayoutDashboard, end: true },
  { to: '/admin/genres', label: 'Data Genre', icon: Tags },
  { to: '/admin/authors', label: 'Data Author', icon: Users },
];

const ROUTE_TITLES = {
  '/admin': 'Ringkasan Dashboard',
  '/admin/genres': 'Manajemen Genre',
  '/admin/authors': 'Manajemen Author',
};

export default function AdminLayout() {
  const location = useLocation();
  const { user, isAuthenticated, isAdmin, logout } = useAuth();
  const { showToast } = useToast();

  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [loginModalOpen, setLoginModalOpen] = useState(false);

  const pageTitle = ROUTE_TITLES[location.pathname] || 'Admin Dashboard';

  const handleLogout = async () => {
    await logout();
    showToast('Berhasil logout dari sesi Admin.', 'info');
  };

  return (
    <div className="admin-shell">
      {sidebarOpen && (
        <div
          className="admin-sidebar-backdrop"
          onClick={() => setSidebarOpen(false)}
          aria-hidden="true"
        />
      )}

      <aside className={`admin-sidebar ${sidebarOpen ? 'open' : ''}`} aria-label="Sidebar Admin">
        <div className="admin-sidebar-header">
          <Link to="/admin" className="admin-brand" onClick={() => setSidebarOpen(false)}>
            <div className="admin-brand-mark">
              <BookOpen size={20} />
            </div>
            <div>
              <span className="admin-brand-name">SIS BookSales</span>
              <span className="admin-brand-tag">Admin Panel</span>
            </div>
          </Link>
          <button
            type="button"
            className="admin-sidebar-close"
            onClick={() => setSidebarOpen(false)}
            aria-label="Tutup menu sidebar"
          >
            <X size={20} />
          </button>
        </div>

        <div className="admin-sidebar-group">
          <span className="admin-sidebar-label">Menu Utama</span>
          <nav className="admin-sidebar-nav">
            {NAV_ITEMS.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  end={item.end}
                  onClick={() => setSidebarOpen(false)}
                  className={({ isActive }) =>
                    `admin-nav-link ${isActive ? 'active' : ''}`
                  }
                >
                  <Icon size={18} />
                  <span>{item.label}</span>
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="admin-sidebar-group">
          <span className="admin-sidebar-label">Portal Publik</span>
          <nav className="admin-sidebar-nav">
            <Link to="/" className="admin-nav-link" onClick={() => setSidebarOpen(false)}>
              <ArrowLeft size={18} />
              <span>Beranda SIS 2.0</span>
            </Link>
            <Link to="/books" className="admin-nav-link" onClick={() => setSidebarOpen(false)}>
              <BookOpen size={18} />
              <span>Katalog Buku</span>
            </Link>
          </nav>
        </div>

        <div className="admin-sidebar-footer">
          <div className="admin-user-card">
            <div className={`admin-user-avatar ${isAdmin ? 'is-admin' : ''}`}>
              {user?.name ? user.name.charAt(0).toUpperCase() : 'G'}
            </div>
            <div className="admin-user-meta">
              <span className="admin-user-name">
                {isAuthenticated ? user?.name : 'Pengunjung'}
              </span>
              <span className="admin-user-role">
                {isAdmin
                  ? 'Role: Admin'
                  : isAuthenticated
                    ? `Role: ${user?.role || 'user'}`
                    : 'Belum Login'}
              </span>
            </div>
          </div>

          {isAuthenticated ? (
            <button
              type="button"
              className="btn btn-secondary btn-sm w-100 admin-auth-btn"
              onClick={handleLogout}
            >
              <LogOut size={15} />
              <span>Logout</span>
            </button>
          ) : (
            <button
              type="button"
              className="btn btn-primary btn-sm w-100 admin-auth-btn"
              onClick={() => setLoginModalOpen(true)}
            >
              <LogIn size={15} />
              <span>Login Admin</span>
            </button>
          )}
        </div>
      </aside>

      <div className="admin-main-column">
        <header className="admin-topbar">
          <div className="admin-topbar-left">
            <button
              type="button"
              className="admin-menu-btn"
              onClick={() => setSidebarOpen(true)}
              aria-label="Buka menu navigasi"
            >
              <Menu size={20} />
            </button>
            <div>
              <span className="admin-breadcrumb">Admin Dashboard / {pageTitle}</span>
              <h2 className="admin-topbar-title">{pageTitle}</h2>
            </div>
          </div>

          <div className="admin-topbar-right">
            {isAdmin ? (
              <span className="admin-status-pill success">
                <ShieldCheck size={15} />
                <span>Admin Terautentikasi</span>
              </span>
            ) : (
              <button
                type="button"
                className="admin-status-pill warning as-button"
                onClick={() => setLoginModalOpen(true)}
                title="Klik untuk login Admin agar dapat menambah, mengedit, dan menghapus Genre/Author"
              >
                <ShieldAlert size={15} />
                <span>
                  {isAuthenticated ? 'Bukan Akun Admin (Login Ulang)' : 'Mode Read-Only • Login Admin'}
                </span>
              </button>
            )}
          </div>
        </header>

        <main className="admin-content-area">
          <Outlet context={{ openLoginModal: () => setLoginModalOpen(true) }} />
        </main>
      </div>

      <AdminLoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
      />
    </div>
  );
}

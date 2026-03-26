import { Navigate, Outlet, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import Logo from '../../components/Logo';

const navItems = [
  { path: '/admin/dashboard', icon: '📊', label: 'Dashboard' },
  { path: '/admin/staff', icon: '👥', label: 'Staff Management' },
  { path: '/admin/company', icon: '🏢', label: 'Company Info' },
  { path: '/admin/messages', icon: '✉️', label: 'Messages' },
];

export default function AdminLayout() {
  const { isAuth, logout } = useAuth();
  const navigate = useNavigate();
  const location = useLocation();

  if (!isAuth) return <Navigate to="/admin/login" replace />;

  const handleLogout = () => {
    logout();
    navigate('/admin/login');
  };

  return (
    <div className="admin-layout">
      {/* Sidebar */}
      <aside className="admin-sidebar">
        <div className="admin-sidebar-header">
          <Logo size="sm" theme="white" />
          <p style={{ marginTop: '0.4rem' }}>Admin Panel</p>
        </div>
        <nav className="admin-nav">
          {navItems.map(item => (
            <button
              key={item.path}
              className={`admin-nav-item ${location.pathname === item.path ? 'active' : ''}`}
              onClick={() => navigate(item.path)}
            >
              <span className="icon">{item.icon}</span>
              {item.label}
            </button>
          ))}
        </nav>
        <div style={{ padding: '1rem 1.5rem', borderTop: '1px solid #1e293b' }}>
          <button className="admin-nav-item" onClick={handleLogout} style={{ color: '#f87171' }}>
            <span className="icon">🚪</span> Logout
          </button>
        </div>
      </aside>

      {/* Main content */}
      <main className="admin-main">
        <Outlet />
      </main>
    </div>
  );
}

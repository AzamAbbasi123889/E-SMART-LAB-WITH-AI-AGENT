import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

export default function Navbar() {
  const { user, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const home = user?.role === 'faculty' ? '/faculty' : '/dashboard';

  return (
    <nav className="navbar">
      <Link to={home} className="navbar-brand">
        <span>🧠</span>
        E-Smart Tech Lab
      </Link>
      {user && (
        <div className="nav-links">
          <Link to={home} className="nav-link">🏠 Home</Link>
          <Link to="/modules" className="nav-link">📚 Modules</Link>
          <Link to="/practice" className="nav-link">💻 Practice</Link>
          <Link to="/assignments" className="nav-link">📝 Assignments</Link>
          <Link to="/aptitude" className="nav-link">🧠 Aptitude</Link>
        </div>
      )}
      <div className="navbar-right">
        {user && (
          <>
            <div className="navbar-user">
              <span>👤</span>
              <span>{user.name}</span>
              <span className={`role-badge ${user.role === 'faculty' ? 'faculty' : ''}`}>
                {user.role}
              </span>
            </div>
            <button className="btn-secondary" onClick={handleLogout} style={{ padding: '0.5rem 1rem', fontSize: '0.85rem' }}>
              Logout
            </button>
          </>
        )}
      </div>
    </nav>
  );
}

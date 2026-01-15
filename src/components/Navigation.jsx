import { Link, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Navigation.css';

const Navigation = () => {
  const { isAuthenticated, logout } = useAuth();
  const location = useLocation();

  if (!isAuthenticated) {
    return null;
  }

  const isActive = (path) => {
    if (path === '/dashboard') {
      return location.pathname === '/' || location.pathname === '/dashboard';
    }
    return location.pathname.startsWith(path);
  };

  return (
    <>
      {/* Mobile Bottom Navigation */}
      <nav className="nav-bottom">
        <Link
          to="/dashboard"
          className={`nav-item ${isActive('/dashboard') ? 'active' : ''}`}
        >
          <span className="nav-icon">🏠</span>
          <span className="nav-label">Home</span>
        </Link>
        <Link
          to="/generate-flow"
          className={`nav-item ${isActive('/generate-flow') ? 'active' : ''}`}
        >
          <span className="nav-icon">✨</span>
          <span className="nav-label">Generate</span>
        </Link>
        <Link
          to="/flows"
          className={`nav-item ${isActive('/flows') ? 'active' : ''}`}
        >
          <span className="nav-icon">📋</span>
          <span className="nav-label">Flows</span>
        </Link>
        <Link
          to="/profile"
          className={`nav-item ${isActive('/profile') ? 'active' : ''}`}
        >
          <span className="nav-icon">👤</span>
          <span className="nav-label">Profile</span>
        </Link>
      </nav>

      {/* Desktop Top Navigation */}
      <nav className="nav-top">
        <div className="container">
          <div className="nav-top-content">
            <Link to="/dashboard" className="nav-logo">
              <span className="nav-logo-icon">🧘</span>
              <span className="nav-logo-text">Yoga Flow</span>
            </Link>
            <div className="nav-top-links">
              <Link
                to="/dashboard"
                className={`nav-top-link ${isActive('/dashboard') ? 'active' : ''}`}
              >
                Home
              </Link>
              <Link
                to="/generate-flow"
                className={`nav-top-link ${isActive('/generate-flow') ? 'active' : ''}`}
              >
                Generate Flow
              </Link>
              <Link
                to="/flows"
                className={`nav-top-link ${isActive('/flows') ? 'active' : ''}`}
              >
                My Flows
              </Link>
              <Link
                to="/profile"
                className={`nav-top-link ${isActive('/profile') ? 'active' : ''}`}
              >
                Profile
              </Link>
              <button className="nav-top-logout" onClick={logout}>
                Logout
              </button>
            </div>
          </div>
        </div>
      </nav>
    </>
  );
};

export default Navigation;

import { NavLink, useNavigate, useLocation } from 'react-router-dom';
import { supabase } from '../services/supabaseClient';
import '../styles/layout.css';

export default function Navbar() {
  const navigate = useNavigate();
  const location = useLocation();
  const isAuthOrOnboarding =
    location.pathname === '/login' || location.pathname === '/register';

  const handleLogout = async () => {
    await supabase.auth.signOut();
    navigate('/login');
  };

  return (
    <header className="navbar">
      <div className="navbar-container">
        <NavLink to={isAuthOrOnboarding ? '/login' : '/menu'} className="navbar-brand">
          <span className="brand-dot"></span>
          Smart Healthy Meal
        </NavLink>

        {!isAuthOrOnboarding && (
          <>
            <nav className="navbar-links">
              <NavLink to="/menu" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
                Menu
              </NavLink>
              <NavLink to="/chat" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
                AI Nutritionist <span className="badge-mint">AI</span>
              </NavLink>
              <NavLink to="/cart" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
                Cart
              </NavLink>
              <NavLink to="/profile" className={({ isActive }) => (isActive ? 'nav-item active' : 'nav-item')}>
                Profile
              </NavLink>
            </nav>

            <button onClick={handleLogout} className="btn-secondary logout-btn">
              Log Out
            </button>
          </>
        )}
      </div>
    </header>
  );
}
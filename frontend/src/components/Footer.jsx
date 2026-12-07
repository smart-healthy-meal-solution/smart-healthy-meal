import { Link, useLocation } from 'react-router-dom';
import '../styles/layout.css';

export default function Footer() {
  const location = useLocation();
  const isAuthOrOnboarding =
    location.pathname === '/login' || location.pathname === '/register';

  return (
    <footer className="footer">
      <div className="footer-container">
        <div className="footer-brand">
          <h3>Smart Healthy Meal</h3>
          <p>Personalized nutrition &amp; AI-guided meal ordering.</p>
        </div>

        {!isAuthOrOnboarding && (
          <div className="footer-links">
            <Link to="/menu">Healthy Menu</Link>
            <Link to="/chat">AI Meal Assistant</Link>
            <Link to="/cart">Your Cart</Link>
            <Link to="/profile">Health Profile</Link>
          </div>
        )}

        <div className="footer-bottom">
          <p>&copy; {new Date().getFullYear()} Smart Healthy Meal. All rights reserved.</p>
        </div>
      </div>
    </footer>
  );
}
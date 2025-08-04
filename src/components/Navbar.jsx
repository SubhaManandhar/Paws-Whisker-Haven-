import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import './Navbar.css';

const Navbar = () => {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const location = useLocation();
  const { isAuthenticated, adminUser, regularUser, logout } = useAuth();
  const navigate = useNavigate();

  const toggleMenu = () => {
    setIsMenuOpen(!isMenuOpen);
  };

  const isActive = (path) => {
    return location.pathname === path ? 'nav-link active' : 'nav-link';
  };

  const handleLogout = () => {
    logout();
    navigate('/');
    setIsMenuOpen(false);
  };

  return (
    <nav className="navbar">
      <div className="nav-container">
        <Link to="/" className="nav-logo">
          <span className="logo-icon">🐾</span>
          Paws & Whisker Haven
        </Link>
        
        <div className={isMenuOpen ? 'nav-menu active' : 'nav-menu'}>
          <Link to="/" className={isActive('/')} onClick={toggleMenu}>
            Home
          </Link>
          <Link to="/services" className={isActive('/services')} onClick={toggleMenu}>
            Services
          </Link>
          <Link to="/gallery" className={isActive('/gallery')} onClick={toggleMenu}>
            Gallery
          </Link>
          <Link to="/about" className={isActive('/about')} onClick={toggleMenu}>
            About
          </Link>
          <Link to="/testimonials" className={isActive('/testimonials')} onClick={toggleMenu}>
            Testimonials
          </Link>
          <Link to="/faq" className={isActive('/faq')} onClick={toggleMenu}>
            FAQ
          </Link>
          <Link to="/contact" className={isActive('/contact')} onClick={toggleMenu}>
            Contact
          </Link>
          <Link to="/booking" className="nav-link booking-btn" onClick={toggleMenu}>
            Book Now
          </Link>
          {isAuthenticated ? (
            <>
              {adminUser ? (
                <Link to="/admin/dashboard" className={isActive('/admin/dashboard')} onClick={toggleMenu}>
                  Admin Dashboard
                </Link>
              ) : (
                <Link to="/profile" className={isActive('/profile')} onClick={toggleMenu}>
                  My Profile
                </Link>
              )}
              <button onClick={handleLogout} className="nav-link logout-btn">
                Logout
              </button>
            </>
          ) : (
            <>
              <Link to="/login" className={isActive('/login')} onClick={toggleMenu}>
                Login
              </Link>
              <Link to="/admin/login" className={isActive('/admin/login')} onClick={toggleMenu}>
                Admin
              </Link>
            </>
          )}
        </div>
        
        <div className="nav-toggle" onClick={toggleMenu}>
          <span className="bar"></span>
          <span className="bar"></span>
          <span className="bar"></span>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;

import React, { useState, useEffect } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'motion/react';
import { 
  FaHome, 
  FaBriefcase, 
  FaTools, 
  FaProjectDiagram, 
  FaEnvelope 
} from 'react-icons/fa';
import './Navbar.css';
import blueImage from '../images/blue.png';
import { SPRINGS, FADE } from '../motion/tokens';

const navItems = [
  { to: '/', label: 'Home', icon: <FaHome /> },
  { to: '/work-experience', label: 'Work Experience', icon: <FaBriefcase /> },
  { to: '/skills', label: 'Skills', icon: <FaTools /> },
  { to: '/projects', label: 'Projects', icon: <FaProjectDiagram /> },
  { to: '/contact-me', label: 'Contact Me', icon: <FaEnvelope /> },
];

const Navbar: React.FC = () => {
  const location = useLocation();
  const navigate = useNavigate();
  const [isScrolled, setIsScrolled] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const profileImage = location.state?.profileImage || blueImage;

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 80);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsSidebarOpen(false);
  }, [location.pathname]);

  const toggleSidebar = () => setIsSidebarOpen(!isSidebarOpen);
  const closeSidebar = () => setIsSidebarOpen(false);
  const isActive = (path: string) =>
    path === '/'
      ? location.pathname === '/' || location.pathname.startsWith('/profile') || location.pathname === '/browse'
      : location.pathname === path;

  return (
    <>
      {/* Top Navigation Bar */}
      <nav className={`navbar ${isScrolled ? 'scrolled' : ''}`}>
        <div className="navbar-left">
          <Link to="/" className="navbar-logo">
            <span className="navbar-logo-text">Saumya Shah</span>
          </Link>
          <ul className="navbar-links">
            {navItems.map((item) => (
              <li key={item.to}>
                <Link
                  to={item.to}
                  className={isActive(item.to) ? 'active' : ''}
                  aria-current={isActive(item.to) ? 'page' : undefined}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>
        <div className="navbar-right">
          <button className="hamburger" onClick={toggleSidebar} aria-label="Toggle sidebar" aria-expanded={isSidebarOpen}>
            <div></div>
            <div></div>
            <div></div>
          </button>
          <img 
            src={profileImage} 
            alt="Profile" 
            className="profile-icon" 
            onClick={() => navigate('/browse')} 
          />
        </div>
      </nav>

      {/* Sidebar Navigation */}
      <AnimatePresence>
        {isSidebarOpen && (
          <motion.div
            className="sidebar-overlay open"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={FADE}
            onClick={closeSidebar}
          />
        )}
      </AnimatePresence>

      <motion.aside
        className={`sidebar ${isSidebarOpen ? 'open' : ''}`}
        initial={false}
        animate={{ x: isSidebarOpen ? '0%' : '-100%' }}
        transition={SPRINGS.base}
      >
        <div className="sidebar-logo">
          <span className="sidebar-logo-text">Saumya Shah</span>
        </div>
        <ul>
          {navItems.map((item) => (
            <li key={item.to}>
              <Link
                to={item.to}
                onClick={closeSidebar}
                className={isActive(item.to) ? 'active' : ''}
                aria-current={isActive(item.to) ? 'page' : undefined}
              >
                {item.icon} {item.label}
              </Link>
            </li>
          ))}
        </ul>
      </motion.aside>
    </>
  );
};

export default Navbar;

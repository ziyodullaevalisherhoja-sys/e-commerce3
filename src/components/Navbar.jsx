import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ChevronDown, User } from 'lucide-react';
import './Navbar.css';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 20);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Employers', path: '/employers' },
    { name: 'Candidates', path: '/candidates' },
    { name: 'Company', path: '/about', hasDropdown: true, dropdownItems: [
      { name: 'For Students', path: '/for-students' },
      { name: 'About', path: '/about' },
      { name: 'Careers', path: '/careers' }
    ]},
    { name: 'Blog', path: '/blog' },
  ];

  return (
    <nav className={`navbar ${scrolled ? 'scrolled' : ''}`}>
      <div className="container navbar-container">
        <Link to="/" className="logo">
          <div className="logo-icon">
            <div className="logo-shape"></div>
          </div>
          <span>developli</span>
        </Link>

        {/* Desktop Navigation */}
        <div className="nav-links desktop-only">
          {navLinks.map((link) => (
            <div key={link.name} className={`nav-item ${link.hasDropdown ? 'has-dropdown' : ''}`}>
              <Link 
                to={link.path} 
                className={`nav-link ${location.pathname === link.path ? 'active' : ''}`}
              >
                {link.name}
              </Link>
              {link.hasDropdown && (
                <div className="dropdown-menu">
                  {link.dropdownItems.map(item => (
                    <Link key={item.name} to={item.path} className="dropdown-item">{item.name}</Link>
                  ))}
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="nav-actions desktop-only">
          <Link to="/login" className="login-link">
            <User size={18} />
            <span>Login</span>
          </Link>
          <Link to="/employers" className="btn btn-outline" style={{ border: '1px solid var(--border)', borderRadius: '20px', padding: '8px 20px' }}>
            Start hiring
          </Link>
          <Link to="/jobs" className="btn btn-secondary" style={{ borderRadius: '20px', padding: '8px 20px' }}>
            Find a job
          </Link>
        </div>

        {/* Mobile Menu Toggle */}
        <button className="mobile-toggle" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? <X size={24} /> : <Menu size={24} />}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isOpen && (
        <div className="mobile-menu">
          {navLinks.map((link) => (
            <Link 
              key={link.name} 
              to={link.path} 
              className="mobile-link"
              onClick={() => setIsOpen(false)}
            >
              {link.name}
            </Link>
          ))}
          <div className="mobile-actions">
            <Link to="/login" className="mobile-link" onClick={() => setIsOpen(false)}>Login</Link>
            <Link to="/post-job" className="btn btn-secondary" onClick={() => setIsOpen(false)}>Post a Job</Link>
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;

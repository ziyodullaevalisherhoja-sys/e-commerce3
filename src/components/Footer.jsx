import React from 'react';
import { Link } from 'react-router-dom';
import { Globe } from 'lucide-react';
import './Footer.css';

const Footer = () => {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-grid">
          <div className="footer-info">
            <Link to="/" className="logo">
              <div className="logo-icon">
                <div className="logo-shape"></div>
              </div>
              <span>developli</span>
            </Link>
            <p className="footer-desc">
              Bozovik Dist, Jeddah (Makkah) Saudi Arabia <br />
              00966 2 6676760
            </p>
          </div>

          <div className="footer-column">
            <h4>Employers</h4>
            <ul>
              <li><Link to="/post-job">Start Hiring</Link></li>
              <li><Link to="/volunteer">Volunteer</Link></li>
              <li><Link to="/diversity">Diversity and Inclusion</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Candidates</h4>
            <ul>
              <li><Link to="/jobs">Get Hired</Link></li>
              <li><Link to="/internships">Internships</Link></li>
              <li><Link to="/temporary">Temporary Employment</Link></li>
              <li><Link to="/graduates">Graduates</Link></li>
              <li><Link to="/volunteer">Volunteer</Link></li>
            </ul>
          </div>

          <div className="footer-column">
            <h4>Company</h4>
            <ul>
              <li><Link to="/for-students">For Students</Link></li>
              <li><Link to="/careers">Careers</Link></li>
              <li><Link to="/brand-ambassadors">Brand Ambassadors</Link></li>
              <li><Link to="/about">About</Link></li>
              <li><Link to="/resources">Resources</Link></li>
              <li><Link to="/blog">Blog</Link></li>
            </ul>
          </div>
        </div>

        <div className="footer-bottom">
          <div className="footer-legal">
            <span>Copyright © 2023</span>
            <div className="language-selector">
              <Globe size={16} />
              <span>English</span>
              <ChevronDown size={14} />
            </div>
            <Link to="/terms">Terms of Service</Link>
            <Link to="/privacy">Privacy Policy</Link>
            <Link to="/cookie-policy">Cookie Policy</Link>
          </div>
          <div className="footer-social">
            <Link to="#"><LinkedinIcon size={20} /></Link>
            <Link to="#"><TwitterIcon size={20} /></Link>
            <Link to="#"><FacebookIcon size={20} /></Link>
          </div>
        </div>
      </div>
    </footer>
  );
};

// Simple ChevronDown for the language selector if needed
const ChevronDown = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="m6 9 6 6 6-6"/>
  </svg>
);

const FacebookIcon = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z"></path>
  </svg>
);

const TwitterIcon = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M22 4s-.7 2.1-2 3.4c1.6 10-9.4 17.3-18 11.6 2.2.1 4.4-.6 6-2C3 15.5.5 9.6 3 5c2.2 2.6 5.6 4.1 9 4-.9-4.2 4-6.6 7-3.8 1.1 0 3-1.2 3-1.2z"></path>
  </svg>
);

const LinkedinIcon = ({ size }) => (
  <svg width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M16 8a6 6 0 0 1 6 6v7h-4v-7a2 2 0 0 0-2-2 2 2 0 0 0-2 2v7h-4v-7a6 6 0 0 1 6-6z"></path>
    <rect x="2" y="9" width="4" height="12"></rect>
    <circle cx="4" cy="4" r="2"></circle>
  </svg>
);

export default Footer;

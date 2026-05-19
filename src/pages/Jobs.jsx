import React, { useState } from 'react';
import { Search, MapPin, Briefcase, Filter, ChevronDown, Heart, MoreHorizontal } from 'lucide-react';
import Modal from '../components/Modal';
import './Jobs.css';

const Jobs = () => {
  const [activeTab, setActiveTab] = useState('Recommended');
  const [isLoginModalOpen, setIsLoginModalOpen] = useState(false);

  const filters = [
    { title: 'Experience Level', options: ['No experience', '1 year', '2 years', '3 years', '4 years', '5 years'] },
    { title: 'Type of employment', options: ['Fulltime', 'Part-Time', 'Remote', 'Internship/Trainee', 'Hourly'] },
    { title: 'Salary Range', options: [] }, // Placeholder for range slider
    { title: 'Employment Status', options: [] },
    { title: 'Location', options: ['Saudi Arabia', 'United States', 'Germany', 'Australia'] },
  ];

  const jobs = [
    { id: 1, title: 'Product Designer', company: 'Rakuten', location: 'California, USA', salary: '$7,000 /Month', type: 'Fulltime', tags: ['Mid-level', 'Design', 'Remote'], logo: 'https://upload.wikimedia.org/wikipedia/commons/4/4c/Rakuten_Global_Brand_Logo.svg' },
    { id: 2, title: 'Narrative designer', company: 'Invision', location: 'Chicago, IL, USA', salary: '$9,000 /Month', type: 'Fulltime', tags: ['Freelance', 'Designer', 'Remote'], logo: 'https://upload.wikimedia.org/wikipedia/commons/d/df/InVision_Logo.svg' },
    { id: 3, title: 'UX/UI Designer', company: 'Spotify', location: 'California, USA', salary: '$7,500 /Month', type: 'Fulltime', tags: ['Freelance', 'Designer', 'Remote'], logo: 'https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_with_text.svg' },
    { id: 4, title: 'Quest designer', company: 'Google', location: 'California, USA', salary: '$11,000 /Month', type: 'Fulltime', tags: ['Fulltime', 'Freelance', 'Remote'], logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg' },
  ];

  return (
    <div className="jobs-page">
      <div className="container">
        {/* Search Header */}
        <div className="jobs-header">
          <div className="search-bar-mini">
            <div className="input-group">
              <Search size={18} />
              <input type="text" placeholder="Product Designer" />
            </div>
            <div className="divider"></div>
            <div className="input-group">
              <MapPin size={18} />
              <input type="text" placeholder="United States" />
            </div>
            <button className="btn btn-primary">Search</button>
          </div>
        </div>

        <div className="jobs-layout">
          {/* Sidebar Filters */}
          <aside className="filters-sidebar">
            <div className="sidebar-header">
              <h3>Filters</h3>
              <button className="reset-btn">Reset all</button>
            </div>
            
            {filters.map((filter) => (
              <div key={filter.title} className="filter-group">
                <div className="filter-title">
                  <span>{filter.title}</span>
                  <ChevronDown size={16} />
                </div>
                <div className="filter-options">
                  {filter.options.map((opt) => (
                    <label key={opt} className="checkbox-container">
                      <input type="checkbox" />
                      <span className="checkmark"></span>
                      {opt}
                      <span className="count">{Math.floor(Math.random() * 1000)}</span>
                    </label>
                  ))}
                </div>
              </div>
            ))}
          </aside>

          {/* Main Content */}
          <main className="jobs-content">
            <div className="content-header">
              <div className="tabs">
                <button className={`tab ${activeTab === 'Recommended' ? 'active' : ''}`} onClick={() => setActiveTab('Recommended')}>Recommendation</button>
                <button className={`tab ${activeTab === 'Saved' ? 'active' : ''}`} onClick={() => setActiveTab('Saved')}>Saved Jobs</button>
              </div>
              <div className="sort-by">
                <span>Sort by:</span>
                <select>
                  <option>Most relevant</option>
                  <option>Newest</option>
                </select>
              </div>
            </div>

            <div className="results-count">
              347 jobs found in United States
            </div>

            <div className="jobs-grid">
              {jobs.map((job) => (
                <div key={job.id} className="job-card-vertical">
                  <div className="card-top">
                    <img src={job.logo} alt={job.company} className="company-logo-sm" />
                    <div className="card-actions">
                      <button className="icon-btn"><Heart size={18} /></button>
                      <button className="icon-btn"><MoreHorizontal size={18} /></button>
                    </div>
                  </div>
                  <div className="card-body">
                    <p className="company-name">{job.company}</p>
                    <h4 className="job-title-link">{job.title}</h4>
                    <p className="job-location-salary">
                      <MapPin size={14} /> {job.location} • <Briefcase size={14} /> {job.salary}
                    </p>
                    <p className="job-excerpt">
                      {job.company} is currently looking for a {job.title} to join the dynamic team of game designers for its upcoming titles...
                    </p>
                    <div className="card-tags">
                      {job.tags.map(tag => <span key={tag} className="badge badge-primary">{tag}</span>)}
                    </div>
                  </div>
                  <div className="card-footer">
                    <button className="btn btn-primary btn-sm" onClick={() => setIsLoginModalOpen(true)}>Apply Now</button>
                    <button className="btn btn-outline btn-sm">Detail Information</button>
                  </div>
                </div>
              ))}
            </div>

            <div className="pagination">
              <button className="page-btn">Previous</button>
              <button className="page-btn active">1</button>
              <button className="page-btn">2</button>
              <button className="page-btn">3</button>
              <span>...</span>
              <button className="page-btn">10</button>
              <button className="page-btn">Next</button>
            </div>
          </main>
        </div>
      </div>

      <Modal 
        isOpen={isLoginModalOpen} 
        onClose={() => setIsLoginModalOpen(false)} 
        title="Login to Dashboard"
      >
        <div className="login-modal-content" style={{ textAlign: 'center', padding: '10px 0' }}>
          <p style={{ color: 'var(--text-muted)', marginBottom: '24px', lineHeight: '1.6' }}>
            Login to the dashboard first before applying for a job. If you don't have an account you can create one here. <a href="#" style={{ color: 'var(--primary)', fontWeight: '600' }}>Create Account</a>
          </p>
          <div style={{ display: 'flex', justifyContent: 'center', gap: '16px' }}>
            <button className="btn btn-outline" onClick={() => setIsLoginModalOpen(false)}>Cancel</button>
            <button className="btn btn-primary">Login</button>
          </div>
        </div>
      </Modal>
    </div>
  );
};

export default Jobs;

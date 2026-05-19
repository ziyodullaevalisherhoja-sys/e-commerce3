import React from 'react';
import { Search, MapPin, Briefcase, Users, FileText, CheckCircle } from 'lucide-react';
import { motion } from 'framer-motion';
import './Home.css';

const Home = () => {
  const partners = [
    { name: 'Airbnb', logo: 'https://upload.wikimedia.org/wikipedia/commons/6/69/Airbnb_Logo_Bélo.svg' },
    { name: 'Rakuten', logo: 'https://upload.wikimedia.org/wikipedia/commons/4/4c/Rakuten_Global_Brand_Logo.svg' },
    { name: 'Google', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg' },
    { name: 'Invision', logo: 'https://upload.wikimedia.org/wikipedia/commons/d/df/InVision_Logo.svg' },
    { name: 'Stripe', logo: 'https://upload.wikimedia.org/wikipedia/commons/b/ba/Stripe_Logo%2C_revised_2016.svg' },
    { name: 'Zendesk', logo: 'https://upload.wikimedia.org/wikipedia/commons/1/14/Zendesk_logo.svg' },
  ];

  const jobs = [
    { id: 1, title: 'Product Designer', company: 'Rakuten', location: 'California, USA', salary: '$7,000 /Month', type: 'Fulltime', tags: ['Mid-level', 'Design', 'Remote'], logo: 'https://upload.wikimedia.org/wikipedia/commons/4/4c/Rakuten_Global_Brand_Logo.svg' },
    { id: 2, title: 'Narrative designer', company: 'Invision', location: 'Chicago, IL, USA', salary: '$9,000 /Month', type: 'Fulltime', tags: ['Freelance', 'Designer', 'Remote'], logo: 'https://upload.wikimedia.org/wikipedia/commons/d/df/InVision_Logo.svg' },
    { id: 3, title: 'UX/UI Designer', company: 'Spotify', location: 'California, USA', salary: '$7,500 /Month', type: 'Fulltime', tags: ['Freelance', 'Designer', 'Remote'], logo: 'https://upload.wikimedia.org/wikipedia/commons/1/19/Spotify_logo_with_text.svg' },
  ];

  return (
    <div className="home-page">
      {/* Hero Section */}
      <section className="hero">
        <div className="container hero-container">
          <div className="hero-content">
            <motion.h1 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
            >
              Find Your <span className="highlight">Dream Job</span>
            </motion.h1>
            <motion.p
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6, delay: 0.1 }}
            >
              With Developli, Hiring Is <span className="green-text">Easy-Peasy</span>, Lemon Squeezy
            </motion.p>
            
            <motion.div 
              className="search-bar"
              initial={{ opacity: 0, scale: 0.95 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.6, delay: 0.2 }}
            >
              <div className="search-input">
                <Search className="search-icon" size={20} />
                <input type="text" placeholder="Job title, skills or keyword" />
              </div>
              <div className="search-divider"></div>
              <div className="search-input">
                <MapPin className="search-icon" size={20} />
                <input type="text" placeholder="United States" />
              </div>
              <button className="btn btn-primary">Search</button>
            </motion.div>
          </div>

          <div className="hero-images">
            <div className="image-card card-1">
              <img src="https://images.unsplash.com/photo-1573497019940-1c28c88b4f3e?auto=format&fit=crop&w=300&q=80" alt="Professional" />
              <div className="card-badge">Vacancies <span>289+</span></div>
            </div>
            <div className="image-card card-2">
              <img src="https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?auto=format&fit=crop&w=300&q=80" alt="Professional" />
              <div className="card-badge">Locations <span>28+</span></div>
            </div>
            <div className="image-card card-3">
              <img src="https://images.unsplash.com/photo-1551836022-d5d88e9218df?auto=format&fit=crop&w=300&q=80" alt="Professional" />
            </div>
          </div>
        </div>
      </section>

      {/* Easy Steps Section */}
      <section className="steps section-padding">
        <div className="container">
          <div className="section-header text-center">
            <h2>Get Hired In A Few <span className="highlight">Easy Steps</span></h2>
            <p>Our state of the art AI matches you with the jobs you want in just 3 steps.</p>
          </div>
          <div className="steps-grid">
            {[
              { id: 1, title: 'Build your profile', desc: 'Add your skills and experience to get noticed by top companies.', icon: <Users size={32} /> },
              { id: 2, title: 'Search for job openings', desc: 'Browse thousands of jobs that match your expertise.', icon: <Search size={32} /> },
              { id: 3, title: 'Apply for jobs you interested in', desc: 'One-click apply to the roles that fit your career goals.', icon: <CheckCircle size={32} />, dark: true }
            ].map((step) => (
              <div key={step.id} className={`step-card ${step.dark ? 'dark' : ''}`}>
                <div className="step-number">{step.id}</div>
                <div className="step-icon">{step.icon}</div>
                <h3>{step.title}</h3>
                <p>{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Fresh Opportunities Section */}
      <section className="opportunities section-padding bg-light">
        <div className="container">
          <div className="section-header flex justify-between align-center">
            <div>
              <h2>Fresh <span className="highlight">Opportunities</span></h2>
              <p>Most people are looking for this kind of jobs</p>
            </div>
            <button className="btn btn-outline">View all</button>
          </div>
          
          <div className="category-tabs">
            {['Software Engineering', 'Product', 'Marketing', 'People, HR, Recruitment', 'Sales & Account Management', 'Design', 'Finance, Legal & Compliance'].map((cat, i) => (
              <button key={cat} className={`category-tab ${i === 1 ? 'active' : ''}`}>{cat}</button>
            ))}
          </div>

          <div className="jobs-list">
            {jobs.map((job) => (
              <div key={job.id} className="job-card-row">
                <div className="job-info">
                  <img src={job.logo} alt={job.company} className="company-logo" />
                  <div>
                    <h4>{job.title}</h4>
                    <p className="job-meta">
                      <span>{job.company}</span> • <MapPin size={14} /> {job.location} • <Briefcase size={14} /> {job.salary}
                    </p>
                  </div>
                </div>
                <div className="job-tags">
                  {job.tags.map(tag => <span key={tag} className="tag">{tag}</span>)}
                </div>
                <div className="job-actions">
                  <button className="btn btn-primary">Apply Now</button>
                  <button className="btn btn-outline">Detail Information</button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners Section */}
      <section className="partners section-padding">
        <div className="container">
          <div className="section-header text-center">
            <h2>Working With <br /> <span className="highlight">World Class</span> Partners</h2>
          </div>
          <div className="partners-grid">
            {partners.map(p => (
              <div key={p.name} className="partner-logo">
                <img src={p.logo} alt={p.name} />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Resume Section */}
      <section className="resume section-padding">
        <div className="container">
          <div className="resume-card">
            <div className="resume-content">
              <h2>Create your resume</h2>
              <p>Get your dream job is so simple and easy to do, just follow the steps and you're done!</p>
              <button className="btn btn-secondary">Get started <FileText size={18} /></button>
            </div>
            <div className="resume-image">
              <img src="https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80" alt="Resume" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Home;

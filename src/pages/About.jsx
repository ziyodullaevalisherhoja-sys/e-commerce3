import React from 'react';
import './About.css';

const About = () => {
  const stats = [
    { label: 'Years in business', value: '9+' },
    { label: 'Active vacancies', value: '1M+' },
    { label: 'Happy customers', value: '95%' },
  ];

  return (
    <div className="about-page">
      {/* Hero Section */}
      <section className="about-hero">
        <div className="container">
          <div className="text-center">
            <p className="subtitle">About Us</p>
            <h1>Number One Job Finder <br /> <span className="highlight">Platform</span></h1>
            <p className="hero-desc">A platform that provides tens of thousands of job vacancies for you.</p>
          </div>
          
          <div className="about-image-grid">
            <div className="grid-item large">
              <img src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?auto=format&fit=crop&w=800&q=80" alt="Team working" />
            </div>
            <div className="grid-item">
              <img src="https://images.unsplash.com/photo-1517048676732-d65bc937f952?auto=format&fit=crop&w=400&q=80" alt="Meeting" />
            </div>
            <div className="grid-item">
              <img src="https://images.unsplash.com/photo-1522071823991-b96c7d57c48f?auto=format&fit=crop&w=400&q=80" alt="Planning" />
            </div>
          </div>
        </div>
      </section>

      {/* Story Section */}
      <section className="about-story section-padding">
        <div className="container story-container">
          <div className="story-image">
            <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=500&q=80" alt="CEO" />
          </div>
          <div className="story-content">
            <p className="subtitle">Our story</p>
            <h2>A <span className="green-text">new way</span> of working is born</h2>
            <p>
              The Developli story began over a decade ago when our founder, [Founder Name], realized that job hunting was broken. The team agreed to create a platform that brought visibility and trust to remote work. We've since grown into a community of millions of people around the globe.
            </p>
            <p>
              Our mission is to help everyone find the work they love. Whether you're a fresh graduate or a seasoned professional, we're here to help you take the next step in your career.
            </p>
          </div>
        </div>
      </section>

      {/* Stats Section */}
      <section className="stats section-padding">
        <div className="container">
          <div className="stats-grid">
            {stats.map(stat => (
              <div key={stat.label} className="stat-item text-center">
                <h3>{stat.value}</h3>
                <p>{stat.label}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Partners section can be reused here */}
      <section className="about-partners section-padding">
        <div className="container">
          <div className="text-center">
            <h2>1M+ users trust Developli <span className="highlight">worldwide</span></h2>
          </div>
          <div className="partners-grid-simple">
            {['Airbnb', 'Rakuten', 'Google', 'Invision', 'Stripe', 'Zendesk'].map(p => (
              <div key={p} className="partner-logo-simple">{p}</div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default About;

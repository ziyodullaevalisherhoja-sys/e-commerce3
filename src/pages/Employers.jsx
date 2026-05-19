import React from 'react';
import { ArrowRight, BarChart2, Video, CheckCircle, Star } from 'lucide-react';
import './Employers.css';

const Employers = () => {
  return (
    <div className="employers-page">
      {/* Hero Section */}
      <section className="emp-hero">
        <div className="emp-hero-bg-shapes">
          <div className="shape shape-1"></div>
          <div className="shape shape-2"></div>
          <div className="shape shape-3"></div>
        </div>
        <div className="container emp-hero-container">
          <div className="emp-hero-content">
            <h1>Let's <span className="highlight">Boost Up</span> Your Hiring Process</h1>
            <p>We are most efficient and reliable source of hiring process and two time faster than any other companies</p>
            <div className="emp-hero-actions">
              <button className="btn btn-secondary">Start hiring <ArrowRight size={18} /></button>
              <button className="btn btn-outline bg-white">Post a job <ArrowRight size={18} /></button>
            </div>
          </div>
          <div className="emp-hero-images">
            <div className="circle-img img-top">
              <img src="https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=200&q=80" alt="Professional 1" />
            </div>
            <div className="circle-img img-left">
              <img src="https://images.unsplash.com/photo-1544005313-94ddf0286df2?auto=format&fit=crop&w=200&q=80" alt="Professional 2" />
            </div>
            <div className="circle-img img-right">
              <img src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=200&q=80" alt="Professional 3" />
            </div>
          </div>
        </div>
      </section>

      {/* Easy Peasy Section */}
      <section className="emp-steps section-padding text-center">
        <div className="container">
          <h2>With Developli, Hiring Is <br/><span className="highlight">Easy-Peasy</span>, Lemon Squeezy</h2>
          <p className="section-desc mx-auto">Our hiring process is so simple and easy to do, just follow the steps and you're done!</p>
          
          <div className="emp-steps-grid">
            <div className="emp-step-card">
              <div className="step-number-circle">1</div>
              <h3>Post your job</h3>
              <p>We are most efficient and reliable source of hiring process and two time faster than any other companies</p>
            </div>
            <div className="emp-step-card dark">
              <div className="step-number-circle light">2</div>
              <h3>Manage applicants</h3>
              <p>We are most efficient and reliable source of hiring process and two time faster than any other companies</p>
            </div>
            <div className="emp-step-card">
              <div className="step-number-circle">3</div>
              <h3>Easily find quality matches</h3>
              <p>We are most efficient and reliable source of hiring process and two time faster than any other companies</p>
            </div>
          </div>
        </div>
      </section>

      {/* Powered By Platform */}
      <section className="emp-platform section-padding">
        <div className="container">
          <div className="platform-card">
            <div className="platform-content">
              <div className="platform-logo-icon">
                <div className="logo-shape"></div>
              </div>
              <h2>Powered By Developli Platform</h2>
              <p>We are offering an alternative route towards the traditional hiring process. What do we want in return? Sign up and leave the rest to us.</p>
              <button className="btn btn-secondary">Get started <ArrowRight size={18} /></button>
            </div>
            <div className="platform-image">
              {/* Using a placeholder for the dashboard mockup */}
              <img src="https://images.unsplash.com/photo-1611162617474-5b21e879e113?auto=format&fit=crop&w=800&q=80" alt="Dashboard Preview" className="dashboard-mockup" />
            </div>
          </div>
        </div>
      </section>

      {/* World of Opportunities */}
      <section className="emp-features section-padding text-center">
        <div className="container">
          <h2>A world of <br/><span className="highlight">opportunities</span></h2>
          <p className="section-desc mx-auto">We are most efficient and reliable source of hiring process and two time faster than any other companies</p>
          
          <div className="features-grid">
            <div className="feature-card">
              <div className="icon-box yellow"><BarChart2 size={24} /></div>
              <h3>Detailed Analytics</h3>
              <p>We are most efficient and reliable source of hiring process and two time faster than any other companies</p>
            </div>
            <div className="feature-card offset-down">
              <div className="icon-box blue"><Video size={24} /></div>
              <h3>Zoom Integration</h3>
              <p>We are most efficient and reliable source of hiring process and two time faster than any other companies</p>
            </div>
            <div className="feature-card">
              <div className="icon-box green"><CheckCircle size={24} /></div>
              <h3>Smart Testing</h3>
              <p>We are most efficient and reliable source of hiring process and two time faster than any other companies</p>
            </div>
            <div className="feature-card offset-down">
              <div className="icon-box yellow-light"><Star size={24} /></div>
              <h3>User Rating</h3>
              <p>We are most efficient and reliable source of hiring process and two time faster than any other companies</p>
            </div>
          </div>
        </div>
      </section>

      {/* Partners & Testimonials */}
      <section className="emp-testimonials section-padding">
        <div className="container">
          <div className="test-header">
            <h2>Working With <br/><span className="highlight">World Class</span> Partners</h2>
            <p>Our hiring process is so simple and easy to do, just follow the steps and you're done!</p>
          </div>
          
          <div className="testimonials-grid">
            {[
              { id: 1, logo: 'https://upload.wikimedia.org/wikipedia/commons/6/69/Airbnb_Logo_Bélo.svg', author: 'Leila Khoury, CEO' },
              { id: 2, logo: 'https://upload.wikimedia.org/wikipedia/commons/f/f4/Upwork_Logo.svg', author: 'Leila Khoury, CEO' },
              { id: 3, logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg', author: 'Leila Khoury, CEO' }
            ].map(test => (
              <div key={test.id} className="testimonial-card">
                <img src={test.logo} alt="Company Logo" className="test-logo" />
                <p>We are most efficient and reliable source of hiring process and two time faster than any other companies</p>
                <span className="author">{test.author}</span>
              </div>
            ))}
          </div>

          <div className="partners-logos text-center mt-5">
            {['Airbnb', 'Rakuten', 'Google', 'Invision', 'Stripe', 'Zendesk'].map(p => (
              <span key={p} className="partner-logo-text">{p}</span>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="emp-cta section-padding">
        <div className="container">
          <div className="cta-banner">
            <div className="cta-content">
              <h2>Hire your <br/>dream team today</h2>
              <button className="btn btn-secondary mt-4">Get started <ArrowRight size={18} /></button>
            </div>
            <div className="cta-image">
              <img src="https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80" alt="Happy Professional" />
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Employers;

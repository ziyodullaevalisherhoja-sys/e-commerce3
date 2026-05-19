import React from 'react';
import { Phone, Mail, MapPin, Send } from 'lucide-react';
import './Contact.css';

const Contact = () => {
  return (
    <div className="contact-page">
      <div className="container">
        <div className="contact-header text-center">
          <p className="subtitle">Contacts</p>
          <h1>Contact Us</h1>
          <p>If you have any questions you can report them below with the following information, so that it is easy for us to reply to your message.</p>
        </div>

        <div className="contact-info-grid">
          <div className="info-card">
            <div className="info-icon"><Phone size={24} /></div>
            <h3>00966 2 6676760</h3>
            <p>Our 24/7 Customer Service</p>
          </div>
          <div className="info-card">
            <div className="info-icon"><Mail size={24} /></div>
            <h3>support@developli.com</h3>
            <p>Alternative way to get answer faster.</p>
          </div>
          <div className="info-card">
            <div className="info-icon"><MapPin size={24} /></div>
            <h3>Address</h3>
            <p>Bozovik Dist, Jeddah (Makkah) Saudi Arabia</p>
          </div>
        </div>

        <div className="contact-map section-padding">
          <img src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=1200&q=80" alt="Map Placeholder" className="map-placeholder" />
        </div>

        <div className="contact-form-section section-padding">
          <div className="contact-form-card">
            <h2>Get In Touch With Us</h2>
            <p>Build for every team across your company, developli entrepreneur productivity with upgraded security and account support. Contact us today to unlock.</p>
            
            <form className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label>Your Name*</label>
                  <input type="text" placeholder="Enter your full name" />
                </div>
                <div className="form-group">
                  <label>Your Email*</label>
                  <input type="email" placeholder="Enter your email" />
                </div>
              </div>
              <div className="form-row">
                <div className="form-group">
                  <label>Company Name</label>
                  <input type="text" placeholder="Enter your company name" />
                </div>
                <div className="form-group">
                  <label>Company Size</label>
                  <select>
                    <option>Choose company size</option>
                    <option>1-10</option>
                    <option>11-50</option>
                    <option>50+</option>
                  </select>
                </div>
              </div>
              <div className="form-group">
                <label>How can we help you?</label>
                <select>
                  <option>General Inquiry</option>
                  <option>Technical Support</option>
                  <option>Billing</option>
                </select>
              </div>
              <div className="form-group">
                <label>Your Message*</label>
                <textarea placeholder="Type your message"></textarea>
              </div>
              <div className="form-checkbox">
                <input type="checkbox" id="terms" />
                <label htmlFor="terms">I agree to Terms of Service and Privacy Policy</label>
              </div>
              <button type="submit" className="btn btn-primary">Contact us <Send size={18} /></button>
            </form>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;

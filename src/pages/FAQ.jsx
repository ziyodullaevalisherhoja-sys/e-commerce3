import React, { useState } from 'react';
import { Search, ChevronDown, ChevronUp, Mail, Phone, MessageSquare } from 'lucide-react';
import './FAQ.css';

const FAQ = () => {
  const [openIndex, setOpenIndex] = useState(0);

  const faqs = [
    { question: 'How Many Steps To Get A Job?', answer: 'Developli is a job search platform that connects job seekers with employers. You can search for jobs, create a profile, and apply for roles with one click. Our AI-driven system matches you with the best opportunities based on your skills and experience.' },
    { question: 'What Do We Need To Apply For A Job?', answer: 'You typically need a completed profile, an updated resume, and sometimes a cover letter depending on the employer\'s requirements.' },
    { question: 'Can We Get Free From Developli?', answer: 'Developli offers both free and premium features. Job seekers can browse and apply for many jobs for free.' },
    { question: 'Can We Reschedule The Interview Meeting?', answer: 'Yes, you can coordinate with the employer through our messaging system to request a reschedule.' },
    { question: 'Can We Apply For All Jobs?', answer: 'You can apply for any job that matches your qualifications. We recommend applying to roles where you meet most of the requirements for better success.' },
  ];

  return (
    <div className="faq-page">
      <div className="container">
        <div className="faq-header text-center">
          <p className="subtitle">FAQ</p>
          <h1>Helping You Is Our Priority</h1>
          <div className="faq-search">
            <Search size={20} />
            <input type="text" placeholder="Search questions" />
            <button className="btn btn-primary">Search</button>
          </div>
          <div className="faq-tabs">
            <button className="btn btn-outline active">For employers</button>
            <button className="btn btn-outline">For candidates</button>
          </div>
        </div>

        <div className="faq-list">
          {faqs.map((faq, index) => (
            <div key={index} className={`faq-item ${openIndex === index ? 'open' : ''}`}>
              <div className="faq-question" onClick={() => setOpenIndex(openIndex === index ? -1 : index)}>
                <h3>{faq.question}</h3>
                {openIndex === index ? <ChevronUp size={20} /> : <ChevronDown size={20} />}
              </div>
              {openIndex === index && (
                <div className="faq-answer">
                  <p>{faq.answer}</p>
                  <button className="read-more">Read More</button>
                </div>
              )}
            </div>
          ))}
        </div>

        <div className="faq-cta text-center section-padding">
          <h2>Still Have A Question?</h2>
          <p>If you can't find answer to your question, you can always contact us. We will answer you shortly!</p>
          
          <div className="cta-grid">
            <div className="cta-item">
              <div className="cta-icon"><Phone size={20} /></div>
              <h3>00966 2 6676760</h3>
              <p>Our 24/7 Customer Service</p>
            </div>
            <div className="cta-item">
              <div className="cta-icon"><Mail size={20} /></div>
              <h3>support@developli.com</h3>
              <p>Alternative way to get answer faster.</p>
            </div>
            <div className="cta-item">
              <div className="cta-icon"><MessageSquare size={20} /></div>
              <h3>Online Chat</h3>
              <p>Our community ready to help you.</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FAQ;

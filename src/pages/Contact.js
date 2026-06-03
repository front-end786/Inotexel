import React from 'react';
import useReveal from '../hooks/useReveal';
import './Contact.css';

const Contact = () => {
  useReveal();
  return (
    <section className="contact-section" id="contact">
      <div className="contact-hero reveal">
        <div className="contact-content">
          <p className="contact-subtitle">Contact us anytime</p>
          <h1>Let's start a <span className="highlight">conversation.</span></h1>
          <p className="contact-description">
            Have a project in mind or just want to explore our platform features? 
            Our team is ready to help you streamline your workflow today.
          </p>

          <div className="contact-info-cards">
            <div className="info-card">
              <div className="icon-wrapper email-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
              </div>
              <h3>Email Us</h3>
              <p>hr@inotexel.com</p>
            </div>

            <div className="info-card">
              <div className="icon-wrapper location-icon">
                <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                  <circle cx="12" cy="10" r="3"></circle>
                </svg>
              </div>
              <h3>Visit HQ</h3>
              <p>DHA Phase 4</p>
              <p>Lahore, Pakistan</p>
            </div>
          </div>

          <div className="map-container" style={{ height: '300px' }}>
            <iframe 
              title="InoTexel Location"
              width="100%" 
              height="100%" 
              style={{ border: 0 }} 
              loading="lazy" 
              allowFullScreen 
              referrerPolicy="no-referrer-when-downgrade" 
              src="https://maps.google.com/maps?width=100%25&amp;height=600&amp;hl=en&amp;q=Inotexel,%20Lahore+(InoTexel)&amp;t=&amp;z=14&amp;ie=UTF8&amp;iwloc=B&amp;output=embed">
            </iframe>
          </div>
        </div>

        <div className="contact-form-wrapper">
          <div className="contact-form-card">
            <h2>Get in Touch</h2>
            <p className="form-subtitle">We usually respond within 2 hours.</p>

            <form className="contact-form">
              <div className="form-row">
                <div className="form-group">
                  <label>First Name</label>
                  <input type="text" placeholder="Jane" />
                </div>
                <div className="form-group">
                  <label>Last Name</label>
                  <input type="text" placeholder="Doe" />
                </div>
              </div>

              <div className="form-group">
                <label>Email Address</label>
                <input type="email" placeholder="jane@company.com" />
              </div>

              <div className="form-group">
                <label>Topic</label>
                <select>
                  <option>Product Support</option>
                  <option>Sales Inquiry</option>
                  <option>Partnership</option>
                  <option>Other</option>
                </select>
              </div>

              <div className="form-group">
                <label>Message</label>
                <textarea rows="4" placeholder="Tell us how we can help..."></textarea>
              </div>

              <button type="submit" className="submit-btn">
                Send Message →
              </button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;

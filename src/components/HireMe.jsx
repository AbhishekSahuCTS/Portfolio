import React, { useState } from 'react';
import './HireMe.css';

const HireMe = () => {
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="hireme" className="hireme-section">
      <div className="hireme-header-glass">
        <h2>Hire Me</h2>
        <p>Let’s work together! Explore my services, pricing, and testimonials below.</p>
      </div>
      <div className="hireme-content-grid">
        <div className="hireme-left">
          <div className="hireme-services-glass">
            <h3>Services</h3>
            <ul>
              <li>Full-Stack Web Development</li>
              <li>UI/UX Design & Prototyping</li>
              <li>Cloud & DevOps Solutions</li>
              <li>Consulting & Training</li>
            </ul>
            <h4>Pricing</h4>
            <ul>
              <li>Hourly: $50/hr</li>
              <li>Project: Custom Quote</li>
            </ul>
          </div>
          <div className="hireme-testimonials-glass">
            <h3>Testimonials</h3>
            <blockquote>“Abhishek delivered our project ahead of schedule and exceeded expectations!”</blockquote>
            <blockquote>“Professional, creative, and highly skilled. Highly recommended!”</blockquote>
          </div>
          <div className="hireme-faqs-glass">
            <h3>FAQs</h3>
            <details><summary>What is your typical project timeline?</summary><p>Most projects are delivered in 2–6 weeks, depending on scope.</p></details>
            <details><summary>Do you offer post-launch support?</summary><p>Yes, I provide ongoing support and maintenance.</p></details>
          </div>
          <div className="hireme-portfolio-glass">
            <h3>Portfolio Highlights</h3>
            <div className="hireme-projects">
              <div className="hireme-project-card">
                <h4>Modern Portfolio Website</h4>
                <p>React, Vite, Glassmorphism, Responsive UI</p>
              </div>
              <div className="hireme-project-card">
                <h4>Cloud Dashboard</h4>
                <p>Azure, Node.js, Real-time Analytics</p>
              </div>
              <div className="hireme-project-card">
                <h4>Mobile App Prototype</h4>
                <p>Flutter, Figma, User Testing</p>
              </div>
            </div>
          </div>
          <div className="hireme-download-glass">
            <a href="/AbhishekSahu_Resume.pdf" download className="hireme-download-btn">Download Resume</a>
          </div>
        </div>
        <div className="hireme-right">
          <form className="hireme-form-glass" onSubmit={handleSubmit}>
            <h3>Contact & Project Brief</h3>
            <input type="text" name="name" placeholder="Your Name" required />
            <input type="email" name="email" placeholder="Your Email" required />
            <textarea name="details" placeholder="Project Details" required />
            <input type="text" name="budget" placeholder="Budget (optional)" />
            <input type="text" name="timeline" placeholder="Timeline (optional)" />
            <input type="file" name="file" />
            <button type="submit" className="hireme-send-btn">Send Request</button>
            <a href="mailto:abhishek@email.com?subject=Hiring Inquiry for Abhishek Sahu&body=Hi Abhishek,%0D%0AI'm interested in working with you. Here are my project details:" className="hireme-email-btn">Contact via Email</a>
            <a href="https://calendly.com/abhishek-sahu/discovery-call" target="_blank" rel="noopener noreferrer" className="hireme-calendar-btn">Schedule a Call</a>
            {submitted && <div className="hireme-confirmation">Thanks for reaching out! I’ll get back to you within 24 hours.</div>}
          </form>
        </div>
      </div>
    </section>
  );
};

export default HireMe;

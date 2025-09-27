import './Contact.css';

const Contact = () => (
  <section className="contact" id="contact">
    <h2>Contact</h2>
    <div className="contact-main">
      <div className="contact-info">
        <h3>Drop Me a Message</h3>
        <p>
          Passionate developer open to new opportunities and collaborations. Feel free to reach out for project inquiries, freelance work, or just to connect!
        </p>
        <div className="contact-details">
          <div className="contact-detail">
            <span className="contact-icon">📞</span>
            <span>+91 9876543210</span>
          </div>
          <div className="contact-detail">
            <span className="contact-icon">✉️</span>
            <span>abhisheksahu86579@gmail.com</span>
          </div>
          <div className="contact-detail">
            <span className="contact-icon">📍</span>
            <span>Bhubaneswar, Odisha, India</span>
          </div>
        </div>
      </div>
      <form className="contact-form" action="mailto:abhisheksahu86579@gmail.com" method="POST" encType="text/plain">
        <input type="text" name="name" placeholder="Your Name" required />
        <input type="email" name="email" placeholder="Your Email" required />
        <textarea name="message" placeholder="Your Message" required />
        <button type="submit">Send</button>
      </form>
    </div>
    <div className="contact-footer">
      <div className="contact-social">
        <a href="https://www.linkedin.com/in/abhishek-sahu-6b36161a9/" target="_blank" rel="noopener noreferrer" className="contact-social-icon">in</a>
        <a href="https://github.com/Abhishek-Sahu01" target="_blank" rel="noopener noreferrer" className="contact-social-icon">gh</a>
        <a href="https://instagram.com/" target="_blank" rel="noopener noreferrer" className="contact-social-icon">ig</a>
        <a href="https://behance.net/" target="_blank" rel="noopener noreferrer" className="contact-social-icon">be</a>
      </div>
      <div className="contact-copy">2025 © Abhishek Sahu. All rights reserved.</div>
    </div>
  </section>
);

export default Contact;

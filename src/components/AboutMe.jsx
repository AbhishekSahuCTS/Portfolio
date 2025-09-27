import './AboutMe.css';

const AboutMe = () => (
  <section className="about-me" id="about">
    <div className="about-portrait">
      <img src="/public/Captured%20photo.jpg" alt="Abhishek Sahu" />
    </div>
    <div className="about-content">
      <h2>ABOUT ME</h2>
      <p>
        Passionate developer with experience in full-stack web development, cloud technologies, and problem solving. Skilled in React, Node.js, Azure, and more. Always eager to learn and take on new challenges.
      </p>
      <div className="about-buttons">
        <a href="mailto:abhisheksahu86579@gmail.com" className="about-btn hire">HIRE ME</a>
        <a href="/resume.pdf" className="about-btn resume" target="_blank" rel="noopener noreferrer">RESUME</a>
      </div>
    </div>
  </section>
);

export default AboutMe;
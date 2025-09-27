import './Experience.css';

const experience = [
  {
    company: 'Cognizant Technology Solutions',
    role: 'Programmer Analyst',
    period: 'Sep 2023 - Present',
    details: 'Promoted to Programmer Analyst. Working on enterprise applications, microservices, and cloud solutions.'
  },
  {
    company: 'Cognizant Technology Solutions',
    role: 'Programmer Analyst Trainee',
    period: 'Sep 2022 - Aug 2023',
    details: 'Full-time employee. Developed and maintained Java full stack applications, contributed to microservices use cases.'
  },
  {
    company: 'Cognizant Technology Solutions',
    role: 'Intern - Programmer Analyst Trainee',
    period: 'Mar 2022 - Aug 2022',
    details: 'Internship focused on Java full stack technologies. Built microservices use case and learned enterprise development best practices.'
  }
];

const Experience = () => (
  <section className="experience" id="experience">
    <h2>Experience</h2>
    <div className="experience-list">
      {experience.map((item, idx) => (
        <div className="experience-card" key={idx}>
          <h3>{item.role} @ {item.company}</h3>
          <span>{item.period}</span>
          <p>{item.details}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Experience;

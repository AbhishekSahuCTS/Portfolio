import './Projects.css';

const projects = [
  {
    title: 'CIGNA – PBM Modernization',
    period: 'Nov 23 - Present',
    description: `Modernized legacy Claims Services (ClaimsAdoptionServices, DODServices). Upgraded from Java 8, migrated cloud deployment from PCF to Orchestrator (30% faster), added new features, and integrated with DEERS, DMDC, CHCS, MCSC for secure claim adjudication and eligibility verification. Enabled secure data exchange between external providers and internal adjudication systems.`,
    tech: 'Java, Kotlin, Spring Boot, Maven, RESTful APIs, Kafka, MongoDB, Oracle, Git, GitHub, OpenShift, Orchestrator, Postman, New Relic, Dynatrace',
  },
  {
    title: 'Alexa Rx Claim Tracker',
    description: `Implemented voice search for claim status via Amazon Alexa. Built backend with AWS Lambda and DynamoDB, integrated secure OTP authentication. Won CII Innovation BLUEBOLT championship for the idea.`,
    tech: 'AWS Lambda, DynamoDB, Node.js, Amazon Alexa',
  },
  {
    title: 'Smart Health Monitoring & Management System',
    description: `Developed a web app to track patient health metrics in real-time. Built responsive front-end with ReactJS and scalable backend with MongoDB. Automated alerts for abnormal metrics to reduce risk of missed indicators.`,
    tech: 'ReactJS, MongoDB, JavaScript',
  }
];

const Projects = () => (
  <section className="projects" id="portfolio">
    <h2>Projects</h2>
    <div className="projects-list">
      {projects.map((project, idx) => (
        <div className="project-card" key={idx}>
          <h3>{project.title}</h3>
          {project.period && <span className="period">{project.period}</span>}
          <p>{project.description}</p>
          <span className="tech">{project.tech}</span>
        </div>
      ))}
    </div>
  </section>
);

export default Projects;

import './Achievements.css';

const achievements = [
  {
    title: 'Azure Certified Developer',
    year: '2025',
    description: 'Achieved Microsoft Azure Developer certification.'
  },
  {
    title: 'AWS Cloud Practitioner',
    year: 'Jan 2024',
    description: 'Amazon certification for foundational cloud knowledge.'
  },
  {
    title: 'Hackathon Winner',
    year: '2023',
    description: 'Won 1st place in company-wide hackathon for innovative solution.'
  },
  {
    title: 'GitHub Copilot for Developers',
    year: '2023',
    description: 'GitHub certification for AI-powered coding.'
  },
  {
    title: 'Modern Java – Java 8 Features',
    year: '2022',
    description: 'Udemy certification for advanced Java 8 features.'
  },
  {
    title: 'Employee of the Month',
    year: '2022',
    description: 'Recognized for outstanding performance and teamwork.'
  }
];

const Achievements = () => (
  <section className="achievements" id="achievements">
    <h2>Achievements</h2>
    <div className="achievements-list">
      {achievements.map((item, idx) => (
        <div className="achievement-card" key={idx}>
          <h3>{item.title} <span>({item.year})</span></h3>
          <p>{item.description}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Achievements;

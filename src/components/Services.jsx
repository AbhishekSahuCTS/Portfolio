import './Services.css';

const services = [
  { icon: '🎬', title: 'Video Editing', description: 'Expert in editing and producing engaging video content.' },
  { icon: '📱', title: 'Mobile App Development', description: 'Building cross-platform mobile apps with modern tech.' },
  { icon: '💻', title: 'Desktop App Development', description: 'Creating robust desktop applications for business needs.' },
  { icon: '🖥️', title: 'Programming Languages', description: 'Proficient in Java, JavaScript, Python, Node.js, and more.' },
];

const Services = () => (
  <section className="services" id="services">
    <h2>Services</h2>
    <div className="services-list">
      {services.map((service, idx) => (
        <div className="service-card" key={idx}>
          <div className="service-icon">{service.icon}</div>
          <h3>{service.title}</h3>
          <p>{service.description}</p>
        </div>
      ))}
    </div>
  </section>
);

export default Services;

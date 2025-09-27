import './App.css';
import Navbar from './components/Navbar';
import Hero from './components/Hero';
import AboutMe from './components/AboutMe';
import Projects from './components/Projects';
import Services from './components/Services';
import Experience from './components/Experience';
import Contact from './components/Contact';
import Footer from './components/Footer';
import HireMe from './components/HireMe';

function App() {
  return (
    <div className="portfolio-main">
      <Navbar />
      <Hero />
      <AboutMe />
      <Projects />
      <Services />
      <Experience />
      <Contact />
      <Footer />
      <HireMe />
    </div>
  );
}

export default App;

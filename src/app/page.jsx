import Navbar from '../components/layout/Navbar';
import Footer from '../components/layout/Footer';
import Hero from '../components/sections/Hero';
import Experience from '../components/sections/Experience';
import Projects from '../components/sections/Projects';
import Skills from '../components/sections/Skills';
import Education from '../components/sections/Education';
import Contact from '../components/sections/Contact';
import Certifications from '../components/sections/Certifications';
import Topics from '../components/sections/Topics';
import { portfolio } from '../data/portfolioContent.js';

export default function HomePage() {
  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <Navbar />
      <main id="main-content">
        <Hero />
        <section id="projects" className="section work">
          <h2>{portfolio.headings.projectsEyebrow}</h2>
          <Experience />
          <Projects />
        </section>
        <section id="about" className="section background">
          <h2>{portfolio.headings.experience}</h2>
          <div className="credentials">
            <Education />
            <Certifications />
            <Skills />
          </div>
        </section>
        <Topics />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

import Navigation from './components/Navigation';
import Footer from './components/Footer';
import Hero from './sections/Hero';
import About from './sections/About';
import Skills from './sections/Skills';
import Certifications from './sections/Certifications';
import Experience from './sections/Experience';
import CTA from './sections/CTA';

export default function App() {
  return (
    <div className="min-h-screen bg-off-white">
      <Navigation />
      <main>
        <Hero />
        <About />
        <Skills />
        <Certifications />
        <Experience />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}

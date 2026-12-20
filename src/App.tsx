import { ContactSection } from './components/ContactSection';
import { Footer } from './components/Footer';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { ProjectsSection } from './components/ProjectsSection';
import { ServicesAndProcess } from './components/ServicesAndProcess';

export default function App() {
  return (
    <div className="min-h-screen bg-stone-50 text-stone-900">
      <Navbar />
      <main>
        <Hero />
        <ProjectsSection />
        <ServicesAndProcess />
        <ContactSection />
      </main>
      <Footer />
    </div>
  );
}

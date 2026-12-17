import { Navbar } from '@/components/layout/Navbar';
import { Footer } from '@/components/layout/Footer';
import { Hero } from '@/sections/Hero';
import { About } from '@/sections/About';
import { Skills } from '@/sections/Skills';
import { Projects } from '@/sections/Projects';
import { Experience } from '@/sections/Experience';
import { Contact } from '@/sections/Contact';
import { ToastContainer } from 'react-toastify';
import { CaseStudyPage } from '@/pages/CaseStudyPage';

function App() {
  const caseStudyMatch = window.location.pathname.match(/^\/projetos\/([^/]+)\/?$/);
  const caseStudySlug = caseStudyMatch?.[1];

  useEffect(() => {
    if (caseStudySlug || !window.location.hash) return;
    const section = document.getElementById(window.location.hash.slice(1));
    section?.scrollIntoView();
  }, [caseStudySlug]);

  if (caseStudySlug) {
    return <CaseStudyPage slug={caseStudySlug} />;
  }

  return (
    <div className="min-h-screen bg-bg text-text transition-colors duration-300">
      <Navbar />
      <main>
        <Hero />
        <ToastContainer />
        <About />
        <Skills />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </div>
  );
}

export default App;
import { useEffect } from 'react';

import { useState, useEffect } from 'react';
import { ThemeProvider } from '@/context/ThemeContext';
import { Navbar } from '@/components/Navbar';
import { Hero } from '@/components/Hero';
import { About } from '@/components/About';
import { Skills } from '@/components/Skills';
import { Services } from '@/components/Services';
import { Projects } from '@/components/Projects';
import { Education } from '@/components/Education';
import { Contact } from '@/components/Contact';
import { Footer } from '@/components/Footer';
import { CV } from '@/components/CV';
import { AssistantWidget } from '@/components/AssistantWidget';

export default function App() {
  const [route, setRoute] = useState<string>(window.location.hash.slice(1));

  useEffect(() => {
    if (route === 'cv') {
      window.scrollTo({ top: 0, behavior: 'auto' });
    }
  }, [route]);

  useEffect(() => {
    const onHashChange = () => setRoute(window.location.hash.slice(1));
    window.addEventListener('hashchange', onHashChange);
    return () => window.removeEventListener('hashchange', onHashChange);
  }, []);

  if (route === 'cv') {
    return (
      <ThemeProvider>
        <div className="min-h-screen bg-white dark:bg-slate-950">
          <Navbar />
          <main>
            <CV />
          </main>
          <Footer />
          <AssistantWidget />
        </div>
      </ThemeProvider>
    );
  }

  return (
    <ThemeProvider>
      <div className="min-h-screen bg-white dark:bg-slate-950">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Skills />
          <Services />
          <Projects />
          <Education />
          <Contact />
        </main>
        <Footer />
        <AssistantWidget />
      </div>
    </ThemeProvider>
  );
}

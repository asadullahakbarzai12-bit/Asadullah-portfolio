import { useState, useEffect } from 'react';
import { Menu, X, Moon, Sun, Download } from 'lucide-react';
import { useTheme } from '@/context/ThemeContext';
import { siteSettings } from '@/data/portfolio';

export function Navbar() {
  const { theme, toggleTheme } = useTheme();
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('Home');
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 40);
      const sections = siteSettings.navItems;
      const scrollPos = window.scrollY + 120;
      for (const section of sections) {
        const el = document.getElementById(section.toLowerCase());
        if (el && el.offsetTop <= scrollPos && el.offsetTop + el.offsetHeight > scrollPos) {
          setActiveSection(section);
          break;
        }
      }
    };
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
    setMobileOpen(false);
  };

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled
          ? 'bg-white/80 dark:bg-slate-950/80 backdrop-blur-xl border-b border-slate-200 dark:border-white/10'
          : 'bg-transparent'
      }`}
    >
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
        <button onClick={() => scrollTo('Home')} className="flex items-center gap-2 group">
          <span className="w-14 h-10 overflow-hidden rounded-lg border border-accent-300/40 bg-[#050b14] shadow-sm shadow-accent-500/30 group-hover:scale-105 transition-transform">
            <img src={`${import.meta.env.BASE_URL}lo.png`} alt="Asadullah Akbarzai logo" className="w-full h-full object-contain" width="56" height="40" decoding="async" />
          </span>
          <span className="font-bold text-slate-900 dark:text-white text-sm hidden sm:block">
            Asadullah Akbarzai
          </span>
        </button>

        <div className="hidden md:flex items-center gap-6">
          {siteSettings.navItems.map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
              className={`nav-link relative ${activeSection === item ? 'text-accent-500 dark:text-accent-400' : ''}`}
            >
              {item}
              {activeSection === item && (
                <span className="absolute -bottom-1 left-0 right-0 h-0.5 bg-accent-500 rounded-full" />
              )}
            </button>
          ))}
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={toggleTheme}
            className="w-9 h-9 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300 transition-colors"
            aria-label="Toggle theme"
          >
            {theme === 'light' ? <Moon className="w-4 h-4" /> : <Sun className="w-4 h-4" />}
          </button>
          <a
            href="#cv"
            className="hidden sm:inline-flex btn-primary text-xs px-3 py-2"
          >
            <Download className="w-3.5 h-3.5" />
            CV
          </a>
          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-lg hover:bg-slate-100 dark:hover:bg-white/10 text-slate-600 dark:text-slate-300"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </nav>

      {mobileOpen && (
        <div className="md:hidden bg-white dark:bg-slate-950 border-t border-slate-200 dark:border-white/10 px-4 py-4 space-y-2 animate-fade-in">
          {siteSettings.navItems.map((item) => (
            <button
              key={item}
              onClick={() => scrollTo(item)}
              className={`block w-full text-left px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                activeSection === item
                  ? 'bg-accent-500/10 text-accent-500 dark:text-accent-400'
                  : 'text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-white/5'
              }`}
            >
              {item}
            </button>
          ))}
          <a href="#cv" className="btn-primary w-full justify-center mt-2">
            <Download className="w-4 h-4" />
            Download CV
          </a>
        </div>
      )}
    </header>
  );
}

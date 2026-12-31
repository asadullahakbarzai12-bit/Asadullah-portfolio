import { ArrowRight, Mail, Download, ExternalLink, MapPin, Sparkles } from 'lucide-react';
import { personalInfo, socialLinks } from '@/data/portfolio';
import { getIcon } from '@/lib/icons';
import { HeroScene } from '@/components/HeroScene';

export function Hero() {
  const scrollToProjects = () => {
    document.getElementById('projects')?.scrollIntoView({ behavior: 'smooth' });
  };
  const scrollToContact = () => {
    document.getElementById('contact')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section
      id="home"
      className="relative min-h-screen flex items-center pt-20 overflow-hidden bg-white dark:bg-[#050b14]"
    >
      <HeroScene />

      {/* Background effects */}
      <div className="absolute inset-0 hero-grid opacity-70 dark:opacity-100" />
      <div className="absolute inset-0 dark:bg-slate-950/20">
        <div className="absolute top-1/4 -left-32 w-96 h-96 bg-accent-500/10 dark:bg-accent-500/20 rounded-full blur-3xl animate-glow" />
        <div className="absolute bottom-1/4 -right-32 w-96 h-96 bg-accent-600/10 dark:bg-accent-600/15 rounded-full blur-3xl animate-float" />
        <div className="absolute top-28 right-[18%] w-2 h-2 rounded-full bg-accent-400 shadow-[0_0_18px_rgba(34,211,238,0.8)] animate-pulse" />
        <div className="absolute bottom-32 left-[12%] w-1.5 h-1.5 rounded-full bg-accent-500 shadow-[0_0_14px_rgba(6,182,212,0.8)] animate-pulse" />
      </div>
      <div className="absolute inset-0 dark:bg-[radial-gradient(ellipse_at_center,_transparent_0%,_rgba(2,6,23,0.8)_100%)] pointer-events-none" />

      <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid lg:grid-cols-2 gap-12 items-center py-20">
        {/* Text */}
        <div className="order-2 lg:order-1 animate-fade-in-up">
          <div className="inline-flex items-center gap-2 px-3 py-1.5 rounded-full bg-accent-500/10 border border-accent-500/20 text-accent-600 dark:text-accent-400 text-xs font-medium mb-6 shadow-sm shadow-accent-500/10">
            <span className="w-2 h-2 bg-accent-500 rounded-full animate-pulse" />
            Available for Work
            <Sparkles className="w-3.5 h-3.5" />
          </div>

          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-slate-900 dark:text-white leading-tight mb-3 tracking-tight">
            Hi, I'm{' '}
            <span className="bg-gradient-to-r from-accent-400 to-accent-600 bg-clip-text text-transparent">
              Asadullah Akbarzai
            </span>
          </h1>

          <p className="text-xl sm:text-2xl font-medium text-slate-600 dark:text-slate-400 mb-6">
            Full Stack Web Developer
          </p>

          <p className="text-base text-slate-600 dark:text-slate-400 leading-relaxed mb-8 max-w-xl">
            {personalInfo.bio}
          </p>

          <div className="flex flex-wrap items-center gap-3 mb-8">
            <button onClick={scrollToProjects} className="btn-primary">
              View Projects
              <ArrowRight className="w-4 h-4" />
            </button>
            <button onClick={scrollToContact} className="btn-outline">
              <Mail className="w-4 h-4" />
              Contact Me
            </button>
            <a href="#cv" className="btn-outline">
              <Download className="w-4 h-4" />
              Download CV
            </a>
          </div>

          <div className="flex items-center gap-3">
            {socialLinks.slice(0, 6).map((social) => {
              const IconComp = getIcon(social.icon);
              return (
                <a
                  key={social.name}
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="w-10 h-10 flex items-center justify-center rounded-lg border border-slate-200 dark:border-white/10 text-slate-500 dark:text-slate-400 hover:border-accent-500 hover:text-accent-500 dark:hover:text-accent-400 hover:scale-110 transition-all"
                >
                  <IconComp className="w-4 h-4" />
                </a>
              );
            })}
          </div>
        </div>

        {/* Photo */}
        <div className="order-1 lg:order-2 flex justify-center animate-fade-in">
          <div className="relative py-4">
            <div className="absolute -inset-5 bg-gradient-to-tr from-accent-500/30 to-accent-700/20 rounded-[2rem] blur-2xl animate-glow" />
            <div className="absolute -inset-2 rounded-[1.7rem] border border-accent-400/20 rotate-3 animate-float" />
            <div className="relative w-64 h-80 sm:w-80 sm:h-96 rounded-[1.5rem] overflow-hidden border-2 border-white/30 dark:border-white/10 shadow-2xl photo-shine">
              <img
                src={personalInfo.photoUrl}
                alt="Asadullah Akbarzai"
                className="w-full h-full object-cover"
                loading="eager"
                fetchPriority="high"
                decoding="async"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/55 via-transparent to-white/10" />
              <div className="absolute bottom-0 left-0 right-0 p-5 text-right">
                <p className="text-xs uppercase tracking-[0.2em] text-accent-300 font-semibold">Build · Code · Innovate</p>
              </div>
            </div>

            {/* Experience badge */}
            <div className="absolute -bottom-2 -left-5 glass-card dark:glass-card px-5 py-3 shadow-xl animate-float">
              <p className="text-2xl font-bold text-accent-500 dark:text-accent-400">3+</p>
              <p className="text-xs text-slate-600 dark:text-slate-300">Years Experience</p>
            </div>

            {/* Floating badge */}
            <div className="absolute -top-2 -right-5 glass-card dark:glass-card px-4 py-2.5 shadow-xl animate-float [animation-delay:600ms]">
              <div className="flex items-center gap-2">
                <ExternalLink className="w-4 h-4 text-accent-500" />
                <span className="text-xs font-medium text-slate-600 dark:text-slate-300">Full Stack</span>
              </div>
            </div>
            <div className="absolute bottom-14 -right-8 hidden sm:flex items-center gap-2 rounded-xl bg-slate-950/90 px-3 py-2 text-xs text-slate-200 shadow-xl backdrop-blur-md animate-float [animation-delay:1.2s]">
              <MapPin className="w-3.5 h-3.5 text-accent-400" />
              Khost, Afghanistan
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

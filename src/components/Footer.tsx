import { personalInfo, socialLinks, siteSettings } from '@/data/portfolio';
import { getIcon } from '@/lib/icons';

export function Footer() {
  const scrollTo = (id: string) => {
    document.getElementById(id.toLowerCase())?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <footer className="bg-slate-100 dark:bg-slate-900/80 border-t border-slate-200 dark:border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-3 gap-8 mb-8">
          {/* Brand */}
          <div>
            <div className="flex items-center gap-2 mb-4">
              <span className="w-10 h-10 overflow-hidden rounded-lg border border-accent-300/40 bg-[#050b14] shadow-sm shadow-accent-500/30">
                <img src={`${import.meta.env.BASE_URL}logo.svg`} alt="Asadullah Akbarzai logo" className="w-full h-full object-cover" width="40" height="40" decoding="async" />
              </span>
              <span className="font-bold text-slate-900 dark:text-white">{personalInfo.name}</span>
            </div>
            <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed mb-4">
              {personalInfo.title}
            </p>
            <div className="flex flex-wrap gap-2">
              {socialLinks.slice(0, 6).map((social) => {
                const IconComp = getIcon(social.icon);
                return (
                  <a
                    key={social.name}
                    href={social.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    aria-label={social.name}
                    className="w-8 h-8 flex items-center justify-center rounded-lg bg-slate-200 dark:bg-white/5 text-slate-500 dark:text-slate-400 hover:bg-accent-500 hover:text-slate-950 transition-all hover:scale-110"
                  >
                    <IconComp className="w-4 h-4" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wide mb-4">
              Navigation
            </h3>
            <div className="flex flex-col gap-2">
              {siteSettings.navItems.map((item) => (
                <button
                  key={item}
                  onClick={() => scrollTo(item)}
                  className="text-sm text-slate-600 dark:text-slate-400 hover:text-accent-500 dark:hover:text-accent-400 transition-colors text-left"
                >
                  {item}
                </button>
              ))}
            </div>
          </div>

          {/* Contact */}
          <div>
            <h3 className="text-sm font-semibold text-slate-900 dark:text-white uppercase tracking-wide mb-4">
              Get In Touch
            </h3>
            <div className="flex flex-col gap-2">
              <a href={`mailto:${personalInfo.email}`} className="text-sm text-slate-600 dark:text-slate-400 hover:text-accent-500 dark:hover:text-accent-400 transition-colors">
                {personalInfo.email}
              </a>
              <a href={`tel:${personalInfo.phone.replace(/\s/g, '')}`} className="text-sm text-slate-600 dark:text-slate-400 hover:text-accent-500 dark:hover:text-accent-400 transition-colors">
                {personalInfo.phone}
              </a>
              <p className="text-sm text-slate-600 dark:text-slate-400">{personalInfo.location}</p>
            </div>
          </div>
        </div>

        <div className="pt-8 border-t border-slate-200 dark:border-white/10 text-center">
          <p className="text-sm text-slate-500 dark:text-slate-400">
            &copy; {new Date().getFullYear()} Asadullah Akbarzai. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
}

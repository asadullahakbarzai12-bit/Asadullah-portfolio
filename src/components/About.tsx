import { personalInfo, aboutCards } from '@/data/portfolio';
import { getIcon } from '@/lib/icons';

export function About() {
  return (
    <section id="about" className="section-padding bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 animate-fade-in-up">
          <p className="text-accent-500 dark:text-accent-400 text-sm font-semibold tracking-wide uppercase mb-2">
            About Me
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            Who I Am
          </h2>
        </div>

        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <div className="space-y-4">
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              I'm <span className="font-semibold text-slate-900 dark:text-white">Asadullah Akbarzai</span>,
              a Full Stack Web Developer with 3+ years of experience building modern websites and web applications.
              I'm passionate about creating clean user interfaces, reliable functionality, strong performance,
              and security-focused solutions.
            </p>
            <p className="text-slate-600 dark:text-slate-300 leading-relaxed">
              Currently in my final year at Sheikh Zayed University, I combine academic knowledge with
              hands-on experience to deliver professional, production-ready web solutions. I'm committed to
              continuous technical improvement and staying current with modern development practices.
            </p>
            <div className="flex flex-wrap gap-3 pt-2">
              <a href={`mailto:${personalInfo.email}`} className="btn-outline text-xs">
                {personalInfo.email}
              </a>
              <a href={`tel:${personalInfo.phone.replace(/\s/g, '')}`} className="btn-outline text-xs">
                {personalInfo.phone}
              </a>
            </div>
          </div>

          <div className="grid sm:grid-cols-2 gap-4">
            {aboutCards.map((card) => {
              const IconComp = getIcon(card.icon);
              return (
                <div
                  key={card.label}
                  className="reveal-card glass-card dark:glass-card glass-card-light p-5 hover:scale-[1.03] transition-transform"
                >
                  <div className="w-10 h-10 rounded-lg bg-accent-500/10 flex items-center justify-center mb-3">
                    <IconComp className="w-5 h-5 text-accent-500 dark:text-accent-400" />
                  </div>
                  <p className="text-sm font-medium text-slate-700 dark:text-slate-200">{card.label}</p>
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

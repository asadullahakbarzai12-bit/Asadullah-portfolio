import { education } from '@/data/portfolio';
import { getIcon } from '@/lib/icons';

export function Education() {
  return (
    <section id="education" className="section-padding bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-4xl mx-auto">
        <div className="text-center mb-12 animate-fade-in-up">
          <p className="text-accent-500 dark:text-accent-400 text-sm font-semibold tracking-wide uppercase mb-2">
            Education
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            My Education
          </h2>
        </div>

        <div className="relative">
          {/* Timeline line */}
          <div className="absolute left-4 sm:left-1/2 top-0 bottom-0 w-0.5 bg-accent-500/20 sm:-translate-x-1/2" />

          <div className="space-y-8">
            {education.map((edu, i) => {
              const IconComp = getIcon(edu.icon);
              const isEven = i % 2 === 0;
              return (
                <div
                  key={edu.institution}
                  className={`relative flex items-center gap-6 ${
                    isEven ? 'sm:flex-row' : 'sm:flex-row-reverse'
                  }`}
                >
                  {/* Dot */}
                  <div className="absolute left-4 sm:left-1/2 w-4 h-4 rounded-full bg-accent-500 ring-4 ring-accent-500/20 sm:-translate-x-1/2 z-10" />

                  {/* Content */}
                  <div className={`pl-12 sm:pl-0 sm:w-1/2 ${isEven ? 'sm:pr-12 sm:text-right' : 'sm:pl-12'}`}>
                    <div className="reveal-card glass-card dark:glass-card glass-card-light p-5 hover:scale-[1.02] transition-transform">
                      <div className={`flex items-center gap-3 mb-3 ${isEven ? 'sm:justify-end' : ''}`}>
                        <div className="w-10 h-10 rounded-lg bg-accent-500/10 flex items-center justify-center">
                          <IconComp className="w-5 h-5 text-accent-500 dark:text-accent-400" />
                        </div>
                        <span className="px-2.5 py-1 rounded-full bg-accent-500/10 text-xs font-medium text-accent-600 dark:text-accent-400">
                          {edu.period}
                        </span>
                      </div>
                      <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-1">
                        {edu.institution}
                      </h3>
                      <p className="text-sm font-medium text-accent-600 dark:text-accent-400 mb-2">
                        {edu.degree}
                      </p>
                      <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                        {edu.description}
                      </p>
                    </div>
                  </div>

                  {/* Spacer for the other side on desktop */}
                  <div className="hidden sm:block sm:w-1/2" />
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}

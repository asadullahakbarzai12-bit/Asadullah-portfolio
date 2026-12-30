import { skillCategories } from '@/data/portfolio';
import { getIcon } from '@/lib/icons';

export function Skills() {
  return (
    <section id="skills" className="section-padding bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 animate-fade-in-up">
          <p className="text-accent-500 dark:text-accent-400 text-sm font-semibold tracking-wide uppercase mb-2">
            Technical Skills
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            Technologies I Work With
          </h2>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {skillCategories.map((category) => {
            const CatIcon = getIcon(category.icon);
            return (
              <div
                key={category.title}
                className="reveal-card glass-card dark:glass-card glass-card-light p-6 hover:shadow-lg transition-shadow"
              >
                <div className="flex items-center gap-3 mb-5">
                  <div className="w-10 h-10 rounded-lg bg-accent-500/10 flex items-center justify-center">
                    <CatIcon className="w-5 h-5 text-accent-500 dark:text-accent-400" />
                  </div>
                  <h3 className="text-lg font-semibold text-slate-900 dark:text-white">{category.title}</h3>
                </div>
                <div className="flex flex-wrap gap-2.5">
                  {category.skills.map((skill) => {
                    const SkillIcon = getIcon(skill.icon);
                    return (
                      <div
                        key={skill.name}
                        className="flex items-center gap-2 px-3 py-2 rounded-lg bg-slate-100 dark:bg-white/5 border border-slate-200 dark:border-white/10 hover:border-accent-500 hover:scale-105 transition-all"
                      >
                        <SkillIcon className="w-4 h-4 text-accent-500 dark:text-accent-400" />
                        <span className="text-sm font-medium text-slate-700 dark:text-slate-200">{skill.name}</span>
                      </div>
                    );
                  })}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

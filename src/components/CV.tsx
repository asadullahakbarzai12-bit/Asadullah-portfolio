import { useRef } from 'react';
import { Printer, ArrowLeft, Mail, Phone, MapPin } from 'lucide-react';
import {
  personalInfo,
  skillCategories,
  projects,
  education,
  cvExperience,
  socialLinks,
} from '@/data/portfolio';
import { getIcon } from '@/lib/icons';

export function CV() {
  const printAreaRef = useRef<HTMLDivElement>(null);

  const handlePrint = () => {
    window.print();
  };

  const handleBack = () => {
    window.history.back();
  };

  return (
    <div className="min-h-screen bg-slate-100 dark:bg-slate-950 pt-20 pb-12 px-4 sm:px-6 lg:px-8">
      {/* Toolbar - hidden when printing */}
      <div className="no-print max-w-4xl mx-auto mb-6 flex items-center justify-between gap-4">
        <button
          onClick={handleBack}
          className="inline-flex items-center gap-2 text-sm font-medium text-slate-600 dark:text-slate-300 hover:text-accent-500 dark:hover:text-accent-400 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          Back to Portfolio
        </button>
        <button
          onClick={handlePrint}
          className="btn-primary"
        >
          <Printer className="w-4 h-4" />
          Print / Save as PDF
        </button>
      </div>

      {/* CV Document */}
      <div
        ref={printAreaRef}
        className="cv-document max-w-4xl mx-auto bg-white dark:bg-slate-900 rounded-2xl shadow-2xl border border-slate-200 dark:border-white/10 overflow-hidden"
      >
        {/* Header */}
        <div className="cv-header px-8 sm:px-10 py-10 bg-slate-900 text-white">
          <div className="flex flex-col sm:flex-row items-start sm:items-center gap-6">
            <div className="w-20 h-20 rounded-xl bg-accent-500 flex items-center justify-center text-slate-950 font-bold text-2xl shrink-0">
              AA
            </div>
            <div className="flex-1">
              <h1 className="text-3xl sm:text-4xl font-bold mb-1">{personalInfo.name}</h1>
              <p className="text-lg text-accent-400 font-medium mb-3">{personalInfo.title}</p>
              <div className="flex flex-wrap gap-x-5 gap-y-1.5 text-sm text-slate-300">
                <a href={`mailto:${personalInfo.email}`} className="inline-flex items-center gap-1.5 hover:text-accent-400 transition-colors">
                  <Mail className="w-3.5 h-3.5" />
                  {personalInfo.email}
                </a>
                <a href={`tel:${personalInfo.phone.replace(/\s/g, '')}`} className="inline-flex items-center gap-1.5 hover:text-accent-400 transition-colors">
                  <Phone className="w-3.5 h-3.5" />
                  {personalInfo.phone}
                </a>
                <span className="inline-flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" />
                  {personalInfo.location}
                </span>
              </div>
              {/* Social links with real URLs only */}
              <div className="flex flex-wrap gap-x-4 gap-y-1 mt-3 text-xs text-slate-400">
                {socialLinks
                  .filter((s) => s.url !== '#' && s.url !== '')
                  .map((social) => {
                    const IconComp = getIcon(social.icon);
                    return (
                      <a
                        key={social.name}
                        href={social.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 hover:text-accent-400 transition-colors"
                      >
                        <IconComp className="w-3 h-3" />
                        {social.name}
                      </a>
                    );
                  })}
              </div>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="px-8 sm:px-10 py-8 space-y-8">
          {/* Professional Summary */}
          <section>
            <h2 className="cv-section-title text-accent-600 dark:text-accent-400 text-sm font-bold uppercase tracking-widest mb-3 pb-2 border-b-2 border-accent-500/30">
              Professional Summary
            </h2>
            <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
              {personalInfo.bio} With over {personalInfo.experience.replace(/\+?\s*Years?.*/, '')}+ years of hands-on
              experience, I specialize in building full stack web applications using React.js, Node.js, Laravel, and modern
              database technologies. I am passionate about writing clean, maintainable code and delivering solutions that
              meet both user needs and business goals. Currently in my final year of Computer Science at Sheikh Zayed
              University, I continue to deepen my expertise while taking on freelance and professional projects.
            </p>
          </section>

          {/* Work Experience */}
          <section>
            <h2 className="cv-section-title text-accent-600 dark:text-accent-400 text-sm font-bold uppercase tracking-widest mb-4 pb-2 border-b-2 border-accent-500/30">
              Work Experience
            </h2>
            <div className="space-y-6">
              {cvExperience.map((exp, idx) => (
                <div key={idx}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-2">
                    <h3 className="text-base font-bold text-slate-900 dark:text-white">
                      {exp.role}
                      <span className="font-normal text-slate-500 dark:text-slate-400"> — {exp.company}</span>
                    </h3>
                    <div className="flex flex-col sm:items-end text-xs text-slate-500 dark:text-slate-400">
                      <span className="font-medium">{exp.period}</span>
                      <span>{exp.location}</span>
                    </div>
                  </div>
                  <ul className="space-y-1.5 ml-1">
                    {exp.highlights.map((highlight, hIdx) => (
                      <li
                        key={hIdx}
                        className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed flex gap-2"
                      >
                        <span className="text-accent-500 mt-1.5 w-1.5 h-1.5 rounded-full bg-accent-500 shrink-0" />
                        {highlight}
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </section>

          {/* Technical Skills */}
          <section>
            <h2 className="cv-section-title text-accent-600 dark:text-accent-400 text-sm font-bold uppercase tracking-widest mb-4 pb-2 border-b-2 border-accent-500/30">
              Technical Skills
            </h2>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-8 gap-y-4">
              {skillCategories.map((category) => (
                <div key={category.title}>
                  <h3 className="text-sm font-semibold text-slate-900 dark:text-white mb-2">
                    {category.title}
                  </h3>
                  <div className="flex flex-wrap gap-1.5">
                    {category.skills.map((skill) => (
                      <span
                        key={skill.name}
                        className="text-xs font-medium px-2.5 py-1 rounded-md bg-slate-100 dark:bg-white/5 text-slate-700 dark:text-slate-300 border border-slate-200 dark:border-white/10"
                      >
                        {skill.name}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Notable Projects */}
          <section>
            <h2 className="cv-section-title text-accent-600 dark:text-accent-400 text-sm font-bold uppercase tracking-widest mb-4 pb-2 border-b-2 border-accent-500/30">
              Notable Projects
            </h2>
            <div className="space-y-4">
              {projects.map((project, idx) => (
                <div key={idx} className="flex flex-col gap-1">
                  <div className="flex items-baseline justify-between gap-3">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {project.title}
                    </h3>
                    <span className="text-xs text-slate-400 shrink-0">{project.category}</span>
                  </div>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {project.description}
                  </p>
                  <div className="flex flex-wrap gap-1.5 mt-0.5">
                    {project.technologies.map((tech) => (
                      <span
                        key={tech}
                        className="text-[10px] font-medium px-2 py-0.5 rounded bg-accent-500/10 text-accent-600 dark:text-accent-400"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              ))}
            </div>
          </section>

          {/* Education */}
          <section>
            <h2 className="cv-section-title text-accent-600 dark:text-accent-400 text-sm font-bold uppercase tracking-widest mb-4 pb-2 border-b-2 border-accent-500/30">
              Education
            </h2>
            <div className="space-y-4">
              {education.map((edu, idx) => (
                <div key={idx}>
                  <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1">
                    <h3 className="text-sm font-bold text-slate-900 dark:text-white">
                      {edu.institution}
                    </h3>
                    <span className="text-xs text-slate-500 dark:text-slate-400 font-medium">
                      {edu.period}
                    </span>
                  </div>
                  <p className="text-sm text-accent-600 dark:text-accent-400 font-medium mb-0.5">
                    {edu.degree}
                  </p>
                  <p className="text-sm text-slate-700 dark:text-slate-300 leading-relaxed">
                    {edu.description}
                  </p>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>

      {/* Footer note - screen only */}
      <div className="no-print max-w-4xl mx-auto mt-6 text-center">
        <p className="text-xs text-slate-400 dark:text-slate-500">
          Tip: Click "Print / Save as PDF" and choose "Save as PDF" as the destination to download your CV.
        </p>
      </div>
    </div>
  );
}

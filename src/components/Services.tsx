import { services } from '@/data/portfolio';
import { getIcon } from '@/lib/icons';

export function Services() {
  return (
    <section id="services" className="section-padding bg-slate-50 dark:bg-slate-900/50">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 animate-fade-in-up">
          <p className="text-accent-500 dark:text-accent-400 text-sm font-semibold tracking-wide uppercase mb-2">
            Services
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white">
            What I Offer
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {services.map((service) => {
            const IconComp = getIcon(service.icon);
            return (
              <div
                key={service.title}
                className="reveal-card glass-card dark:glass-card glass-card-light p-6 group hover:scale-[1.02] transition-all hover:shadow-xl"
              >
                <div className="w-12 h-12 rounded-xl bg-gradient-to-br from-accent-500/20 to-accent-700/10 flex items-center justify-center mb-4 group-hover:scale-110 transition-transform">
                  <IconComp className="w-6 h-6 text-accent-500 dark:text-accent-400" />
                </div>
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">
                  {service.title}
                </h3>
                <p className="text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
                  {service.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

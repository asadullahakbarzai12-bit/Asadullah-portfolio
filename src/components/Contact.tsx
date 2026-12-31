import { useState } from 'react';
import { Mail, Phone, MapPin, Send, Loader2, CheckCircle2, ShieldCheck } from 'lucide-react';
import { supabase } from '@/lib/supabase';
import { contactInfo, personalInfo, socialLinks } from '@/data/portfolio';
import { getIcon } from '@/lib/icons';

export function Contact() {
  const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
  const [loading, setLoading] = useState(false);
  const [sent, setSent] = useState(false);
  const [errorMessage, setErrorMessage] = useState('');

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setForm({ ...form, [e.target.name]: e.target.value });
    setErrorMessage('');
    setSent(false);
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMessage('');

    const name = form.name.trim();
    const email = form.email.trim();
    const subject = form.subject.trim();
    const message = form.message.trim();

    if (!name || !email || !subject || !message) {
      setErrorMessage('Please complete all fields before sending.');
      return;
    }
    if (name.length < 2 || subject.length < 2 || message.length < 10) {
      setErrorMessage('Please check the length of your name, subject, and message.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setErrorMessage('Please enter a valid email address.');
      return;
    }

    if (!supabase) {
      setErrorMessage('The contact form is not available right now. Please email me directly.');
      return;
    }

    setLoading(true);
    try {
      const { error } = await supabase.from('contact_messages').insert({
        name,
        email,
        subject,
        message,
      });

      if (error) throw error;

      setSent(true);
      setForm({ name: '', email: '', subject: '', message: '' });
      setTimeout(() => setSent(false), 5000);
    } catch (error) {
      console.error('Contact message submission failed', error);
      setErrorMessage('Unable to send your message right now. Please try again or email me directly.');
    } finally {
      setLoading(false);
    }
  };

  return (
    <section id="contact" className="section-padding bg-white dark:bg-slate-950">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-12 animate-fade-in-up">
          <p className="text-accent-500 dark:text-accent-400 text-sm font-semibold tracking-wide uppercase mb-2">
            Contact
          </p>
          <h2 className="text-3xl sm:text-4xl font-bold text-slate-900 dark:text-white mb-4">
            {contactInfo.heading}
          </h2>
          <p className="text-slate-600 dark:text-slate-400 max-w-2xl mx-auto leading-relaxed">
            {contactInfo.description}
          </p>
        </div>

        <div className="grid lg:grid-cols-5 gap-8">
          {/* Contact info */}
          <div className="lg:col-span-2 space-y-4">
            <a
              href={`mailto:${contactInfo.email}`}
              className="reveal-card flex items-center gap-4 glass-card dark:glass-card glass-card-light p-5 hover:scale-[1.02] transition-transform"
            >
              <div className="w-12 h-12 rounded-xl bg-accent-500/10 flex items-center justify-center flex-shrink-0">
                <Mail className="w-6 h-6 text-accent-500 dark:text-accent-400" />
              </div>
              <div className="min-w-0">
                <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide">Email</p>
                <p className="text-sm font-medium text-slate-900 dark:text-white truncate">{contactInfo.email}</p>
              </div>
            </a>

            <a
              href={`tel:${contactInfo.phone.replace(/\s/g, '')}`}
              className="reveal-card flex items-center gap-4 glass-card dark:glass-card glass-card-light p-5 hover:scale-[1.02] transition-transform"
            >
              <div className="w-12 h-12 rounded-xl bg-accent-500/10 flex items-center justify-center flex-shrink-0">
                <Phone className="w-6 h-6 text-accent-500 dark:text-accent-400" />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide">Phone</p>
                <p className="text-sm font-medium text-slate-900 dark:text-white">{contactInfo.phone}</p>
              </div>
            </a>

            <div className="reveal-card flex items-center gap-4 glass-card dark:glass-card glass-card-light p-5">
              <div className="w-12 h-12 rounded-xl bg-accent-500/10 flex items-center justify-center flex-shrink-0">
                <MapPin className="w-6 h-6 text-accent-500 dark:text-accent-400" />
              </div>
              <div>
                <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide">Location</p>
                <p className="text-sm font-medium text-slate-900 dark:text-white">{personalInfo.location}</p>
              </div>
            </div>

            {/* Social links */}
            <div className="reveal-card glass-card dark:glass-card glass-card-light p-5">
              <p className="text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wide mb-3">Follow Me</p>
              <div className="flex flex-wrap gap-2">
                {socialLinks.map((social) => {
                  const IconComp = getIcon(social.icon);
                  return (
                    <a
                      key={social.name}
                      href={social.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={social.name}
                      className="w-9 h-9 flex items-center justify-center rounded-lg bg-slate-100 dark:bg-white/5 text-slate-500 dark:text-slate-400 hover:bg-accent-500 hover:text-slate-950 transition-all hover:scale-110"
                    >
                      <IconComp className="w-4 h-4" />
                    </a>
                  );
                })}
              </div>
            </div>
          </div>

          {/* Contact form */}
          <div className="lg:col-span-3">
            <form onSubmit={handleSubmit} className="reveal-card glass-card dark:glass-card glass-card-light p-6 sm:p-8 space-y-5 shadow-xl shadow-slate-200/40 dark:shadow-black/20">
              <div className="grid sm:grid-cols-2 gap-5">
                <div>
                  <label htmlFor="contact-name" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    name="name"
                    autoComplete="name"
                    value={form.name}
                    onChange={handleChange}
                    required
                    maxLength={100}
                    className="w-full px-4 py-3 bg-white dark:bg-slate-900/50 border border-slate-300 dark:border-white/10 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all text-sm"
                    placeholder="Your name"
                  />
                </div>
                <div>
                  <label htmlFor="contact-email" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    name="email"
                    autoComplete="email"
                    value={form.email}
                    onChange={handleChange}
                    required
                    maxLength={200}
                    className="w-full px-4 py-3 bg-white dark:bg-slate-900/50 border border-slate-300 dark:border-white/10 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all text-sm"
                    placeholder="you@example.com"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="contact-subject" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Subject
                </label>
                <input
                  id="contact-subject"
                  type="text"
                  name="subject"
                  value={form.subject}
                  onChange={handleChange}
                  required
                  maxLength={200}
                  className="w-full px-4 py-3 bg-white dark:bg-slate-900/50 border border-slate-300 dark:border-white/10 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all text-sm"
                  placeholder="Project inquiry"
                />
              </div>

              <div>
                <label htmlFor="contact-message" className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-1.5">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  value={form.message}
                  onChange={handleChange}
                  required
                  minLength={10}
                  maxLength={2000}
                  rows={5}
                  className="w-full px-4 py-3 bg-white dark:bg-slate-900/50 border border-slate-300 dark:border-white/10 rounded-lg text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-accent-500 focus:border-transparent transition-all text-sm resize-none"
                  placeholder="Tell me about your project..."
                />
              </div>

              {errorMessage && (
                <p role="alert" className="rounded-lg border border-red-500/20 bg-red-500/10 px-4 py-3 text-sm text-red-600 dark:text-red-300">
                  {errorMessage}
                </p>
              )}
              {sent && (
                <p role="status" className="flex items-center gap-2 rounded-lg border border-accent-500/20 bg-accent-500/10 px-4 py-3 text-sm text-accent-700 dark:text-accent-300">
                  <ShieldCheck className="w-4 h-4 flex-shrink-0" />
                  Your message was received securely. I will get back to you soon.
                </p>
              )}

              <button
                type="submit"
                disabled={loading || sent}
                className="btn-primary w-full justify-center py-3 disabled:opacity-60"
              >
                {loading ? (
                  <><Loader2 className="w-4 h-4 animate-spin" /> Sending...</>
                ) : sent ? (
                  <><CheckCircle2 className="w-4 h-4" /> Message Sent!</>
                ) : (
                  <>Send Message <Send className="w-4 h-4" /></>
                )}
              </button>

              <p className="text-xs text-slate-400 dark:text-slate-500 text-center">
                Your information is handled securely and never shared.
              </p>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

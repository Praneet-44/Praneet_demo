import { useState, type FormEvent } from 'react';
import {
  AlertCircle,
  CheckCircle2,
  Github,
  Linkedin,
  Mail,
  Phone,
  Send,
  SlidersHorizontal,
} from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolioData';
import { useRevealOnScroll } from '../hooks/useRevealOnScroll';
import { ShinyText } from './ShinyText';

interface FormErrors {
  name?: string;
  email?: string;
  message?: string;
}

const ENGAGEMENT_TYPES = ['Full-Time Role', 'Internship', 'Freelance Web App', 'UI / Frontend Build'] as const;
const TIMELINE_OPTIONS = ['Immediate', 'Within 1 Month', 'Flexible'] as const;

export function ContactSection() {
  const { ref, revealClass } = useRevealOnScroll<HTMLElement>();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  // Honeypot anti-spam field
  const [companyWebsite, setCompanyWebsite] = useState('');

  // Quick Scope / Hire-Me Configurator state
  const [engagement, setEngagement] = useState<string>(ENGAGEMENT_TYPES[0]);
  const [timeline, setTimeline] = useState<string>(TIMELINE_OPTIONS[0]);

  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'success' | 'error'>('idle');
  const [statusNote, setStatusNote] = useState('');

  const applyConfigurator = () => {
    setMessage(
      `Hi Praneet,\n\nI'm reaching out regarding a ${engagement} opportunity (Timeline: ${timeline}). Let's connect to discuss next steps.`
    );
    setErrors((prev) => ({ ...prev, message: undefined }));
  };

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!name.trim() || name.trim().length < 2) {
      next.name = 'Please enter your name (at least 2 characters).';
    }
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!email.trim() || !emailPattern.test(email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!message.trim() || message.trim().length < 10) {
      next.message = 'Please enter a message (at least 10 characters).';
    }
    return next;
  };

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();

    // Spam honeypot check: silently pretend success without sending
    if (companyWebsite.trim() !== '') {
      setStatus('success');
      setStatusNote('Thank you! Your message has been received.');
      return;
    }

    const validationErrors = validate();
    setErrors(validationErrors);
    if (Object.keys(validationErrors).length > 0) {
      setStatus('error');
      setStatusNote('Please fix the highlighted fields before sending.');
      return;
    }

    setStatus('submitting');
    setStatusNote('');

    const endpoint = PORTFOLIO_DATA.owner.formspreeEndpoint.trim();

    if (endpoint) {
      try {
        const res = await fetch(endpoint, {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json',
            Accept: 'application/json',
          },
          body: JSON.stringify({
            name: name.trim(),
            email: email.trim(),
            message: message.trim(),
          }),
        });

        if (!res.ok) {
          throw new Error(`Submission failed with status ${res.status}`);
        }

        setStatus('success');
        setStatusNote(`Message delivered to ${PORTFOLIO_DATA.owner.email}. Thank you for reaching out!`);
        setName('');
        setEmail('');
        setMessage('');
      } catch {
        setStatus('error');
        setStatusNote(
          `Could not reach the form service right now. Please email ${PORTFOLIO_DATA.owner.email} directly.`
        );
      }
      return;
    }

    // Fallback when Formspree endpoint isn't wired yet: open mailto draft + confirm validation
    const subject = encodeURIComponent(`Portfolio Inquiry from ${name.trim()}`);
    const body = encodeURIComponent(
      `Name: ${name.trim()}\nEmail: ${email.trim()}\n\n${message.trim()}`
    );
    window.location.href = `mailto:${PORTFOLIO_DATA.owner.email}?subject=${subject}&body=${body}`;
    setStatus('success');
    setStatusNote(
      `Validated! Opened your email client addressed to ${PORTFOLIO_DATA.owner.email}. (Add your Formspree ID in src/data/portfolioData.ts for zero-click background submission.)`
    );
  };

  return (
    <section
      id="contact"
      ref={ref}
      className={`border-t border-slate-200/60 dark:border-cyan-500/15 bg-transparent ${revealClass}`}
    >
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 sm:py-20">
        <div>
          <span className="font-mono text-xs font-semibold uppercase tracking-widest text-cyan-700 dark:text-cyan-300">
            06 // Get In Touch
          </span>
          <h2 className="mt-2 text-3xl font-bold tracking-[-0.03em] sm:text-4xl">
            <ShinyText durationSeconds={3.3}>Let&apos;s Build Together</ShinyText>
          </h2>
          <p className="mt-2 max-w-xl text-sm text-slate-700 dark:text-slate-200">
            Open to internships, freelance web projects, and full-time full-stack developer roles.
          </p>
        </div>

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          {/* Left column: Direct contact + Hire-Me Scope Configurator */}
          <div className="space-y-6 lg:col-span-5">
            <div className="rounded-2xl border border-slate-200/90 dark:border-cyan-400/20 bg-white/88 dark:bg-[#090f1d]/78 backdrop-blur-md p-6 shadow-sm space-y-4">
              <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                Direct Channels
              </h3>

              <a
                href={`mailto:${PORTFOLIO_DATA.owner.email}`}
                className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-3.5 text-sm hover:border-cyan-500/50 transition-colors"
              >
                <Mail className="h-4 w-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">Email</div>
                  <div className="font-medium text-slate-900 dark:text-white">
                    {PORTFOLIO_DATA.owner.email}
                  </div>
                </div>
              </a>

              <a
                href={`tel:${PORTFOLIO_DATA.owner.phone.replace(/\s+/g, '')}`}
                className="flex items-center gap-3 rounded-xl border border-slate-200 dark:border-slate-800 bg-slate-50 dark:bg-slate-900/60 p-3.5 text-sm hover:border-cyan-500/50 transition-colors"
              >
                <Phone className="h-4 w-4 text-cyan-600 dark:text-cyan-400 shrink-0" />
                <div>
                  <div className="text-xs text-slate-500 dark:text-slate-400">Phone</div>
                  <div className="font-medium text-slate-900 dark:text-white">
                    {PORTFOLIO_DATA.owner.phone}
                  </div>
                </div>
              </a>

              <div className="grid grid-cols-2 gap-3 pt-1">
                <a
                  href={PORTFOLIO_DATA.owner.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:border-cyan-500/50"
                >
                  <Github className="h-4 w-4" />
                  <span>GitHub</span>
                </a>
                <a
                  href={PORTFOLIO_DATA.owner.linkedin}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-xl border border-slate-200 dark:border-slate-700 px-3 py-2.5 text-xs font-semibold text-slate-800 dark:text-slate-200 hover:border-cyan-500/50"
                >
                  <Linkedin className="h-4 w-4" />
                  <span>LinkedIn</span>
                </a>
              </div>
            </div>

            {/* Quick Hire-Me Brief Configurator */}
            <div className="rounded-2xl border border-slate-200/90 dark:border-cyan-400/20 bg-white/88 dark:bg-[#090f1d]/78 backdrop-blur-md p-6 shadow-sm">
              <div className="flex items-center gap-2">
                <SlidersHorizontal className="h-4 w-4 text-cyan-600 dark:text-cyan-400" />
                <h3 className="text-sm font-bold text-slate-950 dark:text-white">
                  Quick Inquiry Helper
                </h3>
              </div>
              <p className="mt-1 text-xs text-slate-500 dark:text-slate-400">
                Select an engagement type and timeline to pre-fill your message.
              </p>

              <div className="mt-4 space-y-3">
                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Role / Scope
                  </span>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {ENGAGEMENT_TYPES.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setEngagement(item)}
                        className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                          engagement === item
                            ? 'bg-cyan-600 text-white dark:bg-cyan-400 dark:text-slate-950'
                            : 'bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <div>
                  <span className="block font-mono text-[11px] uppercase tracking-wider text-slate-500 dark:text-slate-400">
                    Timeline
                  </span>
                  <div className="mt-1.5 flex flex-wrap gap-1.5">
                    {TIMELINE_OPTIONS.map((item) => (
                      <button
                        key={item}
                        type="button"
                        onClick={() => setTimeline(item)}
                        className={`rounded-lg px-2.5 py-1 text-xs font-medium transition-colors ${
                          timeline === item
                            ? 'bg-slate-900 text-white dark:bg-slate-200 dark:text-slate-950'
                            : 'bg-slate-100 dark:bg-slate-900 text-slate-700 dark:text-slate-300'
                        }`}
                      >
                        {item}
                      </button>
                    ))}
                  </div>
                </div>

                <button
                  type="button"
                  onClick={applyConfigurator}
                  className="mt-2 w-full rounded-xl border border-cyan-500/40 bg-cyan-500/10 py-2 text-xs font-semibold text-cyan-700 dark:text-cyan-300 hover:bg-cyan-500/20 transition-colors"
                >
                  Pre-fill Contact Message
                </button>
              </div>
            </div>
          </div>

          {/* Right column: Validated Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-slate-200/90 dark:border-cyan-400/20 bg-white/88 dark:bg-[#090f1d]/78 backdrop-blur-md p-6 shadow-sm sm:p-8"
            >
              <h3 className="text-lg font-bold text-slate-950 dark:text-white">
                Send a Message
              </h3>

              {/* Honeypot field for bots */}
              <div className="hidden" aria-hidden="true">
                <label htmlFor="company-website">Company Website</label>
                <input
                  id="company-website"
                  name="companyWebsite"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  value={companyWebsite}
                  onChange={(e) => setCompanyWebsite(e.target.value)}
                />
              </div>

              <div className="mt-5 grid gap-5 sm:grid-cols-2">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Your Name
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    required
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Alex Morgan"
                    aria-invalid={Boolean(errors.name)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:border-cyan-500 focus:outline-none"
                  />
                  {errors.name && (
                    <p role="alert" className="mt-1 text-xs text-rose-500">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                  >
                    Email Address
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="you@company.com"
                    aria-invalid={Boolean(errors.email)}
                    className="mt-1.5 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:border-cyan-500 focus:outline-none"
                  />
                  {errors.email && (
                    <p role="alert" className="mt-1 text-xs text-rose-500">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div className="mt-5">
                <label
                  htmlFor="contact-message"
                  className="block text-xs font-semibold text-slate-700 dark:text-slate-200"
                >
                  Message
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  required
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tell me about the role, project scope, or timeline..."
                  aria-invalid={Boolean(errors.message)}
                  className="mt-1.5 w-full rounded-xl border border-slate-300 dark:border-slate-700 bg-slate-50 dark:bg-slate-900 px-3.5 py-2.5 text-sm text-slate-900 dark:text-white placeholder-slate-400 focus:border-cyan-500 focus:outline-none"
                />
                {errors.message && (
                  <p role="alert" className="mt-1 text-xs text-rose-500">
                    {errors.message}
                  </p>
                )}
              </div>

              {status !== 'idle' && statusNote && (
                <div
                  role="status"
                  className={`mt-4 flex items-start gap-2.5 rounded-xl border p-3.5 text-xs ${
                    status === 'success'
                      ? 'border-emerald-500/40 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300'
                      : 'border-rose-500/40 bg-rose-500/10 text-rose-700 dark:text-rose-300'
                  }`}
                >
                  {status === 'success' ? (
                    <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0" />
                  ) : (
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0" />
                  )}
                  <span>{statusNote}</span>
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-3">
                <span className="text-xs text-slate-500 dark:text-slate-400">
                  Delivered to <span className="font-mono">{PORTFOLIO_DATA.owner.email}</span>
                </span>
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  data-cursor="button"
                  className="inline-flex items-center gap-2 rounded-xl bg-slate-900 dark:bg-cyan-400 px-6 py-3 text-sm font-semibold text-white dark:text-slate-950 hover:bg-slate-800 dark:hover:bg-cyan-300 disabled:opacity-60 transition-colors"
                >
                  <Send className="h-4 w-4" />
                  <span>{status === 'submitting' ? 'Sending...' : 'Send Message'}</span>
                </button>
              </div>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
}

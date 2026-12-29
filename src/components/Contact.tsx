import { useState, type FormEvent } from 'react';
import { ArrowUpRight, CheckCircle2, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PERSONAL, type SocialLink } from '../data/personal';
import { Reveal, SectionHeader } from './Reveal';

interface FormFields {
  name: string;
  email: string;
  subject: string;
  message: string;
}

type FormErrors = Partial<Record<keyof FormFields, string>>;

const CONTACT_ENDPOINT =
  (import.meta.env.VITE_CONTACT_ENDPOINT as string | undefined)?.trim() ||
  PERSONAL.contact.formEndpoint.trim();

function SocialIcon({ id }: { id: SocialLink['id'] }) {
  if (id === 'github') return <Github className="w-4 h-4 text-[#0A1120] shrink-0" aria-hidden="true" />;
  if (id === 'linkedin') return <Linkedin className="w-4 h-4 text-[#0A1120] shrink-0" aria-hidden="true" />;
  return <Mail className="w-4 h-4 text-[#0A1120] shrink-0" aria-hidden="true" />;
}

export function Contact() {
  const [fields, setFields] = useState<FormFields>({
    name: '',
    email: '',
    subject: '',
    message: '',
  });
  const [errors, setErrors] = useState<FormErrors>({});
  const [status, setStatus] = useState<'idle' | 'submitting' | 'sent' | 'mailto_ready' | 'error'>(
    'idle',
  );
  const [feedback, setFeedback] = useState<string>('');

  const validate = (): FormErrors => {
    const next: FormErrors = {};
    if (!fields.name.trim() || fields.name.trim().length < 2) {
      next.name = 'Please enter your full name.';
    }
    if (!fields.email.trim()) {
      next.email = 'Please enter your email address.';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(fields.email.trim())) {
      next.email = 'Please enter a valid email address.';
    }
    if (!fields.subject.trim() || fields.subject.trim().length < 3) {
      next.subject = 'Please add a brief subject line.';
    }
    if (!fields.message.trim() || fields.message.trim().length < 10) {
      next.message = 'Please write a message of at least 10 characters.';
    }
    return next;
  };

  const updateField = (key: keyof FormFields, value: string) => {
    setFields((prev) => ({ ...prev, [key]: value }));
    if (errors[key]) {
      setErrors((prev) => ({ ...prev, [key]: undefined }));
    }
    if (status !== 'idle') {
      setStatus('idle');
      setFeedback('');
    }
  };

  const handleSubmit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const validationErrors = validate();
    setErrors(validationErrors);

    if (Object.keys(validationErrors).length > 0) {
      return;
    }

    if (CONTACT_ENDPOINT) {
      try {
        setStatus('submitting');
        const res = await fetch(CONTACT_ENDPOINT, {
          method: 'POST',
          headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
          body: JSON.stringify(fields),
        });
        if (!res.ok) {
          throw new Error(`Submission failed (${res.status})`);
        }
        setStatus('sent');
        setFeedback('Thank you — your message has been sent successfully.');
        setFields({ name: '', email: '', subject: '', message: '' });
      } catch {
        setStatus('error');
        setFeedback(
          `Direct delivery failed. Please email me directly at ${PERSONAL.contact.email}.`,
        );
      }
      return;
    }

    const mailtoSubject = encodeURIComponent(fields.subject.trim());
    const mailtoBody = encodeURIComponent(
      `Name: ${fields.name.trim()}\nEmail: ${fields.email.trim()}\n\n${fields.message.trim()}`,
    );
    window.location.href = `mailto:${PERSONAL.contact.email}?subject=${mailtoSubject}&body=${mailtoBody}`;
    setStatus('mailto_ready');
    setFeedback(
      'Your email client has been opened with this message pre-filled. To enable direct in-page delivery, set VITE_CONTACT_ENDPOINT in your .env file (or contact.formEndpoint in src/data/personal.ts).',
    );
  };

  return (
    <section
      id="contact"
      className="relative bg-[#DFE7F3] py-24 md:py-32 lg:py-40 border-t border-[#FFC7C7]"
    >
      <div className="mx-auto max-w-[1440px] px-6 md:px-12 lg:px-16">
        <SectionHeader
          index="08"
          eyebrow="Contact"
          heading={PERSONAL.contact.heading}
          subtitle={PERSONAL.contact.description}
        />

        <div className="mt-14 md:mt-20 grid grid-cols-1 lg:grid-cols-12 gap-14 lg:gap-16 items-start">
          {/* Left Direct Channels */}
          <Reveal className="lg:col-span-5 space-y-10">
            <div>
              <p className="text-[11px] tracking-[0.26em] uppercase text-[#1E293B] mb-6">
                Direct Channels
              </p>

              <ul className="divide-y divide-[#AAAAAA]/55 border-y border-[#AAAAAA]/55">
                {PERSONAL.socials.map((social) => (
                  <li key={social.id}>
                    <a
                      href={social.href}
                      target={social.external ? '_blank' : undefined}
                      rel={social.external ? 'noopener noreferrer' : undefined}
                      aria-label={social.ariaLabel}
                      className="group py-6 flex items-center justify-between gap-4 hover:pl-2 transition-all duration-300"
                    >
                      <div className="flex items-center gap-4 min-w-0">
                        <span className="w-10 h-10 shrink-0 bg-[#F6F6F6] border border-[#FFC7C7] flex items-center justify-center group-hover:bg-[#FFC7C7] transition-colors">
                          <SocialIcon id={social.id} />
                        </span>
                        <div className="min-w-0">
                          <span className="block text-[10px] tracking-[0.24em] uppercase text-[#24344D]">
                            {social.label}
                          </span>
                          <span className="block font-editorial text-xl md:text-2xl text-[#0A1120] truncate">
                            {social.handle}
                          </span>
                        </div>
                      </div>
                      <ArrowUpRight
                        className="w-4 h-4 shrink-0 text-[#1E293B] group-hover:text-[#0A1120] transition-colors"
                        aria-hidden="true"
                      />
                    </a>
                  </li>
                ))}
              </ul>
            </div>

            <div className="text-xs leading-relaxed text-[#1E293B] space-y-1.5">
              <p className="text-[#0A1120] font-medium uppercase tracking-[0.22em] text-[10px]">
                Based in {PERSONAL.location}
              </p>
              <p>{PERSONAL.availability}</p>
            </div>
          </Reveal>

          {/* Right Validated Contact Form */}
          <Reveal delay={0.1} className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="border border-[#FFC7C7] bg-[#F6F6F6] p-7 sm:p-10 md:p-12 space-y-7 shadow-[0_24px_55px_-28px_rgba(170,170,170,0.55)]"
            >
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-7">
                <div>
                  <label
                    htmlFor="contact-name"
                    className="block text-[10px] font-medium tracking-[0.24em] uppercase text-[#182640] mb-2.5"
                  >
                    Full Name <span className="text-[#0A1120]">*</span>
                  </label>
                  <input
                    id="contact-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={fields.name}
                    onChange={(e) => updateField('name', e.target.value)}
                    aria-invalid={Boolean(errors.name)}
                    aria-describedby={errors.name ? 'contact-name-error' : undefined}
                    placeholder="Your name"
                    className="w-full bg-transparent border-b border-[#AAAAAA] py-3 text-sm text-[#0A1120] placeholder:text-[#24344D] focus:border-[#0A1120] focus:outline-none transition-colors"
                  />
                  {errors.name && (
                    <p id="contact-name-error" role="alert" className="mt-2 text-xs text-[#9E3A3A] font-medium">
                      {errors.name}
                    </p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="contact-email"
                    className="block text-[10px] font-medium tracking-[0.24em] uppercase text-[#182640] mb-2.5"
                  >
                    Email Address <span className="text-[#0A1120]">*</span>
                  </label>
                  <input
                    id="contact-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={fields.email}
                    onChange={(e) => updateField('email', e.target.value)}
                    aria-invalid={Boolean(errors.email)}
                    aria-describedby={errors.email ? 'contact-email-error' : undefined}
                    placeholder="you@example.com"
                    className="w-full bg-transparent border-b border-[#AAAAAA] py-3 text-sm text-[#0A1120] placeholder:text-[#24344D] focus:border-[#0A1120] focus:outline-none transition-colors"
                  />
                  {errors.email && (
                    <p id="contact-email-error" role="alert" className="mt-2 text-xs text-[#9E3A3A] font-medium">
                      {errors.email}
                    </p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="contact-subject"
                  className="block text-[10px] font-medium tracking-[0.24em] uppercase text-[#182640] mb-2.5"
                >
                  Subject <span className="text-[#0A1120]">*</span>
                </label>
                <input
                  id="contact-subject"
                  name="subject"
                  type="text"
                  value={fields.subject}
                  onChange={(e) => updateField('subject', e.target.value)}
                  aria-invalid={Boolean(errors.subject)}
                  aria-describedby={errors.subject ? 'contact-subject-error' : undefined}
                  placeholder="Collaboration, project idea, or hello"
                  className="w-full bg-transparent border-b border-[#AAAAAA] py-3 text-sm text-[#0A1120] placeholder:text-[#334155] focus:border-[#0A1120] focus:outline-none transition-colors"
                />
                {errors.subject && (
                  <p id="contact-subject-error" role="alert" className="mt-2 text-xs text-[#9E3A3A] font-medium">
                    {errors.subject}
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="contact-message"
                  className="block text-[10px] font-medium tracking-[0.24em] uppercase text-[#182640] mb-2.5"
                >
                  Message <span className="text-[#0A1120]">*</span>
                </label>
                <textarea
                  id="contact-message"
                  name="message"
                  rows={5}
                  value={fields.message}
                  onChange={(e) => updateField('message', e.target.value)}
                  aria-invalid={Boolean(errors.message)}
                  aria-describedby={errors.message ? 'contact-message-error' : undefined}
                  placeholder="Share a little context about what you're building or exploring..."
                  className="w-full bg-transparent border-b border-[#AAAAAA] py-3 text-sm text-[#0A1120] placeholder:text-[#334155] focus:border-[#0A1120] focus:outline-none transition-colors resize-y"
                />
                {errors.message && (
                  <p id="contact-message-error" role="alert" className="mt-2 text-xs text-[#9E3A3A] font-medium">
                    {errors.message}
                  </p>
                )}
              </div>

              {feedback && (
                <div
                  role="status"
                  aria-live="polite"
                  className={`flex items-start gap-3 border p-4 text-xs leading-relaxed ${
                    status === 'error'
                      ? 'border-[#9E3A3A]/50 text-[#9E3A3A] bg-[#FFE2E2]'
                      : 'border-[#FFC7C7] text-[#0A1120] bg-[#FFE2E2]/70'
                  }`}
                >
                  {status !== 'error' && (
                    <CheckCircle2 className="w-4 h-4 shrink-0 mt-0.5" aria-hidden="true" />
                  )}
                  <p>{feedback}</p>
                </div>
              )}

              <div className="pt-2 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <button
                  type="submit"
                  disabled={status === 'submitting'}
                  className="group btn-gradient-cool inline-flex items-center justify-center gap-3 px-8 py-3.5 text-[11px] font-semibold tracking-[0.24em] uppercase disabled:opacity-50 cursor-pointer"
                >
                  <span>
                    {status === 'submitting'
                      ? 'Sending...'
                      : CONTACT_ENDPOINT
                        ? 'Send Message'
                        : 'Compose Email'}
                  </span>
                  <Send
                    className="w-3.5 h-3.5 transition-transform duration-300 group-hover:translate-x-0.5"
                    aria-hidden="true"
                  />
                </button>

                <span className="text-[10px] tracking-[0.18em] uppercase text-[#1E293B]">
                  {CONTACT_ENDPOINT
                    ? 'Direct delivery enabled'
                    : 'Routes via mailto until endpoint is configured'}
                </span>
              </div>
            </form>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

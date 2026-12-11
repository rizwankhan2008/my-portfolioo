import { useState } from 'react';
import { motion } from 'motion/react';
import { Check, Copy, Github, Linkedin, Mail, Send } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface ContactProps {
  onPlaceholderAction: (message: string) => void;
}

export function Contact({ onPlaceholderAction }: ContactProps) {
  const { socials } = PORTFOLIO_DATA;
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [message, setMessage] = useState('');
  const [copiedField, setCopiedField] = useState<string | null>(null);
  const [status, setStatus] = useState<'idle' | 'error' | 'sent'>('idle');
  const [feedback, setFeedback] = useState('');

  const handleCopy = async (label: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedField(label);
      window.setTimeout(() => setCopiedField(null), 2000);
    } catch {
      onPlaceholderAction(`${label}: ${value}`);
    }
  };

  const handleSocialClick = (e: React.MouseEvent, network: string) => {
    if (socials.isPlaceholder) {
      e.preventDefault();
      onPlaceholderAction(
        `Replace the ${network} placeholder URL in src/data/portfolio.ts with your live profile link.`
      );
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedMessage = message.trim();

    if (!trimmedName || !trimmedEmail || !trimmedMessage) {
      setStatus('error');
      setFeedback('Please fill out your name, email address, and message before sending.');
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setStatus('error');
      setFeedback('Please enter a valid email address.');
      return;
    }

    setStatus('sent');
    setFeedback(
      `Thank you, ${trimmedName}. Your message is ready—connect your form endpoint or email in src/data/portfolio.ts to receive submissions directly.`
    );
    setName('');
    setEmail('');
    setMessage('');
  };

  return (
    <section id="contact" className="py-20 md:py-28">
      <div className="mx-auto max-w-6xl px-6">
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className="grid grid-cols-1 gap-12 lg:grid-cols-12"
        >
          {/* Left Column: Direct Placeholders */}
          <div className="lg:col-span-5">
            <p className="font-mono text-xs font-medium text-blue-400">07. Contact</p>
            <h2 className="mt-3 font-display text-3xl font-bold tracking-tight text-white sm:text-4xl">
              Let&apos;s Build Something Together.
            </h2>
            <p className="mt-4 text-base leading-relaxed text-slate-400">
              Open to internship opportunities, collaborative student projects, and connecting with
              fellow engineers and mentors.
            </p>

            <div className="mt-8 space-y-3 border-t border-white/[0.08] pt-8">
              {/* Email placeholder row */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#0A0F19] px-4 py-3.5">
                <a
                  href={`mailto:${socials.email}`}
                  onClick={(e) => {
                    if (socials.isPlaceholder) {
                      e.preventDefault();
                      onPlaceholderAction(
                        'Replace the email placeholder in src/data/portfolio.ts with your real email address.'
                      );
                    }
                  }}
                  className="flex min-w-0 items-center gap-3 text-sm text-slate-200 hover:text-white"
                >
                  <Mail className="h-4 w-4 shrink-0 text-blue-400" />
                  <span className="truncate">{socials.email}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('Email', socials.email)}
                  aria-label="Copy email address"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  {copiedField === 'Email' ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* LinkedIn placeholder row */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#0A0F19] px-4 py-3.5">
                <a
                  href={socials.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => handleSocialClick(e, 'LinkedIn')}
                  className="flex min-w-0 items-center gap-3 text-sm text-slate-200 hover:text-white"
                >
                  <Linkedin className="h-4 w-4 shrink-0 text-blue-400" />
                  <span className="truncate">{socials.linkedinHandle}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('LinkedIn', socials.linkedinUrl)}
                  aria-label="Copy LinkedIn profile URL"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  {copiedField === 'LinkedIn' ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>

              {/* GitHub placeholder row */}
              <div className="flex items-center justify-between gap-3 rounded-xl border border-white/[0.08] bg-[#0A0F19] px-4 py-3.5">
                <a
                  href={socials.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  onClick={(e) => handleSocialClick(e, 'GitHub')}
                  className="flex min-w-0 items-center gap-3 text-sm text-slate-200 hover:text-white"
                >
                  <Github className="h-4 w-4 shrink-0 text-blue-400" />
                  <span className="truncate">{socials.githubHandle}</span>
                </a>
                <button
                  type="button"
                  onClick={() => handleCopy('GitHub', socials.githubUrl)}
                  aria-label="Copy GitHub profile URL"
                  className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-white/10 text-slate-400 transition-colors hover:bg-white/[0.06] hover:text-white"
                >
                  {copiedField === 'GitHub' ? (
                    <Check className="h-4 w-4 text-emerald-400" />
                  ) : (
                    <Copy className="h-4 w-4" />
                  )}
                </button>
              </div>
            </div>
          </div>

          {/* Right Column: Contact Form */}
          <div className="lg:col-span-7">
            <form
              onSubmit={handleSubmit}
              noValidate
              className="rounded-2xl border border-white/[0.08] bg-[#0A0F19] p-6 sm:p-8"
            >
              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <label htmlFor="contact-name" className="block text-xs font-medium text-slate-300">
                    Name
                  </label>
                  <input
                    id="contact-name"
                    type="text"
                    value={name}
                    onChange={(e) => {
                      setName(e.target.value);
                      if (status !== 'idle') setStatus('idle');
                    }}
                    placeholder="Your name"
                    className="mt-2 w-full rounded-lg border border-white/12 bg-[#05070B] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                </div>

                <div>
                  <label htmlFor="contact-email" className="block text-xs font-medium text-slate-300">
                    Email
                  </label>
                  <input
                    id="contact-email"
                    type="email"
                    value={email}
                    onChange={(e) => {
                      setEmail(e.target.value);
                      if (status !== 'idle') setStatus('idle');
                    }}
                    placeholder="you@example.com"
                    className="mt-2 w-full rounded-lg border border-white/12 bg-[#05070B] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                  />
                </div>
              </div>

              <div className="mt-5">
                <label htmlFor="contact-message" className="block text-xs font-medium text-slate-300">
                  Message
                </label>
                <textarea
                  id="contact-message"
                  rows={5}
                  value={message}
                  onChange={(e) => {
                    setMessage(e.target.value);
                    if (status !== 'idle') setStatus('idle');
                  }}
                  placeholder="Tell me about an opportunity, project idea, or question..."
                  className="mt-2 w-full resize-y rounded-lg border border-white/12 bg-[#05070B] px-4 py-3 text-sm text-white placeholder:text-slate-500 focus:border-blue-500 focus:outline-none"
                />
              </div>

              {status !== 'idle' && (
                <div
                  role="status"
                  className={`mt-4 rounded-lg border px-4 py-3 text-xs leading-relaxed ${
                    status === 'error'
                      ? 'border-rose-500/30 bg-rose-500/10 text-rose-200'
                      : 'border-emerald-500/30 bg-emerald-500/10 text-emerald-200'
                  }`}
                >
                  {feedback}
                </div>
              )}

              <div className="mt-6 flex flex-wrap items-center justify-between gap-4">
                <p className="text-xs text-slate-500">
                  Direct form validation enabled · No spam or third-party trackers.
                </p>
                <button
                  type="submit"
                  className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-500 whitespace-nowrap shrink-0"
                >
                  <Send className="h-4 w-4" />
                  <span>Send Message</span>
                </button>
              </div>
            </form>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

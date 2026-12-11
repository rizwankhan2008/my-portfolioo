import { useState } from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Download, Github, Linkedin, User } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface HeroProps {
  onDownloadResume: () => void;
  onSocialPlaceholderClick: (network: string) => void;
}

export function Hero({ onDownloadResume, onSocialPlaceholderClick }: HeroProps) {
  const { personal, socials } = PORTFOLIO_DATA;
  const [imageError, setImageError] = useState(false);

  const handleSocialLink = (e: React.MouseEvent<HTMLAnchorElement>, network: string) => {
    if (socials.isPlaceholder) {
      e.preventDefault();
      onSocialPlaceholderClick(network);
    }
  };

  return (
    <section id="top" className="relative overflow-hidden border-b border-white/[0.08] pt-14 pb-16 md:pt-20 md:pb-24">
      {/* Subtle architectural background grid and restrained cobalt glow */}
      <div aria-hidden="true" className="bg-grid-architectural pointer-events-none absolute inset-0 opacity-60" />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-32 left-1/2 h-[480px] w-[760px] -translate-x-1/2 rounded-full opacity-40 blur-3xl"
        style={{
          background:
            'radial-gradient(ellipse at center, rgba(37, 99, 235, 0.22) 0%, rgba(99, 102, 241, 0.08) 45%, transparent 75%)',
        }}
      />

      <div className="relative z-10 mx-auto max-w-6xl px-6">
        <div className="grid grid-cols-1 items-stretch gap-12 lg:grid-cols-12">
          {/* Left Column: Typography Hierarchy & CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="flex flex-col justify-between lg:col-span-7"
          >
            <div>
              {/* Architectural AIML Student Badge (clean framed label, no pulsing dots or rounded pill) */}
              <div className="mb-6 inline-flex items-center gap-3 border border-blue-500/30 bg-blue-500/[0.07] px-3.5 py-1.5 rounded-md">
                <span className="font-mono text-xs font-medium text-blue-300">{personal.badgeLabel}</span>
                <span aria-hidden="true" className="text-slate-600">/</span>
                <span className="text-xs font-medium text-slate-300">{personal.university}</span>
              </div>

              <p className="mb-3 text-sm font-medium tracking-wide text-slate-300">
                {personal.fullName}
                <span aria-hidden="true" className="mx-2 text-slate-600">·</span>
                <span className="text-blue-400">{personal.role}</span>
              </p>

              <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-[3.5rem] lg:leading-[1.08]">
                {personal.heroHeadline}
                <span className="mt-2 block bg-gradient-to-r from-slate-100 via-blue-100 to-blue-400 bg-clip-text text-transparent">
                  {personal.heroSubheadline}
                </span>
              </h1>

              <p className="mt-6 max-w-[62ch] text-base leading-relaxed text-slate-300 sm:text-[17px]">
                {personal.shortIntro}
              </p>
            </div>

            {/* Action Row */}
            <div className="mt-9 flex flex-wrap items-center gap-4">
              <a
                href="#projects"
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg bg-blue-600 px-6 py-3 text-sm font-semibold text-white transition-colors duration-150 hover:bg-blue-500 whitespace-nowrap shrink-0"
              >
                <span>View My Projects</span>
                <ArrowRight className="h-4 w-4" />
              </a>

              <button
                type="button"
                onClick={onDownloadResume}
                className="inline-flex min-h-[44px] items-center gap-2 rounded-lg border border-white/15 bg-white/[0.04] px-6 py-3 text-sm font-semibold text-slate-100 backdrop-blur-md transition-colors duration-150 hover:border-white/25 hover:bg-white/[0.08] whitespace-nowrap shrink-0"
              >
                <Download className="h-4 w-4 text-blue-400" />
                <span>Download Resume</span>
              </button>

              <div className="flex items-center gap-2 sm:ml-2">
                <a
                  href={socials.githubUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="GitHub Profile"
                  onClick={(e) => handleSocialLink(e, 'GitHub')}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 transition-colors duration-150 hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
                >
                  <Github className="h-5 w-5" />
                </a>
                <a
                  href={socials.linkedinUrl}
                  target="_blank"
                  rel="noreferrer"
                  aria-label="LinkedIn Profile"
                  onClick={(e) => handleSocialLink(e, 'LinkedIn')}
                  className="inline-flex h-11 w-11 items-center justify-center rounded-lg border border-white/10 bg-white/[0.03] text-slate-300 transition-colors duration-150 hover:border-white/25 hover:bg-white/[0.08] hover:text-white"
                >
                  <Linkedin className="h-5 w-5" />
                </a>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Profile Portrait Frame */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, delay: 0.08, ease: [0.16, 1, 0.3, 1] }}
            className="lg:col-span-5"
          >
            <div className="relative h-full min-h-[340px] overflow-hidden rounded-2xl border border-white/[0.1] bg-[#0B101B] sm:min-h-[400px]">
              {!imageError ? (
                <img
                  src={personal.profileImage}
                  alt={`${personal.fullName} profile placeholder`}
                  referrerPolicy="no-referrer"
                  onError={() => setImageError(true)}
                  className="h-full w-full object-cover object-center"
                />
              ) : (
                <div className="flex h-full min-h-[340px] flex-col items-center justify-center gap-3 bg-gradient-to-b from-[#0E1525] to-[#080B12] p-8 text-center">
                  <div className="flex h-16 w-16 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04]">
                    <User className="h-8 w-8 text-blue-400" />
                  </div>
                  <p className="text-sm font-medium text-slate-200">{personal.fullName}</p>
                  <p className="text-xs text-slate-400">Profile photo placeholder</p>
                </div>
              )}

              {/* Contrast Scrim & Minimal Glass Caption */}
              <div className="pointer-events-none absolute inset-x-0 bottom-0 bg-gradient-to-t from-[#05070B]/95 via-[#05070B]/60 to-transparent p-5">
                <div className="flex items-center justify-between gap-4 border border-white/10 bg-[#0A0F1A]/75 px-4 py-3 rounded-xl backdrop-blur-md">
                  <div>
                    <p className="text-sm font-semibold text-white">{personal.fullName}</p>
                    <p className="text-xs text-slate-300">
                      {personal.university} · {personal.location}
                    </p>
                  </div>
                  <span className="font-mono text-[11px] text-slate-400 whitespace-nowrap">
                    Photo Placeholder
                  </span>
                </div>
              </div>
            </div>
          </motion.div>
        </div>

        {/* Full-Width 4-Column Academic Summary Strip */}
        <motion.div
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.16, ease: [0.16, 1, 0.3, 1] }}
          className="mt-14 grid grid-cols-1 divide-y divide-white/[0.08] rounded-xl border border-white/[0.08] bg-[#0A0E17]/80 sm:grid-cols-2 sm:divide-x sm:divide-y-0 lg:grid-cols-4"
        >
          <div className="p-5">
            <p className="text-xs font-medium text-slate-400">Institution</p>
            <p className="mt-1.5 font-display text-base font-semibold text-white">
              {personal.university}
            </p>
            <p className="mt-0.5 text-xs text-slate-400">{personal.location}</p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-slate-400">Degree &amp; Branch</p>
            <p className="mt-1.5 font-display text-base font-semibold text-white">
              {personal.degree} in AIML
            </p>
            <p className="mt-0.5 text-xs text-slate-400">Artificial Intelligence &amp; ML</p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-slate-400">Academic Standing</p>
            <p className="mt-1.5 font-display text-base font-semibold tabular-nums text-white">
              {personal.semester}
            </p>
            <p className="mt-0.5 text-xs text-slate-400">Currently pursuing</p>
          </div>
          <div className="p-5">
            <p className="text-xs font-medium text-slate-400">Core Direction</p>
            <p className="mt-1.5 font-display text-base font-semibold text-white">
              AI &amp; Software Dev
            </p>
            <p className="mt-0.5 text-xs text-slate-400">Web interfaces &amp; problem solving</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

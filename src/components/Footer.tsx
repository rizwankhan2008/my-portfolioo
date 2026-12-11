import { Github, Linkedin, Mail } from 'lucide-react';
import { PORTFOLIO_DATA } from '../data/portfolio';

interface FooterProps {
  onPlaceholderAction: (message: string) => void;
}

export function Footer({ onPlaceholderAction }: FooterProps) {
  const { personal, socials } = PORTFOLIO_DATA;
  const year = new Date().getFullYear();

  const handleLink = (e: React.MouseEvent, label: string) => {
    if (socials.isPlaceholder) {
      e.preventDefault();
      onPlaceholderAction(
        `Update your ${label} placeholder in src/data/portfolio.ts to connect your profile.`
      );
    }
  };

  return (
    <footer className="border-t border-white/[0.08] bg-[#04060A] py-10">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-6 px-6 sm:flex-row sm:items-center">
        <div>
          <p className="font-display text-sm font-semibold text-white">
            Designed &amp; Built by {personal.firstName}.
          </p>
          <p className="mt-1 text-xs text-slate-500">
            &copy; {year} {personal.fullName}. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={socials.githubUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="GitHub"
            onClick={(e) => handleLink(e, 'GitHub')}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] text-slate-400 transition-colors hover:border-white/20 hover:text-white"
          >
            <Github className="h-4 w-4" />
          </a>
          <a
            href={socials.linkedinUrl}
            target="_blank"
            rel="noreferrer"
            aria-label="LinkedIn"
            onClick={(e) => handleLink(e, 'LinkedIn')}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] text-slate-400 transition-colors hover:border-white/20 hover:text-white"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={`mailto:${socials.email}`}
            aria-label="Email"
            onClick={(e) => handleLink(e, 'Email')}
            className="inline-flex h-10 w-10 items-center justify-center rounded-lg border border-white/[0.08] text-slate-400 transition-colors hover:border-white/20 hover:text-white"
          >
            <Mail className="h-4 w-4" />
          </a>
        </div>
      </div>
    </footer>
  );
}

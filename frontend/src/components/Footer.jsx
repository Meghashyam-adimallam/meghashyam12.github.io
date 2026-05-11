import { Github, Linkedin, Mail } from "lucide-react";
import { profile } from "../data/mock";

export const Footer = () => {
  return (
    <footer
      className="relative border-t border-white/5 py-10"
      data-testid="site-footer"
    >
      <div className="max-w-7xl mx-auto px-6 md:px-10 flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
        <div>
          <p className="font-display text-sm text-white font-semibold tracking-tight">
            {profile.name}
            <span className="text-cyan-400">.</span>
          </p>
          <p className="font-mono text-[11px] uppercase tracking-widest text-neutral-500 mt-1">
            AI/ML Engineer · LLM Systems · {new Date().getFullYear()}
          </p>
        </div>

        <div className="flex items-center gap-3">
          <a
            href={`mailto:${profile.email}`}
            aria-label="Email"
            className="inline-flex items-center justify-center h-9 w-9 rounded-full border border-white/10 hover:border-white/25 text-neutral-300 hover:text-white transition-colors duration-200"
            data-testid="footer-email"
          >
            <Mail className="h-4 w-4" />
          </a>
          <a
            href={profile.linkedin}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="LinkedIn"
            className="inline-flex items-center justify-center h-9 w-9 rounded-full border border-white/10 hover:border-white/25 text-neutral-300 hover:text-white transition-colors duration-200"
            data-testid="footer-linkedin"
          >
            <Linkedin className="h-4 w-4" />
          </a>
          <a
            href={profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="GitHub"
            className="inline-flex items-center justify-center h-9 w-9 rounded-full border border-white/10 hover:border-white/25 text-neutral-300 hover:text-white transition-colors duration-200"
            data-testid="footer-github"
          >
            <Github className="h-4 w-4" />
          </a>
        </div>

        <p className="font-mono text-[11px] text-neutral-600">
          Designed & built with intent.
        </p>
      </div>
    </footer>
  );
};

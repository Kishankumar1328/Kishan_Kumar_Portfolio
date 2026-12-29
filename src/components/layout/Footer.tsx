import { PERSON } from '@/data/social-links';

export function Footer() {
  return (
    <footer className="border-t border-[var(--border-color)] bg-gradient-to-r from-[var(--bg-primary)] via-[var(--palette-powder-blue)]/25 to-[var(--palette-pastel-mint)]/25 py-10">
      <div className="container-shell flex flex-col sm:flex-row items-center justify-between gap-6 text-[14px] text-[var(--text-secondary)]">
        <div className="flex items-center gap-3">
          <span className="size-2 rounded-full bg-[var(--accent-primary)]" aria-hidden="true" />
          <p>© 2026 {PERSON.canonicalName} • AI / ML Engineer</p>
        </div>

        <div className="flex items-center gap-6 font-medium">
          <a
            href="https://github.com/Kishankumar1328"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--accent-primary)] transition-colors"
          >
            GitHub
          </a>
          <a
            href="https://www.linkedin.com/in/kishankumar1328/"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--accent-primary)] transition-colors"
          >
            LinkedIn
          </a>
          <a
            href="https://gitlab.com/krss132005"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[var(--accent-primary)] transition-colors"
          >
            GitLab
          </a>
          <a
            href="mailto:krss132005@gmail.com"
            className="hover:text-[var(--accent-primary)] transition-colors"
          >
            Email
          </a>
        </div>
      </div>
    </footer>
  );
}

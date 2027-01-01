import { scrollToTarget } from "@/hooks/useLenis";

const linkClass =
  "w-fit uppercase tracking-[0.1em] underline decoration-border underline-offset-4 transition-colors hover:text-accent hover:decoration-accent";

export default function Footer({ onContact }) {
  return (
    <footer
      data-testid="footer"
      className="manuscript-footer-pad border-t border-border bg-background px-[16px] py-[36px] font-mono text-[10px] text-text-secondary"
    >
      <div className="manuscript-footer-inner">
        <div className="flex flex-col gap-[26px] border border-border bg-secondary/40 p-6 sm:flex-row sm:items-center sm:gap-[48px] sm:p-8">
          <div className="flex shrink-0 items-center gap-[16px]">
            <span className="flex h-[44px] w-[44px] shrink-0 items-center justify-center border border-border bg-background font-serif text-[18px] text-accent">
              S.
            </span>
            <div>
              <strong className="block font-serif text-[15px] font-bold normal-case tracking-normal text-foreground">
                Shiwam
              </strong>
              <span className="mt-[2px] block text-[10px] uppercase tracking-[0.16em] text-muted-foreground">
                AI Engineer · B.Tech CSE (AI/ML)
              </span>
            </div>
          </div>

          <nav aria-label="Footer navigation" className="grid grid-cols-2 gap-x-[36px] gap-y-[12px] sm:grid-cols-3">
            <button data-testid="footer-link-about" onClick={() => scrollToTarget("#about")} className={linkClass}>
              About
            </button>
            <button data-testid="footer-link-skills" onClick={() => scrollToTarget("#skills")} className={linkClass}>
              Skills
            </button>
            <button data-testid="footer-link-certificates" onClick={() => scrollToTarget("#certificates")} className={linkClass}>
              Certificates
            </button>
            <button data-testid="footer-link-experience" onClick={() => scrollToTarget("#experience")} className={linkClass}>
              Experience
            </button>
            <button data-testid="footer-link-education" onClick={() => scrollToTarget("#education")} className={linkClass}>
              Education
            </button>
            <button
              data-testid="footer-contact-button"
              onClick={onContact}
              className={`${linkClass} text-accent`}
            >
              Contact
            </button>
            <button data-testid="footer-link-projects" onClick={() => scrollToTarget("#projects")} className={linkClass}>
              Projects
            </button>
          </nav>
        </div>
      </div>
    </footer>
  );
}

import { FileDown, Moon, Sun } from "lucide-react";
import { scrollToTarget } from "@/hooks/useLenis";
import { useScrollSpy } from "@/hooks/useTheme";
import { NAV_ITEMS, NAV_IDS } from "@/lib/nav";
import { API_BASE } from "@/lib/api";

export default function Sidebar({ theme, onToggleTheme, onContact }) {
  const active = useScrollSpy(NAV_IDS);

  return (
    <aside
      data-active-section={active || "about"}
      className="archive-sidebar fixed inset-y-0 left-0 z-10 hidden flex-col justify-between overflow-y-auto border-r border-border transition-colors duration-200 min-[901px]:flex"
    >
      <div>
        <button data-testid="sidebar-brand-button" onClick={() => scrollToTarget(0)} className="block w-full text-left">
          <span className="block border-b border-border pb-[18px] font-serif text-[30px] leading-none tracking-normal text-foreground transition-colors hover:text-accent">
            FOLIO.01
          </span>
          <span className="mb-[48px] mt-[12px] block font-mono text-[10px] uppercase tracking-[0.12em] text-muted-foreground">
            Vol. 2026 / Portfolio
          </span>
        </button>

        <nav data-testid="sidebar-nav" className="flex flex-col gap-[12px]" aria-label="Sections">
          {NAV_ITEMS.map(({ id, index, label }) => {
            const isActive = active === id;
            return (
              <button
                key={id}
                data-testid={`nav-item-${id}`}
                onClick={() => scrollToTarget(`#${id}`)}
                aria-current={isActive ? "true" : "false"}
                className={`-mx-2 flex items-center gap-[12px] border-l-[3px] px-[14px] py-[8px] text-left font-mono text-[13px] uppercase tracking-[0.04em] transition-all duration-150 ${
                  isActive
                    ? "border-accent bg-accent/10 font-bold text-foreground"
                    : "border-transparent text-muted-foreground hover:bg-tertiary/60 hover:text-foreground"
                }`}
              >
                <span className="text-[10px] text-accent">{index}</span>
                <span>{label}</span>
              </button>
            );
          })}
        </nav>
      </div>

      <div className="flex flex-col gap-[12px]">
        <button
          data-testid="sidebar-contact-button"
          onClick={onContact}
          className="w-full border border-border px-[16px] py-[11px] font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-text-secondary transition-colors hover:border-accent hover:text-foreground"
        >
          Get in touch
        </button>

        <button
          data-testid="theme-toggle-button"
          onClick={onToggleTheme}
          className="flex w-full items-center justify-center gap-[10px] border border-border px-[16px] py-[11px] font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-text-secondary transition-colors hover:border-accent hover:text-foreground"
        >
          {theme === "dark" ? <Moon size={14} /> : <Sun size={14} />}
          {theme === "dark" ? "Dark mode" : "Light mode"}
        </button>

        <a
          data-testid="resume-pdf-button"
          href={`${API_BASE}/resume`}
          download
          className="pdf-button flex w-full items-center justify-center gap-[8px] px-[20px] py-[13px] font-mono text-[10px] font-bold uppercase tracking-[0.14em]"
        >
          <FileDown size={14} aria-hidden="true" />
          Resume PDF
        </a>
      </div>
    </aside>
  );
}

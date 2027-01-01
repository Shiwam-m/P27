import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AtSign, Menu, Moon, Sun, X } from "lucide-react";
import { scrollToTarget } from "@/hooks/useLenis";
import { useScrollSpy } from "@/hooks/useTheme";
import { NAV_ITEMS, NAV_IDS } from "@/lib/nav";
import { API_BASE } from "@/lib/api";

export default function MobileNav({ theme, onToggleTheme, onContact }) {
  const [open, setOpen] = useState(false);
  const active = useScrollSpy(NAV_IDS);

  const go = (id) => {
    setOpen(false);
    setTimeout(() => scrollToTarget(id ? `#${id}` : 0), 60);
  };

  return (
    <>
      <header className="-mx-4 mb-[20px] flex items-center justify-between gap-3 border-b border-border bg-sidebar px-4 py-3 min-[901px]:hidden">
        <button data-testid="mobile-brand-button" onClick={() => go(null)} className="font-serif text-[20px] leading-none tracking-[0.04em] text-foreground">
          FOLIO.01
        </button>
        <div className="flex items-center gap-2">
          <button
            data-testid="theme-toggle-button-mobile"
            onClick={onToggleTheme}
            aria-label="Toggle theme"
            className="inline-flex items-center gap-1 border border-border px-2.5 py-1.5 font-mono text-[9px] font-bold uppercase tracking-[0.12em] text-text-secondary transition-colors hover:border-text-secondary hover:text-foreground"
          >
            {theme === "dark" ? <Sun size={12} /> : <Moon size={12} />}
          </button>
          <a
            data-testid="mobile-resume-header-button"
            href={`${API_BASE}/resume`}
            download
            className="pdf-button px-3 py-[7px] font-mono text-[9px] font-bold uppercase tracking-[0.14em]"
          >
            PDF
          </a>
          <button
            data-testid="mobile-menu-button"
            onClick={() => setOpen(true)}
            aria-label="Open menu"
            className="border border-border p-1.5 text-text-secondary transition-colors hover:border-text-secondary hover:text-foreground"
          >
            <Menu size={15} />
          </button>
        </div>
      </header>

      <AnimatePresence>
        {open && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-50 flex flex-col bg-sidebar p-6"
            data-testid="mobile-menu"
          >
            <div className="flex items-center justify-between border-b border-border pb-4">
              <span className="font-serif text-[24px] leading-none tracking-[0.04em] text-foreground">FOLIO.01</span>
              <button
                data-testid="mobile-menu-close-button"
                onClick={() => setOpen(false)}
                aria-label="Close menu"
                className="border border-border p-2 text-text-secondary transition-colors hover:text-foreground"
              >
                <X size={14} />
              </button>
            </div>

            <nav className="mt-8 flex flex-col gap-2" aria-label="Sections">
              {NAV_ITEMS.map(({ id, index, label }) => {
                const isActive = active === id;
                return (
                  <button
                    key={id}
                    data-testid={`mobile-nav-item-${id}`}
                    onClick={() => go(id)}
                    className={`flex items-center gap-3 border-l-[3px] py-3 text-left font-mono text-[13px] uppercase tracking-[0.04em] transition-colors ${
                      isActive
                        ? "border-accent bg-accent/10 pl-3 font-bold text-foreground"
                        : "border-transparent text-text-secondary"
                    }`}
                  >
                    <span className="text-[10px] text-accent">{index}</span>
                    <span>{label}</span>
                  </button>
                );
              })}
            </nav>

            <div className="mt-auto flex flex-col gap-3">
              <button
                data-testid="mobile-contact-button"
                onClick={() => {
                  setOpen(false);
                  onContact();
                }}
                className="flex items-center justify-center gap-2 border-2 border-hard bg-paper px-4 py-3 font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-foreground"
              >
                <AtSign size={13} className="text-accent" /> Contact
              </button>
              <a
                data-testid="mobile-resume-button"
                href={`${API_BASE}/resume`}
                download
                className="pdf-button block w-full px-4 py-3.5 text-center font-mono text-[10px] font-bold uppercase tracking-[0.14em]"
              >
                Resume PDF
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}

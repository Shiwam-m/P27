import { useEffect, useRef, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { Plus, X } from "lucide-react";

const ROWS = [
  { label: "NAME:", value: "Shiwam" },
  { label: "LOCATION:", value: "Delhi, India" },
  { label: "INSTITUTION:", value: "KCC ITM (AKTU)" },
  {
    label: "EMAIL:",
    value: "shiwammaddheshiya@gmail.com",
    href: "mailto:shiwammaddheshiya@gmail.com",
    testid: "profile-email-link",
  },
  {
    label: "LINKEDIN:",
    value: "shiwam-m",
    href: "https://www.linkedin.com/in/shiwam-m",
    testid: "profile-linkedin-link",
  },
  {
    label: "GITHUB:",
    value: "shiwam-m",
    href: "https://github.com/shiwam-m",
    testid: "profile-github-link",
  },
];

export default function ProfileCard() {
  const [open, setOpen] = useState(true);
  const manualClosedAtTop = useRef(false);
  const pinnedScrollY = useRef(null);

  useEffect(() => {
    const onScroll = () => {
      const y = window.scrollY;

      if (y <= 220) {
        pinnedScrollY.current = null;
        if (!manualClosedAtTop.current) {
          setOpen(true);
        }
      } else if (pinnedScrollY.current === null) {
        setOpen(false);
      } else if (Math.abs(y - pinnedScrollY.current) > 80) {
        pinnedScrollY.current = null;
        setOpen(false);
      }
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const handleClose = () => {
    setOpen(false);
    pinnedScrollY.current = null;
    if (window.scrollY <= 220) {
      manualClosedAtTop.current = true;
    }
  };

  const handleOpen = () => {
    setOpen(true);
    if (window.scrollY <= 220) {
      manualClosedAtTop.current = false;
      pinnedScrollY.current = null;
    } else {
      pinnedScrollY.current = window.scrollY;
    }
  };

  return (
    <AnimatePresence mode="wait">
      {open ? (
        <motion.aside
          key="metadata-card"
          initial={{ opacity: 0, y: -10, scale: 0.98 }}
          animate={{ opacity: 1, y: 0, scale: 1 }}
          exit={{ opacity: 0, y: -10, scale: 0.98 }}
          transition={{ duration: 0.18 }}
          data-testid="profile-card"
          className="author-metadata-panel shadow-hard-card fixed z-[18] hidden border border-hard bg-paper px-[22px] pb-[22px] pt-[24px] font-mono max-[1179px]:bottom-[104px] max-[1179px]:right-[24px] max-[1179px]:top-auto max-[1179px]:w-[300px] min-[901px]:block"
        >
          <button
            data-testid="profile-card-close-button"
            onClick={handleClose}
            aria-label="Close author metadata"
            className="surface-soft absolute right-[8px] top-[8px] grid h-[26px] w-[26px] place-items-center border border-border p-0 text-text-secondary transition-colors hover:text-accent"
          >
            <X size={14} />
          </button>

          <h2 className="mb-[18px] border-b-2 border-foreground pb-[10px] font-mono text-[13px] font-extrabold uppercase leading-none tracking-[0.08em] text-foreground">
            Author Metadata
          </h2>

          <dl className="m-0 grid gap-0">
            {ROWS.map((row) => (
              <div
                key={row.label}
                className="grid grid-cols-[max-content_minmax(0,1fr)] items-baseline gap-[8px] border-b border-border py-[12px]"
              >
                <dt className="text-[10px] uppercase tracking-[0.06em] text-text-secondary">
                  {row.label}
                </dt>
                <dd className="m-0 overflow-hidden break-words text-right text-[10px] font-extrabold leading-[1.35] text-foreground">
                  {row.href ? (
                    <a
                      data-testid={row.testid}
                      href={row.href}
                      target={row.href.startsWith("mailto:") ? undefined : "_blank"}
                      rel="noreferrer"
                      className="no-underline underline-offset-[3px] hover:text-accent hover:underline"
                    >
                      {row.value}
                    </a>
                  ) : (
                    row.value
                  )}
                </dd>
              </div>
            ))}
          </dl>
        </motion.aside>
      ) : (
        <motion.button
          key="contact-pill"
          initial={{ opacity: 0, y: -8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.16 }}
          data-testid="profile-contact-trigger-button"
          onClick={handleOpen}
          className="author-metadata-panel-collapsed fixed z-[18] hidden items-center gap-[8px] border border-border bg-paper/95 px-[16px] py-[10px] font-mono text-[10px] font-extrabold uppercase tracking-[0.08em] text-text-secondary backdrop-blur-md transition-colors hover:border-accent hover:text-foreground max-[1179px]:bottom-[96px] max-[1179px]:right-[24px] max-[1179px]:top-auto min-[901px]:inline-flex"
        >
          Author info
          <Plus size={12} aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

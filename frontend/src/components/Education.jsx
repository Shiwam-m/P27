import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, ChevronLeft, ChevronRight } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const KCC_URL = "https://www.kccitm.edu.in/";

// Swap or add real photos anytime inside frontend/public/kcc/ and list them here
const CAMPUS_PHOTOS = [
  {
    src: "/kcc/kcc-library.jpg",
    alt: "Central Library atrium at KCC Institute of Technology & Management",
    caption: "Fig 5.1 / KCC ITM — Central Library",
  },
  {
    src: "/kcc/kcc-seminar.jpg",
    alt: "Seminar room at KCC Institute of Technology & Management",
    caption: "Fig 5.2 / KCC ITM — Seminar Hall",
  },
  {
    src: "/kcc/kcc-auditorium.jpg",
    alt: "Auditorium at KCC Institute of Technology & Management",
    caption: "Fig 5.3 / KCC ITM — Auditorium",
  },
  {
    src: "/kcc/kcc-lecture.jpg",
    alt: "Lecture hall at KCC Institute of Technology & Management",
    caption: "Fig 5.4 / KCC ITM — Lecture Hall",
  },
];

export default function Education() {
  const [index, setIndex] = useState(0);
  const current = CAMPUS_PHOTOS[index];

  const prev = () => setIndex((i) => (i - 1 + CAMPUS_PHOTOS.length) % CAMPUS_PHOTOS.length);
  const next = () => setIndex((i) => (i + 1) % CAMPUS_PHOTOS.length);

  const onKeyDown = (e) => {
    if (e.key === "ArrowLeft") prev();
    if (e.key === "ArrowRight") next();
  };

  return (
    <section id="education" data-testid="education-section" className="mt-[46px] scroll-mt-[36px] pt-[8px] max-[560px]:mt-[30px]">
      <SectionHeading index="05" title="Academic Background" />
      <Reveal>
        <article
          data-testid="education-card"
          className="grid grid-cols-1 items-start gap-[30px] min-[901px]:grid-cols-[minmax(250px,0.95fr)_minmax(280px,1fr)] min-[901px]:gap-[48px]"
        >
          <figure
            tabIndex={0}
            onKeyDown={onKeyDown}
            aria-label="KCC Institute of Technology & Management campus gallery"
            className="group relative m-0 -rotate-[1.5deg] border border-border bg-secondary p-[14px] pb-[16px] shadow-polaroid transition-transform duration-200 hover:-translate-y-[2px] hover:rotate-0 focus:outline-none focus-visible:ring-1 focus-visible:ring-accent"
          >
            <span aria-hidden="true" className="polaroid-tape pointer-events-none absolute z-[2]" />

            <div className="relative aspect-[4/3] overflow-hidden bg-background">
              <AnimatePresence mode="wait">
                <motion.img
                  key={current.src}
                  src={current.src}
                  alt={current.alt}
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.22 }}
                  className="block h-full w-full object-cover brightness-[0.92] transition-transform duration-300 group-hover:scale-[1.02]"
                />
              </AnimatePresence>

              {/* Prev / Next arrows */}
              <button
                type="button"
                onClick={prev}
                data-testid="education-photo-prev"
                aria-label="Previous campus photo"
                className="absolute left-2 top-1/2 z-[1] grid h-7 w-7 -translate-y-1/2 place-items-center border border-border bg-paper/85 text-foreground opacity-85 backdrop-blur-sm transition-colors hover:border-accent hover:text-accent"
              >
                <ChevronLeft size={15} />
              </button>
              <button
                type="button"
                onClick={next}
                data-testid="education-photo-next"
                aria-label="Next campus photo"
                className="absolute right-2 top-1/2 z-[1] grid h-7 w-7 -translate-y-1/2 place-items-center border border-border bg-paper/85 text-foreground opacity-85 backdrop-blur-sm transition-colors hover:border-accent hover:text-accent"
              >
                <ChevronRight size={15} />
              </button>

              {/* Photo counter pill */}
              <span className="absolute bottom-2 right-2 z-[1] border border-border bg-paper/85 px-1.5 py-0.5 font-mono text-[9px] font-bold tracking-[0.1em] text-foreground backdrop-blur-sm">
                {index + 1} / {CAMPUS_PHOTOS.length}
              </span>
            </div>

            <figcaption className="mt-[12px] text-center font-serif text-[12px] italic text-text-secondary">
              {current.caption}
            </figcaption>

            {/* Indicator dots */}
            <div className="mt-2.5 flex items-center justify-center gap-2" role="tablist" aria-label="Select campus photo">
              {CAMPUS_PHOTOS.map((photo, i) => (
                <button
                  key={photo.src}
                  type="button"
                  role="tab"
                  aria-selected={i === index}
                  aria-label={`Show ${photo.caption}`}
                  onClick={() => setIndex(i)}
                  className={`h-1.5 transition-all ${
                    i === index ? "w-5 bg-accent" : "w-1.5 bg-border hover:bg-text-secondary"
                  }`}
                />
              ))}
            </div>
          </figure>

          <div className="grid gap-[24px] pt-[6px] max-[900px]:pt-0">
            <a
              href={KCC_URL}
              target="_blank"
              rel="noreferrer"
              data-testid="education-institution-link"
              className="shadow-hard-institution group/link block border-2 border-hard bg-secondary px-[24px] py-[20px] font-sans text-[17px] font-bold leading-[1.35] text-foreground no-underline transition-all duration-150"
            >
              <span className="mb-[10px] flex items-center justify-between font-mono text-[10px] font-bold uppercase tracking-[0.14em] text-accent">
                Institutional Link
                <ArrowUpRight
                  size={14}
                  aria-hidden="true"
                  className="transition-transform duration-150 group-hover/link:-translate-y-0.5 group-hover/link:translate-x-0.5"
                />
              </span>
              KCC Institute of Technology &amp; Management
            </a>

            <p className="m-0 text-[14px] leading-[1.55] text-text-secondary">
              Completed a <mark className="archive-mark">B.Tech in Computer Science and Engineering (AI/ML)</mark> at
              KCC ITM (AKTU), Greater Noida, UP — <mark className="archive-mark">2022 — 2026</mark>.
            </p>
          </div>
        </article>
      </Reveal>
    </section>
  );
}

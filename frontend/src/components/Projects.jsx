import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { LoadingBlock, ErrorBlock, EmptyBlock } from "./DataState";
import { fetchProjects, useResource } from "@/lib/api";

const INITIAL_VISIBLE = 4;

export default function Projects() {
  const { data, loading, error, retry } = useResource(fetchProjects);
  const [expandedSlug, setExpandedSlug] = useState(null);
  const [showAll, setShowAll] = useState(false);

  const toggle = (key) => setExpandedSlug((prev) => (prev === key ? null : key));

  const visibleProjects = data ? (showAll ? data : data.slice(0, INITIAL_VISIBLE)) : [];
  const hasMoreInList = data && data.length > INITIAL_VISIBLE;

  return (
    <section id="projects" data-testid="projects-section" className="mt-[46px] scroll-mt-[36px] max-[560px]:mt-[30px]">
      <SectionHeading index="03" title="Projects" />

      {loading && <LoadingBlock testid="projects-loading" label="Loading projects" />}
      {error && (
        <ErrorBlock
          message="Couldn't load projects right now. Make sure the backend server is running and try again."
          onRetry={retry}
          testid="projects-error"
        />
      )}
      {!loading && !error && (!data || data.length === 0) && (
        <EmptyBlock message="No projects yet." testid="projects-empty" />
      )}

      {!loading && !error && data && (
        <div className="grid gap-[18px]">
          <div className="grid grid-cols-12 gap-[20px] max-[600px]:gap-[15px]">
            {visibleProjects.map((project, i) => {
              const key = project.slug || project.id || String(i);
              const isExpanded = expandedSlug === key;
              const isOddLast = i === visibleProjects.length - 1 && visibleProjects.length % 2 === 1;
              const isWide = i % 4 === 0 || i % 4 === 3;
              const colClass = isOddLast
                ? "col-span-full"
                : isWide
                ? "col-span-7 max-[600px]:col-span-full"
                : "col-span-5 max-[600px]:col-span-full";

              return (
                <Reveal key={key} delay={(i % 2) * 0.05} className={colClass}>
                  <article
                    data-testid={`project-card-${key}`}
                    className={`relative flex h-full min-w-0 flex-col break-words border border-border px-[18px] py-[16px] ${
                      isWide || isOddLast ? "bg-secondary shadow-archive-sm" : "surface-soft"
                    }`}
                  >
                    <p className="mb-[8px] mr-[24px] font-mono text-[10px] uppercase leading-[1.35] tracking-[0.16em] text-accent">
                      {project.category || project.tags?.[0] || "PROJECT"}
                    </p>

                    <h3 className="mb-[14px]">
                      <button
                        type="button"
                        onClick={() => toggle(key)}
                        aria-expanded={isExpanded}
                        className="block w-full cursor-pointer border-0 bg-transparent p-0 text-left font-serif text-[clamp(20px,1.6vw,25px)] font-[650] leading-[1.1] text-foreground transition-colors hover:text-accent"
                      >
                        {project.title}
                        <span className="absolute right-[10px] top-[5px] p-[6px] font-mono text-[18px] leading-none" aria-hidden="true">
                          {isExpanded ? "−" : "+"}
                        </span>
                      </button>
                    </h3>

                    <p className="mb-[16px] text-[13px] text-text-secondary">{project.description}</p>

                    <AnimatePresence initial={false}>
                      {isExpanded && project.details?.length > 0 && (
                        <motion.ul
                          initial={{ opacity: 0, height: 0 }}
                          animate={{ opacity: 1, height: "auto" }}
                          exit={{ opacity: 0, height: 0 }}
                          transition={{ duration: 0.2 }}
                          className="mb-[14px] space-y-1.5 overflow-hidden border-t border-border-subtle pt-3 text-[13px] leading-[1.6] text-text-secondary"
                        >
                          {project.details.map((line, idx) => (
                            <li key={idx} className="flex items-start gap-2">
                              <span className="mt-[7px] h-1 w-1 shrink-0 rounded-full bg-accent" aria-hidden="true" />
                              <span>{line}</span>
                            </li>
                          ))}
                        </motion.ul>
                      )}
                    </AnimatePresence>

                    <div className="mt-auto flex flex-wrap items-center justify-between gap-[6px] border-t border-border pt-[10px]">
                      <div className="flex flex-wrap gap-[6px] font-mono">
                        {project.tags?.map((tag) => (
                          <span key={tag} className="surface-soft border border-border px-[7px] py-[2px] text-[9px] uppercase text-foreground">
                            {tag}
                          </span>
                        ))}
                      </div>
                      {project.repo_url && (
                        <a
                          data-testid={`project-repo-link-${key}`}
                          href={project.repo_url}
                          target="_blank"
                          rel="noreferrer"
                          className="font-mono text-[10px] font-bold uppercase text-foreground no-underline transition-colors hover:text-accent"
                        >
                          Repo ↗
                        </a>
                      )}
                    </div>
                  </article>
                </Reveal>
              );
            })}
          </div>

          <div className="mt-1 flex justify-center">
            {hasMoreInList ? (
              <button
                type="button"
                data-testid="projects-show-more-button"
                onClick={() => setShowAll((prev) => !prev)}
                className="show-more-button inline-flex items-center gap-[10px] px-[18px] py-[11px] font-mono text-[10px] font-extrabold uppercase tracking-[0.14em]"
              >
                {showAll ? "Show Less ↑" : "Show More →"}
              </button>
            ) : (
              <a
                data-testid="projects-show-more-button"
                href="https://github.com/shiwam-m?tab=repositories"
                target="_blank"
                rel="noreferrer"
                className="show-more-button inline-flex items-center gap-[10px] px-[18px] py-[11px] font-mono text-[10px] font-extrabold uppercase tracking-[0.14em] no-underline"
              >
                Show More →
              </a>
            )}
          </div>
        </div>
      )}
    </section>
  );
}

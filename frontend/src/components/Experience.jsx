import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";
import { LoadingBlock, ErrorBlock, EmptyBlock } from "./DataState";
import { fetchExperience, useResource } from "@/lib/api";

export default function Experience() {
  const { data, loading, error, retry } = useResource(fetchExperience);

  return (
    <section id="experience" data-testid="experience-section" className="mt-[46px] scroll-mt-[36px] max-[560px]:mt-[30px]">
      <SectionHeading index="02" title="Work Experience" />

      {loading && <LoadingBlock testid="experience-loading" label="Loading experience" />}
      {error && (
        <ErrorBlock
          message="Couldn't load experience right now. Make sure the backend server is running and try again."
          onRetry={retry}
          testid="experience-error"
        />
      )}
      {!loading && !error && (!data || data.length === 0) && (
        <EmptyBlock message="No experience entries yet." testid="experience-empty" />
      )}

      {!loading && !error && data && (
        <div className="grid gap-[24px]">
          {data.map((job, i) => (
            <Reveal key={job.slug || job.id || i} delay={i * 0.06}>
              <article
                data-testid={`experience-card-${job.company.toLowerCase().replace(/[^a-z0-9]+/g, "-")}`}
                className={`relative border border-border px-[30px] pb-[28px] pt-[34px] max-[560px]:px-[18px] max-[560px]:pb-[20px] max-[560px]:pt-[62px] ${
                  i % 2 === 1 ? "bg-paper-muted" : "bg-secondary"
                }`}
              >
                <span className="absolute right-0 top-0 border-b border-l border-border px-[18px] py-[14px] font-mono text-[9px] uppercase text-text-secondary max-[560px]:left-0 max-[560px]:border-l-0 max-[560px]:text-left">
                  {job.period}
                </span>

                <p className="mb-[10px] font-mono text-[10px] uppercase tracking-[0.16em] text-accent">
                  {job.company}
                  {job.location && job.location !== "[Location]" ? ` · ${job.location}` : ""}
                </p>
                <h3 className="mb-[18px] max-w-[760px] font-serif text-[22px] font-bold leading-[1.08] text-foreground">
                  {job.role}
                </h3>

                {job.bullets?.length > 0 && (
                  <ul className="m-0 max-w-[760px] list-disc space-y-[10px] pl-[1.15em] text-[13px] leading-[1.6] text-text-secondary">
                    {job.bullets.map((bullet, j) => (
                      <li key={j}>{bullet}</li>
                    ))}
                  </ul>
                )}

                {job.tech?.length > 0 && (
                  <div className="mt-[16px] flex flex-wrap gap-[6px] font-mono">
                    {job.tech.map((t) => (
                      <span key={t} className="surface-soft border border-border px-[7px] py-[2px] text-[9px] uppercase text-foreground">
                        {t}
                      </span>
                    ))}
                  </div>
                )}
              </article>
            </Reveal>
          ))}
        </div>
      )}
    </section>
  );
}

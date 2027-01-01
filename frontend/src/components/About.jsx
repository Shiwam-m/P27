import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const TAGS = [
  "Generative AI",
  "Agentic Systems",
  "RAG Pipelines",
  "Guardrails",
  "MCP",
  "LangGraph",
  "Qdrant",
  "LLM Observability",
];

export default function About() {
  return (
    <section id="about" data-testid="about-section" className="scroll-mt-[36px]">
      <SectionHeading index="01" title="About" />

      <Reveal>
        <div className="surface-soft border border-l-[3px] border-border px-[30px] py-[26px] text-[13px] leading-[1.6] text-text-secondary max-[560px]:px-[18px] max-[560px]:py-[16px]">
          <p className="m-0">
            AI/ML engineer (B.Tech CSE, AI/ML, 2026) working on Generative AI, agentic systems and RAG. Builds LLM
            applications with LangChain, LangGraph, FastAPI, PostgreSQL, Docker and vector databases. Most recently at
            Vspagy (May to Nov 2026), where I built a multi-tenant RAG platform for internal banking teams end to end,
            from data collection and cleaning to retrieval APIs.
          </p>
        </div>

        <div className="mt-[10px] flex flex-wrap items-baseline gap-x-[10px] gap-y-[4px]" data-testid="about-interests">
          <strong className="font-mono text-[10px] font-semibold uppercase tracking-[0.1em] text-accent">
            Interests
          </strong>
          <div className="flex flex-wrap gap-x-[5px] gap-y-[3px] font-mono">
            {TAGS.map((tag) => (
              <span
                key={tag}
                className="border border-border-subtle bg-transparent px-[5px] text-[10px] text-foreground transition-colors hover:border-accent"
              >
                {tag}
              </span>
            ))}
          </div>
        </div>
      </Reveal>
    </section>
  );
}

import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

const GROUPS = [
  {
    key: "A",
    title: "Languages",
    items: ["Python", "SQL", "HTML/CSS"],
  },
  {
    key: "B",
    title: "Generative AI",
    items: ["LangChain", "LangGraph", "RAG", "AI Agents", "Guardrails", "MCP", "Qdrant", "Vector Databases"],
  },
  {
    key: "C",
    title: "AI/ML & Deep Learning",
    items: ["TensorFlow", "PyTorch", "Keras", "Scikit-learn", "NumPy", "Pandas", "EDA", "Feature Engineering"],
  },
  {
    key: "D",
    title: "Frameworks & Tools",
    items: ["FastAPI", "PostgreSQL", "Streamlit", "Docker", "GitHub Actions", "Postman", "LangSmith", "RAGAS"],
  },
  {
    key: "E",
    title: "Core Concepts",
    items: [
      "Data Structures & Algorithms (DSA)",
      "REST APIs",
      "Semantic Search",
      "LLM Observability",
      "Prompt Engineering",
    ],
  },
];

export default function Skills() {
  return (
    <section id="skills" data-testid="skills-section" className="mt-[46px] scroll-mt-[36px] max-[560px]:mt-[30px]">
      <SectionHeading index="04" title="Skills" />
      <div className="grid grid-cols-1 gap-[20px] md:grid-cols-6">
        {GROUPS.map((group, i) => (
          <Reveal
            key={group.key}
            delay={i * 0.04}
            className={`h-full ${i < 3 ? "md:col-span-2" : "md:col-span-3"}`}
          >
            <div className="flex h-full flex-col border border-border bg-secondary px-[20px] py-[20px] shadow-archive-sm">
              <span className="font-mono text-[10px] font-bold uppercase tracking-[0.16em] text-accent">
                {group.key}.
              </span>
              <h3 className="mt-[6px] font-serif text-[20px] font-bold leading-tight text-foreground">{group.title}</h3>
              <ul className="mt-[14px] flex flex-1 flex-col p-0">
                {group.items.map((item) => (
                  <li
                    key={item}
                    className="border-b border-border-subtle py-[7px] text-[13px] text-text-secondary last:border-0"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

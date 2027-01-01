import Reveal from "./Reveal";

export default function SectionHeading({ index, title }) {
  const shortIndex = String(Number(index));
  return (
    <Reveal className="mb-[16px] max-[560px]:mb-[12px]">
      <div className="flex items-center gap-[14px] max-[560px]:gap-[10px]">
        <span className="flex-none whitespace-nowrap bg-hard px-[8px] py-[3px] font-mono text-[9px] font-bold uppercase tracking-[0.08em] text-on-hard">
          SECTION [{shortIndex}]
        </span>
        <h2 className="m-0 font-serif text-[clamp(28px,4vw,40px)] font-bold leading-none text-foreground">
          {title}
        </h2>
        <span className="h-px flex-1 bg-border" aria-hidden="true" />
      </div>
    </Reveal>
  );
}

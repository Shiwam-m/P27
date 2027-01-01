import { motion } from "framer-motion";

export default function Hero() {
  return (
    <section data-testid="hero-section" className="mb-0 pb-[26px] pt-[28px] text-center max-[560px]:pb-[22px] max-[560px]:pt-[12px]">
      <motion.h1
        data-testid="hero-signature-name"
        initial={{ opacity: 0, y: 12 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        className="m-0 font-serif text-[clamp(52px,7.5vw,70px)] font-extrabold leading-[0.96] tracking-normal text-ink-strong max-[560px]:text-[34px]"
      >
        Shiwam
        <em className="mt-1 block text-[clamp(24px,3.5vw,32px)] font-bold max-[560px]:text-[24px]">
          AI Engineer (GenAI / RAG).
        </em>
      </motion.h1>
    </section>
  );
}

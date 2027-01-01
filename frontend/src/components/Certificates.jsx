import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Image as ImageIcon, X } from "lucide-react";
import Reveal from "./Reveal";
import SectionHeading from "./SectionHeading";

// Add your certificates here anytime.
// Optional: place certificate image files inside frontend/public/certificates/
// and set image: "/certificates/your-cert.jpg" for an interactive preview modal.
const CERTIFICATES = [
  {
    id: "openai-ai-foundations",
    issuer: "OPENAI · ISSUED DEC 2026 · EXPIRES JUL 2027",
    title: "AI Foundations",
    credentialId: "",
    description: "Foundational certification from OpenAI covering applied Generative AI concepts, prompting, and practical workflows.",
    verifyUrl: "",
    image: "",
    featured: true,
  },
  {
    id: "hcltech-java-web-ai",
    issuer: "HCLTECH · ISSUED MAR 2025",
    title: "Java Web Development with AI",
    credentialId: "ID: NG-4.5-IT-01716-2023-V1-HCL",
    description: "Completed HCLTech training program combining Java web application development with AI-powered workflows.",
    verifyUrl: "",
    image: "",
    featured: false,
  },
];

export default function Certificates() {
  const [preview, setPreview] = useState(null);

  useEffect(() => {
    if (!preview) return undefined;
    const onKey = (e) => e.key === "Escape" && setPreview(null);
    window.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      window.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [preview]);

  return (
    <section id="certificates" data-testid="certificates-section" className="mt-[46px] scroll-mt-[36px] max-[560px]:mt-[30px]">
      <SectionHeading index="06" title="Certificates" />

      <Reveal>
        <div className="ruled-stack grid gap-[24px] border border-border px-[34px] py-[30px] max-[560px]:gap-[18px] max-[560px]:px-[16px] max-[560px]:py-[20px]">
          {CERTIFICATES.map((cert) => (
            <article
              key={cert.id}
              data-testid={`certificate-card-${cert.id}`}
              className={`border-l-[5px] pl-[24px] max-[560px]:pl-[18px] ${
                cert.featured ? "border-l-accent" : "border-l-text-secondary/80"
              }`}
            >
              <div className="flex flex-wrap items-start justify-between gap-3">
                <div className="min-w-0 flex-1">
                  <p
                    className={`mb-[8px] font-mono text-[9px] font-extrabold uppercase leading-[1.25] tracking-[0.12em] ${
                      cert.featured ? "text-accent" : "text-text-secondary"
                    }`}
                  >
                    {cert.issuer}
                    {cert.credentialId ? ` · ${cert.credentialId}` : ""}
                  </p>
                  <h3 className="m-0 max-w-[860px] font-serif text-[clamp(18px,2.5vw,24px)] font-bold italic leading-[1.14] text-foreground max-[560px]:text-[20px]">
                    {cert.title}
                  </h3>
                </div>

                {(cert.verifyUrl || cert.image) && (
                  <div className="flex shrink-0 items-center gap-2">
                    {cert.image && (
                      <button
                        type="button"
                        onClick={() => setPreview(cert)}
                        className="inline-flex items-center gap-1 border border-border bg-paper px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-foreground transition-colors hover:border-accent hover:text-accent"
                      >
                        <ImageIcon size={12} aria-hidden="true" />
                        Preview
                      </button>
                    )}
                    {cert.verifyUrl && (
                      <a
                        href={cert.verifyUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-1 border border-border bg-paper px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.08em] text-foreground no-underline transition-colors hover:border-accent hover:text-accent"
                      >
                        Verify
                        <ArrowUpRight size={12} aria-hidden="true" />
                      </a>
                    )}
                  </div>
                )}
              </div>

              {cert.description && (
                <p className="mt-[10px] max-w-[720px] font-serif text-[14px] leading-[1.45] text-text-secondary max-[560px]:text-[12.5px]">
                  {cert.description}
                </p>
              )}
            </article>
          ))}
        </div>
      </Reveal>

      <AnimatePresence>
        {preview && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            className="fixed inset-0 z-50 flex items-center justify-center bg-overlay/85 p-4 backdrop-blur-sm"
            onClick={() => setPreview(null)}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.97 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.97 }}
              transition={{ duration: 0.2 }}
              role="dialog"
              aria-modal="true"
              aria-label={preview.title}
              onClick={(e) => e.stopPropagation()}
              className="shadow-hard-card relative w-full max-w-2xl border border-hard bg-paper p-4"
            >
              <div className="mb-3 flex items-start justify-between gap-4 border-b border-border pb-3">
                <div>
                  <p className="font-mono text-[9.5px] uppercase tracking-[0.14em] text-accent">{preview.issuer}</p>
                  <h4 className="mt-1 font-serif text-lg font-bold text-foreground">{preview.title}</h4>
                </div>
                <button
                  type="button"
                  onClick={() => setPreview(null)}
                  aria-label="Close preview"
                  className="border border-border p-1.5 text-text-secondary transition-colors hover:border-foreground hover:text-foreground"
                >
                  <X size={14} />
                </button>
              </div>
              <div className="max-h-[70vh] overflow-auto border border-border-subtle bg-background">
                <img src={preview.image} alt={preview.title} className="block h-auto w-full object-contain" />
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}

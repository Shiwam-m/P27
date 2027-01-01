import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpToLine } from "lucide-react";
import { scrollToTarget } from "@/hooks/useLenis";

export default function FloatingActions() {
  const [showTop, setShowTop] = useState(false);

  useEffect(() => {
    const onScroll = () => setShowTop(window.scrollY > 240);
    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {showTop && (
        <motion.button
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 8 }}
          transition={{ duration: 0.16 }}
          data-testid="back-to-top-button"
          onClick={() => scrollToTarget(0)}
          aria-label="Back to top"
          className="shadow-hard-float fixed bottom-[36px] right-[36px] z-20 hidden h-[42px] w-[42px] place-items-center border-2 border-hard bg-paper text-foreground transition-all duration-150 min-[901px]:grid"
        >
          <ArrowUpToLine size={16} aria-hidden="true" />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

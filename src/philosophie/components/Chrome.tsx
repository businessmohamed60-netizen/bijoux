import { AnimatePresence, motion, useReducedMotion, useScroll } from "framer-motion";
import { ArrowUp } from "lucide-react";
import { useEffect, useState } from "react";
import { useLang } from "../lib/useLang";
import { cn } from "../lib/utils";

/** Filet doré indiquant la progression de la lecture. */
export function ScrollProgress() {
  const { scrollYProgress } = useScroll();
  return (
    <motion.div
      aria-hidden="true"
      style={{ scaleX: scrollYProgress }}
      className="fixed inset-x-0 top-0 z-[70] h-0.5 origin-left bg-pgold-400"
    />
  );
}

const SECTIONS = [
  { id: "quotidien", number: "01" },
  { id: "plaisir", number: "02" },
  { id: "revele", number: "03" },
  { id: "luxury", number: "04" },
  { id: "philosophie", number: "05" },
];

/** Index des sections, en marge droite — se fond sur les fonds clairs comme sombres. */
export function SectionIndex() {
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    const elements = SECTIONS.map((section) => document.getElementById(section.id)).filter(
      (el): el is HTMLElement => el !== null,
    );
    if (elements.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) setActive(entry.target.id);
        });
      },
      { rootMargin: "-40% 0px -55% 0px" },
    );
    elements.forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, []);

  return (
    <nav
      aria-label="Sections"
      className="fixed right-6 top-1/2 z-40 hidden -translate-y-1/2 flex-col gap-5 mix-blend-difference xl:flex"
    >
      {SECTIONS.map((section) => {
        const isActive = active === section.id;
        return (
          <a
            key={section.id}
            href={`#${section.id}`}
            aria-current={isActive ? "true" : undefined}
            className="group flex items-center justify-end gap-3 text-white"
          >
            <span
              aria-hidden="true"
              className={cn(
                "h-px bg-current transition-all duration-500",
                isActive ? "w-10 opacity-100" : "w-5 opacity-40 group-hover:w-8 group-hover:opacity-80",
              )}
            />
            <span
              className={cn(
                "text-[10px] tracking-[0.3em] transition-opacity duration-500",
                isActive ? "opacity-100" : "opacity-40 group-hover:opacity-80",
              )}
            >
              {section.number}
            </span>
          </a>
        );
      })}
    </nav>
  );
}

/** Retour en haut de page, discret, apparaissant après le hero. */
export function BackToTop() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => setVisible(window.scrollY > 900);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.button
          type="button"
          initial={{ opacity: 0, y: 12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: 12 }}
          transition={{ duration: 0.3 }}
          onClick={() =>
            window.scrollTo({ top: 0, behavior: reduce ? "auto" : "smooth" })}
          aria-label={t.backToTop}
          className="fixed bottom-24 right-5 z-40 flex h-12 w-12 items-center justify-center rounded-full border border-pgold-400/40 bg-pforest-950/80 text-pgold-300 backdrop-blur-md transition-colors duration-300 hover:border-pgold-400 hover:bg-pgold-400 hover:text-pforest-950 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pgold-400/70"
        >
          <ArrowUp size={16} strokeWidth={1.6} />
        </motion.button>
      )}
    </AnimatePresence>
  );
}

import { motion } from "framer-motion";
import { useLang } from "../../lib/useLang";
import { Kicker, Reveal } from "../ui";

/** 02 — Vous n'avez pas besoin d'une raison pour vous faire plaisir. */
export function Reason() {
  const { t } = useLang();
  const words = t.reason.title.split(" ");

  const isEmphasised = (word: string) => {
    const clean = word.replace(/[.,;:!?’'«»]/g, "").toLowerCase();
    return t.reason.emphasis.some((item) => item.toLowerCase() === clean);
  };

  return (
    <section id="plaisir" className="relative overflow-hidden bg-pcream-300 py-24 lg:py-36">
      <div aria-hidden="true" className="pointer-events-none absolute left-1/2 top-8 -translate-x-1/2 opacity-50">
        <div className="relative h-36 w-36 rotate-45 border border-pgold-500/40">
          <div className="absolute inset-5 border border-pgold-500/30">
            <div className="absolute inset-5 border border-pgold-500/20" />
          </div>
        </div>
      </div>

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <Reveal>
          <Kicker tone="warm" align="center" className="relative pt-36 sm:pt-32 lg:pt-36">
            {t.reason.kicker}
          </Kicker>
        </Reveal>

        <h2 className="mx-auto mt-8 max-w-5xl text-center font-display text-[clamp(2.25rem,5vw,4.5rem)] font-medium leading-[1.05] text-pstone-900">
          {words.map((word, index) => (
            <motion.span
              key={`${word}-${index}`}
              initial={{ opacity: 0.1 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ delay: index * 0.05, duration: 0.6 }}
              className={isEmphasised(word) ? "italic text-pgold-800" : undefined}
            >
              {word}{" "}
            </motion.span>
          ))}
        </h2>

        <div className="mx-auto mt-14 grid max-w-4xl gap-8 md:grid-cols-2 md:gap-14">
          <Reveal delay={0.1}>
            <p className="text-[17px] leading-relaxed text-pstone-700">{t.reason.text1}</p>
          </Reveal>
          <Reveal delay={0.2}>
            <p className="text-[17px] leading-relaxed text-pstone-600">{t.reason.text2}</p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

import { motion, useReducedMotion } from "framer-motion";
import { useLang } from "../../lib/useLang";
import { DiamondMark } from "../DiamondMark";
import { ButtonLink, Reveal } from "../ui";
import { EASE } from "../../lib/utils";

/** Signature de la Maison et appel à l'action final. */
export function Signature() {
  const { t } = useLang();
  const reduce = useReducedMotion();

  return (
    <section className="grain relative overflow-hidden bg-pforest-950 py-28 text-center text-pcream-50 lg:py-40">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_45%_50%_at_50%_45%,rgba(215,181,109,0.16),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-4xl px-5 sm:px-8">
        <motion.div
          animate={reduce ? undefined : { y: [0, -8, 0] }}
          transition={{ duration: 6, repeat: Infinity, ease: "easeInOut" }}
          className="flex justify-center"
        >
          <DiamondMark strokeWidth={0.8} className="h-20 w-[92px] text-pgold-400" />
        </motion.div>

        <h2 className="mt-10 font-display text-[clamp(2.25rem,5.5vw,4.75rem)] font-medium leading-[1.05] text-pgold-100">
          {t.signature.lines.map((line, index) => (
            <span key={line} className="block">
              <motion.span
                className={index === 2 ? "block italic text-pgold-300" : "block"}
                initial={{ opacity: 0, y: reduce ? 0 : 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-80px" }}
                transition={{ duration: 0.9, delay: index * 0.15, ease: EASE }}
              >
                {line}
              </motion.span>
            </span>
          ))}
        </h2>

        <Reveal delay={0.2}>
          <p className="mt-8 text-[11px] uppercase tracking-[0.42em] text-pgold-400">DIAM’VERO</p>
        </Reveal>

        <Reveal delay={0.3}>
          <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <ButtonLink href="/collection">{t.signature.cta}</ButtonLink>
            <ButtonLink href="/creer-votre-bijou" variant="outline-light">
              {t.signature.secondary}
            </ButtonLink>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

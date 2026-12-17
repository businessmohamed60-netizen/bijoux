import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useLang } from "../../lib/useLang";
import { DiamondMark } from "../DiamondMark";
import { ButtonLink, Kicker, LineReveal } from "../ui";
import { EASE } from "../../lib/utils";

export function Hero() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end start"] });
  const imageY = useTransform(scrollYProgress, [0, 1], ["0%", "14%"]);
  const textY = useTransform(scrollYProgress, [0, 1], [0, reduce ? 0 : -48]);

  const fadeUp = (delay: number) => ({
    initial: { opacity: 0, y: 18 },
    animate: { opacity: 1, y: 0 },
    transition: { duration: 0.9, delay, ease: EASE },
  });

  return (
    <section id="top" className="grain relative overflow-hidden bg-pforest-900 text-pcream-50">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_55%_45%_at_74%_30%,rgba(215,181,109,0.17),transparent_70%)]"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(180deg,rgba(4,18,11,0.4)_0%,transparent_28%,rgba(4,18,11,0.65)_100%)]"
      />
      <DiamondMark
        strokeWidth={0.5}
        className="pointer-events-none absolute -bottom-24 -left-16 h-[420px] w-[480px] text-pgold-400/[0.07]"
      />

      <div
        ref={ref}
        className="relative mx-auto grid min-h-[calc(100svh-102px)] max-w-[1400px] items-center gap-14 px-5 pb-24 pt-14 sm:px-8 lg:grid-cols-[1.05fr_0.95fr] lg:gap-12 lg:px-12 lg:pb-32 lg:pt-16"
      >
        <motion.div style={{ y: textY }} className="relative z-10">
          <motion.div {...fadeUp(0.1)}>
            <Kicker className="text-pgold-400">{t.hero.kicker}</Kicker>
          </motion.div>

          <LineReveal
            lines={[
              { text: t.hero.title[0] },
              { text: t.hero.title[1], italic: true },
            ]}
            className="mt-7 font-display text-[clamp(3.25rem,8vw,7rem)] font-medium leading-[0.95] tracking-[-0.02em] text-pcream-50"
          />

          <motion.p
            {...fadeUp(0.6)}
            className="mt-8 max-w-xl font-display text-[clamp(1.35rem,2.2vw,1.85rem)] italic leading-snug text-pgold-100"
          >
            {t.hero.intro}
          </motion.p>

          <motion.div {...fadeUp(0.75)} className="mt-10 flex flex-wrap items-center gap-4">
            <ButtonLink href="/collection">{t.hero.cta}</ButtonLink>
            <ButtonLink href="#quotidien" variant="outline-light">
              {t.hero.ctaSecondary}
            </ButtonLink>
          </motion.div>

          <motion.ul
            {...fadeUp(0.9)}
            className="mt-12 flex flex-wrap gap-x-8 gap-y-3 border-t border-pcream-100/10 pt-6"
          >
            {t.hero.trust.map((item) => (
              <li
                key={item}
                className="flex items-center gap-3 text-[11px] uppercase tracking-[0.2em] text-pcream-100/60"
              >
                <span aria-hidden="true" className="h-1 w-1 rounded-full bg-pgold-400" />
                {item}
              </li>
            ))}
          </motion.ul>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 48 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1.2, delay: 0.35, ease: EASE }}
          className="relative mx-auto w-full max-w-[520px] lg:ml-auto lg:mr-0 lg:max-w-[560px]"
        >
          <div
            aria-hidden="true"
            className="absolute -inset-3 translate-x-4 translate-y-4 border border-pgold-400/25 sm:-inset-4 sm:translate-x-6 sm:translate-y-6"
          />
          <div className="relative aspect-[4/5] overflow-hidden bg-pforest-800">
            <motion.img
              src="/images/hero.webp"
              alt={t.hero.alt}
              style={{ y: reduce ? 0 : imageY }}
              className="absolute left-0 top-[-14%] h-[118%] w-full object-cover"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-pforest-950/70 via-transparent to-transparent"
            />
            <div className="absolute bottom-5 left-5 flex items-center gap-3 border border-pcream-50/20 bg-pforest-950/45 px-4 py-2 backdrop-blur-sm">
              <span aria-hidden="true" className="h-1.5 w-1.5 rounded-full bg-pgold-400" />
              <span className="text-[11px] uppercase tracking-[0.26em] text-pcream-50">{t.hero.caption}</span>
            </div>
          </div>
          <DiamondMark
            strokeWidth={0.6}
            className="absolute -left-10 -top-10 hidden h-28 w-32 text-pgold-400/70 md:block"
          />
        </motion.div>
      </div>

      <a
        href="#quotidien"
        className="absolute bottom-6 left-1/2 hidden -translate-x-1/2 flex-col items-center gap-3 text-[10px] uppercase tracking-[0.3em] text-pcream-100/50 transition-colors duration-300 hover:text-pgold-200 lg:flex"
      >
        {t.hero.scroll}
        <span aria-hidden="true" className="relative block h-10 w-px overflow-hidden bg-pcream-100/15">
          <span className="scroll-cue absolute inset-x-0 top-0 h-4 bg-pgold-400" />
        </span>
      </a>
    </section>
  );
}

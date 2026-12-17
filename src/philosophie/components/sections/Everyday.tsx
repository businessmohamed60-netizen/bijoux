import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useLang } from "../../lib/useLang";
import { Kicker, Reveal } from "../ui";

/** 01 — Des bijoux à vivre au quotidien */
export function Everyday() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const imageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: imageRef, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [reduce ? "0%" : "-6%", reduce ? "0%" : "6%"]);

  return (
    <section id="quotidien" className="relative overflow-hidden bg-pcream-50 py-24 lg:py-36">
      <div className="mx-auto grid max-w-[1400px] items-center gap-14 px-5 sm:px-8 lg:grid-cols-12 lg:gap-8 lg:px-12">
        <Reveal className="relative lg:col-span-5">
          <div ref={imageRef} className="relative aspect-[4/5] overflow-hidden bg-pcream-300 sm:aspect-[4/3] lg:aspect-[4/5]">
            <motion.img
              src="/images/everyday.webp"
              alt={t.everyday.alt}
              style={{ y }}
              className="absolute inset-0 h-[112%] w-full -translate-y-[6%] object-cover"
            />
          </div>
          <div className="relative z-10 -mt-8 ml-5 max-w-[300px] bg-pforest-900 px-6 py-5 text-pcream-50 shadow-[0_24px_50px_-20px_rgba(7,27,18,0.45)] sm:-mt-12 sm:ml-10 lg:-mr-16 lg:mt-[-72px]">
            <span aria-hidden="true" className="block h-px w-8 bg-pgold-400" />
            <p className="mt-4 font-display text-[20px] italic leading-snug">{t.everyday.caption}</p>
          </div>
        </Reveal>

        <div className="relative lg:col-span-6 lg:col-start-7">
          <Reveal className="relative" delay={0.05}>
            <p
              aria-hidden="true"
              className="font-display text-[72px] font-medium leading-[0.8] text-pgold-500/50 lg:text-[88px]"
            >
              {t.everyday.number}
            </p>
            <Kicker tone="muted" className="mt-7">
              {t.everyday.kicker}
            </Kicker>
            <h2 className="mt-6 font-display text-[clamp(2.25rem,4.4vw,3.9rem)] font-medium leading-[1.05] text-pstone-900">
              {t.everyday.title}
            </h2>
          </Reveal>

          <Reveal delay={0.15}>
            <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-pstone-700">{t.everyday.text1}</p>
          </Reveal>
          <Reveal delay={0.22}>
            <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-pstone-600">
              {t.everyday.text2}
            </p>
          </Reveal>

          <Reveal delay={0.3}>
            <div className="mt-10 flex items-center gap-4 text-[11px] uppercase tracking-[0.24em] text-pstone-500">
              <span aria-hidden="true" className="h-px w-12 bg-pgold-500" />
              {t.signature.lines[2]}
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

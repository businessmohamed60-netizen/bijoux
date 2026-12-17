import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { useRef } from "react";
import { useLang } from "../../lib/useLang";
import { Kicker, Reveal } from "../ui";

/** 05 — La beauté de tous les jours : manifeste en pleine page. */
export function Manifesto() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const ref = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [reduce ? "0%" : "-10%", reduce ? "0%" : "10%"]);

  return (
    <section ref={ref} id="philosophie" className="relative flex min-h-[85vh] items-end overflow-hidden bg-pforest-900 text-pcream-50 lg:items-center">
      <motion.img
        src="/images/manifesto.webp"
        alt={t.our.alt}
        loading="lazy"
        style={{ y }}
        className="absolute left-0 top-[-10%] h-[120%] w-[118%] max-w-none -scale-x-100 object-cover object-left"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-gradient-to-t from-pforest-950/95 via-pforest-950/55 to-pforest-950/15 lg:bg-gradient-to-r lg:from-pforest-950/85 lg:via-pforest-950/45 lg:to-transparent"
      />
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[linear-gradient(90deg,transparent_55%,rgba(4,18,11,0.55)_100%)] lg:bg-none"
      />

      <div className="relative mx-auto w-full max-w-[1400px] px-5 pb-20 pt-40 sm:px-8 lg:px-12 lg:pb-36 lg:pt-48">
        <div className="max-w-2xl">
          <Reveal>
            <Kicker className="text-pgold-400">{t.our.kicker}</Kicker>
            <h2 className="mt-6 font-display text-[clamp(2.5rem,5vw,4.5rem)] font-medium leading-[1.02] text-pcream-50">
              {t.our.title}
            </h2>
          </Reveal>
          <Reveal delay={0.15}>
            <p className="mt-8 text-[17px] leading-relaxed text-pcream-100/85">{t.our.text1}</p>
          </Reveal>
          <Reveal delay={0.22}>
            <p className="mt-5 text-[17px] leading-relaxed text-pcream-100/70">{t.our.text2}</p>
          </Reveal>
          <Reveal delay={0.3}>
            <p className="mt-8 border-l-2 border-pgold-400 pl-6 font-display text-[24px] italic leading-snug text-pgold-100 sm:text-[28px]">
              {t.our.text3}
            </p>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

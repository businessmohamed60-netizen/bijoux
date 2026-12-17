import { motion, useReducedMotion, useScroll, useTransform } from "framer-motion";
import { Gem, MapPin, ShieldCheck } from "lucide-react";
import { useRef } from "react";
import { useLang } from "../../lib/useLang";
import { Kicker, Reveal } from "../ui";

const FACT_ICONS = [Gem, ShieldCheck, MapPin] as const;

/** 04 — Le luxe de choisir autrement + les trois principes. */
export function Vision() {
  const { t } = useLang();
  const reduce = useReducedMotion();
  const imageRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: imageRef, offset: ["start end", "end start"] });
  const y = useTransform(scrollYProgress, [0, 1], [reduce ? "0%" : "-5%", reduce ? "0%" : "5%"]);

  return (
    <section id="luxury" className="relative overflow-hidden bg-pcream-50 py-24 lg:py-36">
      <div className="mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-14 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-6">
            <Reveal>
              <Kicker tone="muted">{t.luxury.kicker}</Kicker>
              <h2 className="mt-6 font-display text-[clamp(2.25rem,4.4vw,3.9rem)] font-medium leading-[1.05] text-pstone-900">
                {t.luxury.title}
              </h2>
            </Reveal>
            <Reveal delay={0.12}>
              <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-pstone-700">{t.luxury.text1}</p>
            </Reveal>
            <Reveal delay={0.18}>
              <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-pstone-600">{t.luxury.text2}</p>
            </Reveal>

            <ul className="mt-12 max-w-xl border-t border-pstone-200">
              {t.luxury.facts.map((fact, index) => {
                const Icon = FACT_ICONS[index] ?? Gem;
                return (
                  <Reveal key={fact.title} delay={0.1 + index * 0.08}>
                    <li className="group flex gap-5 border-b border-pstone-200 py-6">
                      <span className="mt-0.5 flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-pgold-500/40 text-pgold-800 transition-colors duration-300 group-hover:border-pgold-500 group-hover:bg-pgold-500/10">
                        <Icon size={17} strokeWidth={1.4} aria-hidden="true" />
                      </span>
                      <div>
                        <h3 className="font-display text-[24px] leading-none text-pstone-900">{fact.title}</h3>
                        <p className="mt-2 text-[15px] leading-relaxed text-pstone-600">{fact.text}</p>
                      </div>
                    </li>
                  </Reveal>
                );
              })}
            </ul>
          </div>

          <Reveal delay={0.1} className="relative self-start lg:col-span-5 lg:col-start-8">
            <div
              aria-hidden="true"
              className="absolute -inset-4 -translate-x-4 translate-y-4 bg-pforest-900/90 lg:-inset-6 lg:-translate-x-6 lg:translate-y-6"
            />
            <figure className="relative">
              <div ref={imageRef} className="relative aspect-[4/5] overflow-hidden bg-pcream-300">
                <motion.img
                  src="/images/diamond.webp"
                  alt={t.luxury.imageAlt}
                  style={{ y }}
                  loading="lazy"
                  className="absolute inset-0 h-[112%] w-full -translate-y-[6%] object-cover"
                />
              </div>
              <figcaption className="flex items-center gap-3 bg-white px-5 py-4">
                <span aria-hidden="true" className="h-px w-8 bg-pgold-500" />
                <span className="text-[11px] uppercase tracking-[0.26em] text-pstone-500">
                  {t.luxury.imageCaption}
                </span>
              </figcaption>
            </figure>
          </Reveal>
        </div>

        <div className="mt-24 lg:mt-32">
          <Reveal>
            <div className="flex items-end justify-between gap-6">
              <h3 className="text-[11px] uppercase tracking-[0.3em] text-pstone-500">{t.luxury.principlesLabel}</h3>
              <span aria-hidden="true" className="hidden h-px flex-1 bg-pstone-200 sm:block" />
            </div>
          </Reveal>

          <div className="mt-8 grid gap-px overflow-hidden bg-pstone-200 md:grid-cols-3">
            {t.luxury.principles.map((principle, index) => (
              <Reveal key={principle.number} delay={index * 0.1}>
                <article className="group relative h-full bg-pcream-50 p-8 transition-colors duration-500 hover:bg-white lg:p-10">
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-0 h-px w-12 bg-pgold-500 transition-all duration-500 group-hover:w-full"
                  />
                  <p className="font-display text-[40px] leading-none text-pgold-600 transition-colors duration-500 group-hover:text-pgold-500">
                    {principle.number}
                  </p>
                  <h4 className="mt-8 font-display text-[27px] leading-tight text-pstone-900">{principle.title}</h4>
                  <p className="mt-4 text-[15px] leading-relaxed text-pstone-600">{principle.text}</p>
                </article>
              </Reveal>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

import { AnimatePresence, motion, useInView } from "framer-motion";
import { ArrowDown, MousePointerClick } from "lucide-react";
import { useEffect, useRef, useState, type KeyboardEvent } from "react";
import { MOMENT_IMAGES } from "../../lib/content";
import { useLang } from "../../lib/useLang";
import { Kicker, Reveal } from "../ui";
import { cn, EASE } from "../../lib/utils";

const AUTO_ADVANCE_MS = 6500;

/** 03 — Un diamant ne vous définit pas. Il vous révèle.
 *  Module interactif : une journée avec votre diamant. */
export function Moments() {
  const { t } = useLang();
  const moments = t.reveal.moments;
  const [active, setActive] = useState(0);
  const [autoAdvance, setAutoAdvance] = useState(true);
  const sectionRef = useRef<HTMLElement>(null);
  const tabRefs = useRef<Array<HTMLButtonElement | null>>([]);
  const inView = useInView(sectionRef, { amount: 0.25 });

  useEffect(() => {
    if (!autoAdvance || !inView || moments.length < 2) return;
    const id = window.setInterval(() => setActive((current) => (current + 1) % moments.length), AUTO_ADVANCE_MS);
    return () => window.clearInterval(id);
  }, [autoAdvance, inView, moments.length]);

  const select = (index: number, focus = false) => {
    setAutoAdvance(false);
    setActive(index);
    if (focus) tabRefs.current[index]?.focus();
  };

  const onKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    const delta = event.key === "ArrowDown" || event.key === "ArrowRight" ? 1 : event.key === "ArrowUp" || event.key === "ArrowLeft" ? -1 : 0;
    if (delta === 0) return;
    event.preventDefault();
    select((active + delta + moments.length) % moments.length, true);
  };

  const current = moments[active] ?? moments[0];

  return (
    <section ref={sectionRef} id="revele" className="grain relative overflow-hidden bg-pforest-800 py-24 text-pcream-100 lg:py-36">
      <div
        aria-hidden="true"
        className="absolute inset-0 bg-[radial-gradient(ellipse_50%_40%_at_20%_20%,rgba(215,181,109,0.1),transparent_70%)]"
      />

      <div className="relative mx-auto max-w-[1400px] px-5 sm:px-8 lg:px-12">
        <div className="grid gap-12 lg:grid-cols-12 lg:gap-8">
          <div className="lg:col-span-5">
            <Reveal>
              <Kicker className="text-pgold-400">{t.reveal.kicker}</Kicker>
              <h2 className="mt-6 font-display text-[clamp(2.25rem,4.4vw,3.9rem)] font-medium leading-[1.05] text-pcream-50">
                {t.reveal.titleA}{" "}
                <span className="italic text-pgold-200">{t.reveal.titleB}</span>
              </h2>
            </Reveal>
            <Reveal delay={0.15}>
              <p className="mt-8 max-w-xl text-[17px] leading-relaxed text-pcream-100/75">{t.reveal.text1}</p>
            </Reveal>
            <Reveal delay={0.22}>
              <p className="mt-5 max-w-xl text-[17px] leading-relaxed text-pcream-100/60">{t.reveal.text2}</p>
            </Reveal>
          </div>

          <Reveal delay={0.1} className="lg:col-span-7">
            <div className="flex items-center justify-between gap-4">
              <h3 className="text-[11px] uppercase tracking-[0.3em] text-pgold-300">{t.reveal.momentsLabel}</h3>
              <p className="hidden items-center gap-2 text-[11px] uppercase tracking-[0.2em] text-pcream-100/45 sm:flex">
                {t.reveal.hint}
                <ArrowDown size={12} strokeWidth={1.5} className="lg:hidden" aria-hidden="true" />
                <MousePointerClick size={13} strokeWidth={1.5} className="hidden lg:block" aria-hidden="true" />
              </p>
            </div>

            <div
              role="tablist"
              aria-label={t.reveal.momentsLabel}
              onKeyDown={onKeyDown}
              className="no-scrollbar -mx-5 mt-6 flex gap-2 overflow-x-auto px-5 sm:mx-0 sm:px-0 lg:flex-col lg:gap-1"
            >
              {moments.map((moment, index) => {
                const isActive = index === active;
                return (
                  <button
                    key={moment.time}
                    ref={(node) => {
                      tabRefs.current[index] = node;
                    }}
                    type="button"
                    role="tab"
                    aria-selected={isActive}
                    aria-controls="moment-panel"
                    id={`moment-tab-${index}`}
                    onClick={() => select(index)}
                    className={cn(
                      "group relative flex shrink-0 items-baseline gap-4 border-l-2 py-3 pl-5 pr-6 text-left transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-pgold-400/70 lg:items-center lg:gap-6",
                      isActive
                        ? "border-pgold-400 bg-pforest-700/60"
                        : "border-pcream-100/15 hover:border-pcream-100/40 hover:bg-pforest-700/30",
                    )}
                  >
                    <span
                      className={cn(
                        "font-display text-[22px] leading-none tabular-nums transition-colors duration-300",
                        isActive ? "text-pgold-300" : "text-pcream-100/50 group-hover:text-pcream-100/80",
                      )}
                    >
                      {moment.time}
                    </span>
                    <span
                      className={cn(
                        "text-[13px] uppercase tracking-[0.16em] transition-colors duration-300",
                        isActive ? "text-pcream-50" : "text-pcream-100/60 group-hover:text-pcream-100/90",
                      )}
                    >
                      {moment.title}
                    </span>
                  </button>
                );
              })}
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2} className="mt-10 lg:mt-12">
          <div
            id="moment-panel"
            role="tabpanel"
            aria-labelledby={`moment-tab-${active}`}
            className="relative aspect-[4/3] overflow-hidden bg-pforest-900 sm:aspect-[16/9] lg:aspect-[21/9]"
          >
            <AnimatePresence initial={false}>
              <motion.img
                key={active}
                src={MOMENT_IMAGES[active] ?? MOMENT_IMAGES[0]}
                alt=""
                initial={{ opacity: 0, scale: 1.04 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 0.8, ease: EASE }}
                className="absolute inset-0 h-full w-full object-cover"
              />
            </AnimatePresence>
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-r from-pforest-950/85 via-pforest-950/35 to-transparent"
            />
            <div className="absolute inset-x-0 bottom-0 flex flex-col gap-4 p-6 sm:flex-row sm:items-end sm:justify-between sm:p-8 lg:p-10">
              <div key={`caption-${active}`} className="max-w-md">
                <AnimatePresence mode="wait">
                  <motion.div
                    key={active}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -6 }}
                    transition={{ duration: 0.45, ease: EASE }}
                  >
                    <p className="text-[11px] uppercase tracking-[0.3em] text-pgold-300">
                      {current.time} — {current.title}
                    </p>
                    <p className="mt-3 font-display text-[22px] italic leading-snug text-pcream-50 sm:text-[26px]">
                      {current.text}
                    </p>
                  </motion.div>
                </AnimatePresence>
              </div>
              <div className="shrink-0 border-t border-pgold-400/30 pt-3 sm:border-l sm:border-t-0 sm:pl-6 sm:pt-0">
                <p className="text-[10px] uppercase tracking-[0.28em] text-pcream-100/50">{t.reveal.pieceLabel}</p>
                <p className="mt-1 text-[14px] text-pgold-200">{current.piece}</p>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

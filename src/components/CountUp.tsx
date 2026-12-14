import { useEffect, useRef, useState } from 'react';

/** Anime la partie numérique d'une valeur (ex. "100 %", "< 24 h", "14") quand elle devient visible. */
export function CountUp({ value }: { value: string }) {
  const match = value.match(/\d+/);
  const target = match ? parseInt(match[0], 10) : null;
  const ref = useRef<HTMLSpanElement>(null);
  const [n, setN] = useState(target ?? 0);

  useEffect(() => {
    if (target === null) return;
    const el = ref.current;
    const reduce = window.matchMedia?.('(prefers-reduced-motion: reduce)').matches;
    if (!el || reduce || typeof IntersectionObserver === 'undefined') {
      setN(target);
      return;
    }
    setN(0);
    let raf = 0;
    const io = new IntersectionObserver(([e]) => {
      if (!e.isIntersecting) return;
      io.disconnect();
      const start = performance.now();
      const tick = (now: number) => {
        const p = Math.min((now - start) / 1400, 1);
        setN(Math.round(target * (1 - Math.pow(1 - p, 3))));
        if (p < 1) raf = requestAnimationFrame(tick);
      };
      raf = requestAnimationFrame(tick);
    }, { threshold: 0.4 });
    io.observe(el);
    return () => { io.disconnect(); cancelAnimationFrame(raf); };
  }, [target]);

  if (target === null || !match) return <span>{value}</span>;
  return <span ref={ref}>{value.replace(match[0], String(n))}</span>;
}

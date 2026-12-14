import { useEffect, useRef, useState } from 'react';
import { RotateCw, Pause, Play } from 'lucide-react';
import { useT } from '@/lib/useT';

const DRAG_SENSITIVITY = 0.6; // degrés par pixel
const AUTO_SPEED = 18; // degrés par seconde

export function Viewer360({ images, alt }: { images: string[]; alt: string }) {
  const { t } = useT();
  const [angle, setAngle] = useState(0);
  const [auto, setAuto] = useState(true);
  const [dragging, setDragging] = useState(false);
  const dragRef = useRef<{ startX: number; startAngle: number } | null>(null);

  const radius = 210; // distance caméra-pierre (px virtuels)
  const frames = images.length;

  useEffect(() => {
    if (!auto || dragging || frames === 0) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      const dt = (now - last) / 1000;
      last = now;
      setAngle((a) => (a + AUTO_SPEED * dt) % 360);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [auto, dragging, frames]);

  // Simule la rotation d'une pierre taillée : la facette visible change
  // selon l'angle, avec reflets qui glissent sur les flancs.
  const sector = ((angle % 360) / 360) * frames;
  const idx = Math.floor(sector) % frames;
  const local = sector - Math.floor(sector);
  const tilt = Math.sin((angle * Math.PI) / 180) * 8; // léger balancement
  const highlight = (Math.cos((angle * Math.PI) / 180) * 35 + 35).toFixed(1); // position du reflet %
  const scale = 1 + Math.sin((angle * Math.PI) / 180) * 0.015;

  const real = frames >= 8; // vraies photos : aucun effet simulé

  const onPointerDown = (e: React.PointerEvent) => {
    (e.target as HTMLElement).setPointerCapture(e.pointerId);
    dragRef.current = { startX: e.clientX, startAngle: angle };
    setDragging(true);
    setAuto(false);
  };
  const onPointerMove = (e: React.PointerEvent) => {
    if (!dragRef.current) return;
    const dx = e.clientX - dragRef.current.startX;
    setAngle((dragRef.current.startAngle + dx * DRAG_SENSITIVITY) % 360);
  };
  const onPointerUp = () => {
    dragRef.current = null;
    setDragging(false);
  };

  return (
    <div className="relative rounded-3xl overflow-hidden bg-stone-100 aspect-square select-none touch-pan-y">
      {frames > 0 && (
        <div
          className="absolute inset-0 cursor-grab active:cursor-grabbing"
          onPointerDown={onPointerDown}
          onPointerMove={onPointerMove}
          onPointerUp={onPointerUp}
          onPointerCancel={onPointerUp}
          role="img"
          aria-label={`${alt} — ${t('view360')}`}
        >
          <img
            src={images[idx]}
            alt={alt}
            draggable={false}
            className="absolute inset-0 w-full h-full object-cover will-change-transform"
            style={real ? undefined : { transform: `scale(${scale.toFixed(3)}) rotate(${tilt.toFixed(2)}deg)` }}
          />
          {/* Reflet lumineux qui parcourt la pierre */}
          {!real && <div
            className="absolute inset-0 pointer-events-none"
            style={{
              background: `linear-gradient(${(angle % 180).toFixed(0)}deg, rgba(255,255,255,0) ${Math.max(0, parseFloat(highlight) - 18)}%, rgba(255,255,255,0.28) ${highlight}%, rgba(255,255,255,0) ${Math.min(100, parseFloat(highlight) + 18)}%)`,
              mixBlendMode: 'overlay',
            }}
          />}
          <div className="absolute inset-0 pointer-events-none shadow-[inset_0_0_60px_rgba(0,0,0,0.12)]" />
        </div>
      )}

      <span className="absolute bottom-3 left-1/2 -translate-x-1/2 text-[10px] uppercase tracking-[0.16em] text-stone-500 bg-white/80 backdrop-blur rounded-full px-3.5 py-1.5 pointer-events-none">
        {t('view360Hint')}
      </span>

      <div className="absolute top-3 right-3 flex gap-2">
        <button
          onClick={() => setAuto((a) => !a)}
          className="flex items-center gap-1.5 bg-white/85 backdrop-blur text-stone-700 text-[10px] uppercase tracking-[0.14em] rounded-full px-3.5 py-2 hover:bg-white transition-colors"
          aria-label={t('autoRotate')}
        >
          {auto ? <Pause size={12} /> : <Play size={12} />}
          {t('autoRotate')}
        </button>
        <button
          onClick={() => { setAuto(false); setAngle((a) => a + 45); }}
          className="bg-white/85 backdrop-blur text-stone-700 rounded-full p-2 hover:bg-white transition-colors"
          aria-label={t('view360')}
        >
          <RotateCw size={14} />
        </button>
      </div>
    </div>
  );
}

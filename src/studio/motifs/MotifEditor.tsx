import { useRef, useState, type PointerEvent } from 'react';
import { useTx } from '@/refonte/lib/tx';
import { clampMotif, freeArc, MAX_MOTIFS, parseMotifs, SHAPES, writeMotifs, type Motif } from './model';
import type { RingStyleId } from '../config';

const path = (points: [number, number][]) => `M${points.map(([x, y]) => `${x} ${-y}`).join('L')}Z`;
const d = (kind: number) => path(SHAPES[kind].outline) + (SHAPES[kind].hole ? path(SHAPES[kind].hole!) : '');

export function MotifEditor({ value, style, width, radius, onChange }: {
  value?: string; style: RingStyleId; width: number; radius: number; onChange: (next?: string) => void;
}) {
  const x = useTx();
  const svg = useRef<SVGSVGElement>(null);
  const [selected, setSelected] = useState<number | null>(null);
  const [drag, setDrag] = useState<{ kind: number; x: number; y: number } | null>(null);
  const arc = freeArc(style);
  if (!arc) return <p className="text-xs text-cream-100/60">{x('Les motifs ne sont pas disponibles sur le tour complet.', 'Motifs are not available on eternity rings.', 'I motivi non sono disponibili sull’eternity.')}</p>;

  const list = parseMotifs(value);
  const band = Math.max(width, 6);
  const perDegree = (radius * Math.PI) / 180;
  const length = (arc[1] - arc[0]) * perDegree;
  const active = selected === null ? undefined : list[selected];
  const save = (next: Motif[]) => onChange(writeMotifs(next.map((m) => clampMotif(m, arc, band, radius))));
  const patch = (p: Partial<Motif>) => save(list.map((m, i) => (i === selected ? { ...m, ...p } : m)));
  const locate = (cx: number, cy: number) => {
    const box = svg.current!.getBoundingClientRect();
    if (cx < box.left || cx > box.right || cy < box.top || cy > box.bottom) return null;
    return { angle: arc[0] + (((cx - box.left) / box.width) * length) / perDegree, z: (0.5 - (cy - box.top) / box.height) * band };
  };
  const add = (kind: number, at = { angle: arc[0] + (arc[1] - arc[0]) * ((list.length % 7) + 1) / 8, z: 0 }) => {
    if (list.length >= MAX_MOTIFS) return;
    setSelected(list.length);
    save([...list, { kind, ...at, size: 3.5, rot: 0 }]);
  };
  const release = (e: PointerEvent) => {
    if (!drag) return;
    const moved = Math.hypot(e.clientX - drag.x, e.clientY - drag.y) > 8;
    const at = locate(e.clientX, e.clientY);
    if (at) add(drag.kind, at); else if (!moved) add(drag.kind);
    setDrag(null);
  };
  const button = 'rounded-full border border-gold-500/40 px-3 py-1.5 text-xs text-gold-300 disabled:opacity-40';

  return (
    <div className="space-y-3">
      <p className="text-xs text-cream-100/60">{x('Glissez un motif sur la bande (ou touchez-le), puis déplacez-le.', 'Drag a motif onto the band (or tap it), then move it.', 'Trascina un motivo sulla fascia (o toccalo), poi spostalo.')}</p>
      <div className="flex flex-wrap gap-2">
        {SHAPES.map((_, kind) => (
          <button key={kind} type="button" aria-label={`Motif ${kind + 1}`} className="w-11 h-11 rounded-xl border border-gold-500/40 bg-forest-850 touch-none cursor-grab"
            onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setDrag({ kind, x: e.clientX, y: e.clientY }); }}
            onPointerUp={release} onPointerCancel={() => setDrag(null)}
            onClick={(e) => { if (e.detail === 0) add(kind); }}>
            <svg viewBox="-0.65 -0.65 1.3 1.3" className="w-full h-full fill-gold-400"><path d={d(kind)} fillRule="evenodd" /></svg>
          </button>
        ))}
      </div>
      <div className="overflow-x-auto rounded-xl border border-gold-500/40">
        <svg ref={svg} width={length * 16} height={band * 16} viewBox={`0 ${-band / 2} ${length} ${band}`} className="block bg-[#0d3524]">
          <line x1="0" x2={length} y1="0" y2="0" stroke="#c9a86a" strokeOpacity=".3" strokeWidth=".08" strokeDasharray=".5" />
          {list.map((m, i) => (
            <g key={i} transform={`translate(${(m.angle - arc[0]) * perDegree} ${-m.z}) rotate(${-m.rot}) scale(${m.size})`} className="touch-none cursor-move"
              onPointerDown={(e) => { e.currentTarget.setPointerCapture(e.pointerId); setSelected(i); }}
              onPointerUp={(e) => { const at = locate(e.clientX, e.clientY); if (at) save(list.map((o, j) => (j === i ? { ...o, ...at } : o))); }}>
              <circle r=".55" fill="transparent" stroke={i === selected ? '#fbf8f1' : 'none'} strokeWidth=".04" />
              <path d={d(m.kind)} fillRule="evenodd" fill="#d9bc7f" />
            </g>
          ))}
        </svg>
      </div>
      <div className="flex flex-wrap gap-2">
        <button type="button" className={button} disabled={!active} onClick={() => patch({ size: Math.max(1.6, active!.size - 0.4) })}>−</button>
        <button type="button" className={button} disabled={!active} onClick={() => patch({ size: Math.min(5, +(active!.size + 0.4).toFixed(1)) })}>+</button>
        <button type="button" className={button} disabled={!active} onClick={() => patch({ rot: (active!.rot + 15) % 360 })}>↻ 15°</button>
        <button type="button" className={button} disabled={!active} onClick={() => {
          const count = Math.min(MAX_MOTIFS, Math.max(2, Math.floor(length / (active!.size + 1))));
          setSelected(0);
          save(Array.from({ length: count }, (_, i) => ({ ...active!, angle: arc[0] + ((i + 0.5) / count) * (arc[1] - arc[0]) })));
        }}>{x('Frise (remplace tout)', 'Frieze (replaces all)', 'Fregio (sostituisce tutto)')}</button>
        <button type="button" className={button} disabled={!active} onClick={() => { save(list.filter((_, i) => i !== selected)); setSelected(null); }}>{x('Supprimer', 'Delete', 'Elimina')}</button>
        <button type="button" className={button} disabled={!list.length} onClick={() => { onChange(undefined); setSelected(null); }}>{x('Tout effacer', 'Clear all', 'Cancella tutto')}</button>
      </div>
    </div>
  );
}

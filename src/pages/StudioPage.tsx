import { Component, lazy, Suspense, useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import { Link, useSearchParams } from 'react-router-dom';
import { Download, RotateCcw, Share2, ShoppingBag } from 'lucide-react';
import { useDiamonds } from '@/lib/useDiamonds';
import { useCart } from '@/lib/cart';
import { useLang } from '@/lib/i18n';
import { formatCarat, formatPrice } from '@/lib/format';
import { useTx } from '@/refonte/lib/tx';
import { sendContact } from '@/refonte/content';
import { fromDiamond } from '@/studio/catalogue';
import {
  cuts, decodeConfig, defaultConfig, encodeConfig, metals, migrateConfig, RING_SIZES, ringStyles,
  settingPrice, stones, type CutId, type MetalId, type RingConfig, type RingStyleId, type StoneId,
} from '@/studio/config';
import { MotifEditor } from '@/studio/motifs/MotifEditor';
import { buildRingDesign } from '@/studio/geometry/buildDesign';
import { CUT_LABELS, METAL_LABELS, STONE_LABELS, STYLE_LABELS } from '@/studio/labels';
import type { View } from '@/studio/Scene';

const Scene = lazy(() => import('@/studio/Scene'));
const STORAGE_KEY = 'dv-studio';

type Saved = { config: RingConfig; ref: string | null };

function initialState(params: URLSearchParams): Saved {
  const shared = decodeConfig(params.get('ring'));
  const ref = params.get('diamond');
  if (shared) return { config: shared, ref };
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY) ?? 'null') as Saved | null;
    if (saved) return { config: migrateConfig(saved.config), ref: ref ?? saved.ref };
  } catch { /* stockage indisponible ou illisible */ }
  return { config: defaultConfig, ref };
}

function hasWebGL() {
  try { return !!document.createElement('canvas').getContext('webgl2'); } catch { return false; }
}

class SceneBoundary extends Component<{ fallback: ReactNode; children: ReactNode }, { failed: boolean }> {
  state = { failed: false };
  static getDerivedStateFromError() { return { failed: true }; }
  render() { return this.state.failed ? this.props.fallback : this.props.children; }
}

function Chip({ active, onClick, swatch, children }: { active: boolean; onClick: () => void; swatch?: string; children: ReactNode }) {
  return (
    <button type="button" onClick={onClick} aria-pressed={active}
      className={`flex items-center gap-2 rounded-full border px-3.5 py-2 text-xs transition-colors ${active ? 'bg-gold-500 text-forest-950 border-gold-500 font-medium' : 'bg-forest-850 text-cream-100 border-gold-500/30 hover:border-gold-300'}`}>
      {swatch && <span className="w-3.5 h-3.5 rounded-full border border-black/15" style={{ background: swatch }} />}
      {children}
    </button>
  );
}

function Group({ title, children }: { title: string; children: ReactNode }) {
  return (
    <fieldset className="border-t border-gold-500/25 pt-5">
      <legend className="pr-3 text-[11px] uppercase tracking-[0.22em] text-gold-400">{title}</legend>
      {children}
    </fieldset>
  );
}

export function StudioPage() {
  const x = useTx();
  const { lang } = useLang();
  const li = lang === 'en' ? 1 : lang === 'it' ? 2 : 0;
  const [params] = useSearchParams();
  const [state, setState] = useState<Saved>(() => initialState(params));
  const { config, ref } = state;
  const { diamonds, loading } = useDiamonds();
  const cart = useCart();
  const [view, setView] = useState<View>('three-quarter');
  const [tick, setTick] = useState(0);
  const [notice, setNotice] = useState('');
  const [webgl] = useState(hasWebGL);
  const viewer = useRef<HTMLDivElement>(null);
  const [form, setForm] = useState({ name: '', email: '', note: '' });
  const [sending, setSending] = useState<'idle' | 'busy' | 'done' | 'error'>('idle');

  const update = (patch: Partial<RingConfig>) => {
    setSending('idle');
    // Changer la pierre à la main détache la pierre du catalogue.
    const detaches = 'stone' in patch || 'cut' in patch || 'carats' in patch || patch.style === 'eternity';
    setState((s) => ({ config: { ...s.config, ...patch }, ref: detaches ? null : s.ref }));
  };

  const catalogue = useMemo(
    () => diamonds.filter((d) => d.status === 'available' && fromDiamond(d)),
    [diamonds],
  );
  const picked = config.style === 'eternity' ? undefined : catalogue.find((d) => d.stock_id === ref);

  const choose = (stockId: string) => {
    const diamond = catalogue.find((d) => d.stock_id === stockId);
    const patch = diamond && fromDiamond(diamond);
    setSending('idle');
    setState((s) => ({ config: patch ? { ...s.config, ...patch } : s.config, ref: patch ? stockId : null }));
  };

  // Arrivée depuis une fiche diamant : appliquer la pierre une fois le catalogue chargé.
  const linked = params.get('diamond');
  useEffect(() => {
    if (!linked) return;
    const diamond = catalogue.find((d) => d.stock_id === linked);
    const patch = diamond && fromDiamond(diamond);
    if (patch) setState((s) => ({ config: { ...s.config, ...patch, style: s.config.style === 'eternity' ? 'solitaire' : s.config.style }, ref: linked }));
  }, [linked, catalogue]);

  useEffect(() => {
    try { localStorage.setItem(STORAGE_KEY, JSON.stringify(state)); } catch { /* stockage indisponible */ }
  }, [state]);

  // La gravure ne change pas la géométrie : inutile de recalculer le métal à chaque lettre.
  const { style, metal, stone, cut, carats, size, motifs } = config;
  const design = useMemo(
    () => buildRingDesign({ ...defaultConfig, style, metal, stone, cut, carats, size, motifs }),
    [style, metal, stone, cut, carats, size, motifs],
  );

  const price = settingPrice(config);
  const shareUrl = () => {
    const url = new URL('/studio', window.location.origin);
    url.searchParams.set('ring', encodeConfig(config));
    if (picked) url.searchParams.set('diamond', picked.stock_id);
    return url.toString();
  };
  const share = async () => {
    try {
      await navigator.clipboard.writeText(shareUrl());
      setNotice(x('Lien copié', 'Link copied', 'Link copiato'));
    } catch {
      setNotice(x('Copie impossible sur ce navigateur', 'Copying is not available', 'Copia non disponibile'));
    }
  };
  const download = () => {
    const canvas = viewer.current?.querySelector('canvas');
    if (!canvas) return;
    const link = document.createElement('a');
    link.download = 'ma-bague-diamvero.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const submit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSending('busy');
    const message = [
      `Modèle : ${STYLE_LABELS[style][0]}`,
      `Métal : ${METAL_LABELS[metal][0]}`,
      picked
        ? `Diamant du catalogue : ${picked.stock_id} (${picked.carat} ct) — ${picked.price_eur} USD`
        : `Pierre souhaitée : ${STONE_LABELS[stone][0]}${style === 'eternity' ? '' : `, ${CUT_LABELS[cut][0]}, ${carats} ct`}`,
      `Taille : ${size}`,
      `Gravure : ${config.engraving || '—'}`,
      `Monture (estimation) : ${price} USD`,
      `Motifs : ${config.motifs ? config.motifs.split('~').length : 0} (largeur d’anneau ${design.layout.shank.axialWidthMm.toFixed(1)} mm)`,
      `Configuration : ${shareUrl()}`,
      '',
      form.note,
    ].join('\n');
    try {
      await sendContact({ source: 'form', name: form.name.trim(), email: form.email.trim(), subject: 'Studio — demande de devis bague', message });
      setSending('done');
    } catch {
      setSending('error');
    }
  };

  const fallback = (
    <p className="h-full grid place-items-center p-8 text-center text-sm text-cream-100/75">
      {x('La vue 3D n’est pas disponible sur cet appareil. Vous pouvez tout de même composer votre bague et demander un devis.', 'The 3D view is not available on this device. You can still design your ring and request a quote.', 'La vista 3D non è disponibile su questo dispositivo. Puoi comunque comporre l’anello e richiedere un preventivo.')}
    </p>
  );
  const views: [View, string][] = [
    ['three-quarter', '3/4'],
    ['front', x('Face', 'Front', 'Fronte')],
    ['top', x('Dessus', 'Top', 'Alto')],
    ['side', x('Profil', 'Side', 'Profilo')],
  ];
  const input = 'w-full border border-gold-500/30 rounded-lg px-3 py-2.5 text-sm bg-forest-850 text-cream-50 placeholder:text-cream-100/45 focus:border-gold-300 focus:outline-none';
  const problems = design.report.results.filter((r) => r.severity !== 'info');

  return (
    <div className="-mt-px pt-px bg-forest-900 text-cream-100">
      <header className="text-center px-4 py-10">
        <p className="text-[11px] uppercase tracking-[0.34em] text-gold-400">{x('Studio DIAM’VERO', 'DIAM’VERO Studio', 'Studio DIAM’VERO')}</p>
        <h1 className="font-display text-4xl md:text-6xl text-cream-50 mt-2">{x('Composez votre bague', 'Design your ring', 'Componi il tuo anello')}</h1>
      </header>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 pb-16 grid gap-8 lg:grid-cols-[1.4fr_1fr] items-start">
        <div className="lg:sticky lg:top-28">
          <div ref={viewer} className="h-[46vh] lg:h-[68vh] min-h-[320px] rounded-3xl overflow-hidden bg-[#0d3524] border border-gold-500/30">
            {webgl ? (
              <SceneBoundary fallback={fallback}>
                <Suspense fallback={<p className="h-full grid place-items-center text-sm text-cream-100/60">{x('Chargement de l’atelier…', 'Loading the studio…', 'Caricamento…')}</p>}>
                  <Scene design={design} view={view} tick={tick} />
                </Suspense>
              </SceneBoundary>
            ) : fallback}
          </div>
          <div className="mt-3 flex flex-wrap items-center gap-2">
            {views.map(([id, label]) => (
              <Chip key={id} active={view === id} onClick={() => { setView(id); setTick((n) => n + 1); }}>{label}</Chip>
            ))}
            <span className="flex-1" />
            <span role="status" className="text-xs text-cream-100/75">{notice}</span>
            <button type="button" onClick={download} className="p-2.5 rounded-full border border-gold-500/30 text-gold-300 hover:bg-gold-500 hover:text-forest-950 transition-colors" aria-label={x('Télécharger l’image', 'Download image', 'Scarica immagine')}><Download size={16} /></button>
            <button type="button" onClick={share} className="p-2.5 rounded-full border border-gold-500/30 text-gold-300 hover:bg-gold-500 hover:text-forest-950 transition-colors" aria-label={x('Copier le lien', 'Copy link', 'Copia link')}><Share2 size={16} /></button>
            <button type="button" onClick={() => { setState({ config: defaultConfig, ref: null }); setSending('idle'); }} className="p-2.5 rounded-full border border-gold-500/30 text-gold-300 hover:bg-gold-500 hover:text-forest-950 transition-colors" aria-label={x('Réinitialiser', 'Reset', 'Reimposta')}><RotateCcw size={16} /></button>
          </div>
        </div>

        <div className="space-y-6">
          <Group title={x('Modèle', 'Style', 'Modello')}>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(ringStyles) as RingStyleId[]).map((id) => (
                <Chip key={id} active={style === id} onClick={() => update({ style: id })}>{STYLE_LABELS[id][li]}</Chip>
              ))}
            </div>
          </Group>

          <Group title={x('Métal', 'Metal', 'Metallo')}>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(metals) as MetalId[]).map((id) => (
                <Chip key={id} active={metal === id} swatch={metals[id].color} onClick={() => update({ metal: id })}>{METAL_LABELS[id][li]}</Chip>
              ))}
            </div>
          </Group>

          {style !== 'eternity' && (
            <Group title={x('Un diamant de notre collection', 'A diamond from our collection', 'Un diamante della collezione')}>
              <select className={input} value={picked?.stock_id ?? ''} onChange={(e) => choose(e.target.value)} disabled={loading}
                aria-label={x('Choisir un diamant', 'Choose a diamond', 'Scegli un diamante')}>
                <option value="">{loading ? '…' : x('Composer librement', 'Design freely', 'Composizione libera')}</option>
                {catalogue.map((d) => (
                  <option key={d.stock_id} value={d.stock_id}>
                    {STONE_LABELS[fromDiamond(d)!.stone][li]} · {CUT_LABELS[fromDiamond(d)!.cut][li]} · {formatCarat(Number(d.carat))} · {formatPrice(d.price_eur)}
                  </option>
                ))}
              </select>
              <p className="mt-2 text-xs text-cream-100/60">
                {x('Formes disponibles en 3D : rond, ovale, émeraude.', 'Shapes available in 3D: round, oval, emerald.', 'Forme disponibili in 3D: rotondo, ovale, smeraldo.')}{' '}
                <Link to="/collection" className="underline">{x('Voir la collection', 'View the collection', 'Vedi la collezione')}</Link>
              </p>
            </Group>
          )}

          <Group title={x('Pierre', 'Stone', 'Pietra')}>
            <div className="flex flex-wrap gap-2">
              {(Object.keys(stones) as StoneId[]).map((id) => (
                <Chip key={id} active={stone === id} swatch={stones[id].color} onClick={() => update({ stone: id })}>{STONE_LABELS[id][li]}</Chip>
              ))}
            </div>
            {style !== 'eternity' && (
              <>
                <div className="flex flex-wrap gap-2 mt-4">
                  {(Object.keys(cuts) as CutId[]).map((id) => (
                    <Chip key={id} active={cut === id} onClick={() => update({ cut: id })}>{CUT_LABELS[id][li]}</Chip>
                  ))}
                </div>
                <label className="block mt-4 text-sm text-cream-100">
                  {formatCarat(carats)}
                  <input type="range" min={0.3} max={10} step={0.1} value={carats} onChange={(e) => update({ carats: Number(e.target.value) })} className="w-full accent-[#c9a86a]" />
                </label>
              </>
            )}
          </Group>

          <Group title={x('Motifs géométriques', 'Geometric motifs', 'Motivi geometrici')}>
            <MotifEditor value={motifs} style={style} width={design.layout.shank.axialWidthMm}
              radius={design.layout.shank.innerRadiusMm + design.layout.shank.radialThicknessMm}
              onChange={(next) => update({ motifs: next })} />
          </Group>

          <Group title={x('Taille et gravure', 'Size and engraving', 'Misura e incisione')}>
            <div className="grid grid-cols-[110px_1fr] gap-3">
              <select className={input} value={size} onChange={(e) => update({ size: Number(e.target.value) })} aria-label={x('Taille de doigt (EU)', 'Ring size (EU)', 'Misura (EU)')}>
                {RING_SIZES.map((s) => <option key={s} value={s}>{s}</option>)}
              </select>
              <input className={input} maxLength={24} value={config.engraving} onChange={(e) => update({ engraving: e.target.value })}
                placeholder={x('Gravure (non visible en 3D)', 'Engraving (not shown in 3D)', 'Incisione (non visibile in 3D)')} />
            </div>
          </Group>

          <div className="rounded-2xl bg-forest-850 border border-gold-500/30 p-5 space-y-2 text-sm">
            <p className="flex justify-between gap-4"><span>{x('Monture (estimation)', 'Setting (estimate)', 'Montatura (stima)')}</span><strong>{formatPrice(price)}</strong></p>
            <p className="flex justify-between gap-4">
              <span>{style === 'eternity' ? x('Pierres', 'Stones', 'Pietre') : x('Diamant', 'Diamond', 'Diamante')}</span>
              <strong>{picked ? formatPrice(picked.price_eur) : x('sur devis', 'on quote', 'su preventivo')}</strong>
            </p>
            {picked && (
              <>
                <p className="flex justify-between gap-4 border-t border-gold-500/25 pt-2 text-base text-gold-300"><span>Total</span><strong>{formatPrice(price + picked.price_eur)}</strong></p>
                <button type="button" onClick={() => { cart.add(picked); cart.openCart(); }}
                  className="w-full inline-flex justify-center items-center gap-2 border border-gold-500/60 text-gold-300 rounded-full py-3 text-xs uppercase tracking-[0.14em]">
                  <ShoppingBag size={15} /> {x('Réserver le diamant seul', 'Add the diamond only', 'Aggiungi solo il diamante')}
                </button>
              </>
            )}
          </div>

          {problems.length > 0 && (
            <div className="rounded-2xl border border-gold-500/50 bg-forest-850 p-4 text-xs text-gold-300">
              <p className="font-medium">{x('À vérifier avec l’atelier', 'To be checked by the workshop', 'Da verificare in laboratorio')}</p>
              {lang === 'fr' && <ul className="mt-1 list-disc pl-4">{[...new Set(problems.map((p) => p.title))].map((title) => <li key={title}>{title}</li>)}</ul>}
            </div>
          )}

          {sending === 'done' ? (
            <p role="status" className="rounded-2xl bg-forest-800 border border-gold-500/50 p-5 text-sm text-cream-50">
              {x('Demande envoyée. Notre équipe vous répondra par e-mail.', 'Request sent. Our team will reply by email.', 'Richiesta inviata. Il nostro team risponderà via e-mail.')}
            </p>
          ) : (
            <form onSubmit={submit} className="space-y-3">
              <input required className={input} placeholder={x('Votre nom', 'Your name', 'Il tuo nome')} value={form.name} onChange={(e) => setForm({ ...form, name: e.target.value })} />
              <input required type="email" className={input} placeholder="E-mail" value={form.email} onChange={(e) => setForm({ ...form, email: e.target.value })} />
              <textarea className={input} rows={2} placeholder={x('Message (facultatif)', 'Message (optional)', 'Messaggio (facoltativo)')} value={form.note} onChange={(e) => setForm({ ...form, note: e.target.value })} />
              <button disabled={sending === 'busy' || design.report.status === 'impossible'} className="w-full bg-gold-500 text-forest-950 font-semibold hover:bg-gold-300 rounded-full py-4 text-xs uppercase tracking-[0.18em] disabled:opacity-50">
                {x('Demander un devis', 'Request a quote', 'Richiedi un preventivo')}
              </button>
              {sending === 'error' && <p role="alert" className="text-xs text-red-300">{x('Envoi impossible pour le moment. Réessayez.', 'Unable to send right now. Please retry.', 'Invio non riuscito. Riprova.')}</p>}
            </form>
          )}
        </div>
      </div>
    </div>
  );
}

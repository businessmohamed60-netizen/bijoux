import { useState } from 'react';
import { Link } from 'react-router-dom';
import { BadgeCheck, Check, Plus } from 'lucide-react';
import type { Diamond } from '@/lib/types';
import { formatPrice, formatCarat } from '@/lib/format';
import { useT } from '@/lib/useT';
import { useLang } from '@/lib/i18n';
import { useCart } from '@/lib/cart';

// Teintes de fond de la carte, selon la couleur de la pierre
const TINTS: Record<string, [string, string]> = {
  Colorless: ['#e4eeee', '#9fbcc0'],
  Yellow: ['#fbeaa6', '#e8b73c'],
  Pink: ['#f9d3de', '#e07d9a'],
  Brown: ['#d9b48a', '#8a5f30'],
  Black: ['#6b6b74', '#17171c'],
  Blue: ['#cfe2f7', '#5f8fd0'],
  Green: ['#c8ead2', '#5fb47e'],
  Orange: ['#f9d2a8', '#e08a3c'],
  Purple: ['#e3d1f4', '#8a5fc0'],
};

export function DiamondCard({ diamond }: { diamond: Diamond }) {
  const { t } = useT();
  const { lang } = useLang();
  const cart = useCart();
  const [imgFailed, setImgFailed] = useState(false);

  const unavailable = diamond.status !== 'available';
  const inCart = cart.has(diamond.stock_id);
  const name = lang === 'en' && diamond.name_en ? diamond.name_en : diamond.name;
  const [tintA, tintB] = TINTS[diamond.color] ?? TINTS.Colorless;
  const hasImage = !!diamond.image_url && !imgFailed;
  const hasSecond = !!diamond.image_url_2 && hasImage;
  const oldPrice = (diamond.old_price_eur ?? 0) > diamond.price_eur ? diamond.old_price_eur! : null;
  const pricePerCarat = diamond.carat > 0 ? Math.round(diamond.price_eur / diamond.carat) : null;

  const shapeKey: Record<string, string> = {
    cushion: 'shapeCushion', round: 'shapeRound', oval: 'shapeOval', pear: 'shapePear',
    emerald: 'shapeEmerald', princess: 'shapePrincess', radiant: 'shapeRadiant', marquise: 'shapeMarquise',
  };
  const colorKey: Record<string, string> = {
    Colorless: 'colorColorless', Yellow: 'colorYellow', Pink: 'colorPink', Blue: 'colorBlue', Green: 'colorGreen',
    Orange: 'colorOrange', Brown: 'colorBrown', Black: 'colorBlack', Purple: 'colorPurple',
  };
  const shape = shapeKey[diamond.shape] ? t(shapeKey[diamond.shape]) : diamond.shape;
  const color = colorKey[diamond.color] ? t(colorKey[diamond.color]) : diamond.color;
  const intKey: Record<string, string> = { Fancy: 'intFancy', 'Fancy Light': 'intFancyLight', 'Fancy Intense': 'intFancyIntense', 'Fancy Vivid': 'intFancyVivid', 'Fancy Deep': 'intFancyDeep', 'Fancy Dark': 'intFancyDark' };
  const cutKey: Record<string, string> = { Excellent: 'cutExcellent', 'Very Good': 'cutVeryGood', Good: 'cutGood', Ideal: 'cutIdeal' };
  const intensity = intKey[diamond.intensity] ? t(intKey[diamond.intensity]) : diamond.intensity;
  const cutLabel = cutKey[diamond.cut] ? t(cutKey[diamond.cut]) : diamond.cut;
  const colorLine = diamond.color === 'Colorless' ? color : `${intensity} ${color}`;

  const badgeLabels: Record<string, string> = { bestseller: t('badgeBestseller'), new: t('badgeNew'), last: t('badgeLast') };

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-[26px] border border-cream-200 bg-white shadow-[0_10px_36px_rgba(7,27,18,.06)] transition-all duration-300 hover:-translate-y-1.5 hover:shadow-[0_26px_54px_rgba(7,27,18,.15)]">
      {/* Visuel */}
      <Link
        to={`/diamond/${diamond.stock_id}`}
        aria-label={name}
        className="relative block aspect-[5/4] overflow-hidden"
        style={{ background: `radial-gradient(circle at 50% 40%, ${tintA} 0%, ${tintB}33 58%, #ffffff 100%)` }}
      >
        {hasImage ? (
          <>
            <img
              src={diamond.image_url!}
              alt={name}
              loading="lazy"
              onError={() => setImgFailed(true)}
              className={`absolute inset-0 h-full w-full object-cover transition-all duration-700 group-hover:scale-105 ${hasSecond ? 'group-hover:opacity-0' : ''} ${unavailable ? 'grayscale-[40%]' : ''}`}
            />
            {hasSecond && (
              <img
                src={diamond.image_url_2!}
                alt=""
                loading="lazy"
                className="absolute inset-0 h-full w-full scale-105 object-cover opacity-0 transition-all duration-700 group-hover:scale-100 group-hover:opacity-100"
              />
            )}
            <span className="pointer-events-none absolute inset-x-0 bottom-0 h-1/3 bg-gradient-to-t from-forest-950/35 to-transparent" />
          </>
        ) : (
          <span className="absolute inset-0 grid place-items-center">
            <span
              className="block h-24 w-24 rotate-45 rounded-[22%] shadow-[0_18px_40px_rgba(7,27,18,.25)]"
              style={{ background: `linear-gradient(135deg, #ffffff 0%, ${tintA} 40%, ${tintB} 100%)` }}
            />
          </span>
        )}

        {/* Pastilles haut */}
        <span className="absolute left-4 top-4 z-10 flex flex-wrap gap-1.5">
          {diamond.badge && badgeLabels[diamond.badge] && (
            <span className="rounded-full bg-forest-900 px-2.5 py-1 text-[9px] uppercase tracking-[0.16em] text-gold-300">
              {badgeLabels[diamond.badge]}
            </span>
          )}
          {unavailable && (
            <span className="rounded-full bg-white/90 px-2.5 py-1 text-[9px] uppercase tracking-[0.16em] text-forest-900 backdrop-blur">
              {diamond.status === 'sold' ? t('sold') : t('reserved')}
            </span>
          )}
        </span>
        <span className="absolute right-4 top-4 z-10 inline-flex items-center gap-1 rounded-full border border-forest-900/10 bg-white/85 px-2.5 py-1 text-[9px] uppercase tracking-[0.16em] text-forest-800 backdrop-blur">
          <BadgeCheck size={12} className="text-gold-600" /> {diamond.certificate_lab || 'IGI'}
        </span>
      </Link>

      {/* Contenu */}
      <div className="flex grow flex-col px-5 pb-5 pt-5">
        <p className="text-[10px] uppercase tracking-[0.22em] text-gold-600">{colorLine}</p>
        <Link to={`/diamond/${diamond.stock_id}`} className="mt-1.5 block">
          <h3 className="font-display text-[24px] leading-[1.1] text-forest-950">
            {shape} <span className="italic text-forest-700">{formatCarat(diamond.carat)}</span>
          </h3>
        </Link>
        <p className="mt-2 line-clamp-2 min-h-[2.5rem] text-[13px] leading-snug text-forest-800/70">{name}</p>

        {/* Caractéristiques */}
        <dl className="mt-4 grid grid-cols-3 divide-x divide-cream-200 rounded-2xl bg-cream-50 py-2.5 text-center">
          {[
            [t('clarityLabel'), diamond.clarity],
            [t('specCut'), cutLabel],
            [t('cardRef'), diamond.stock_id.split('-').slice(-1)[0]],
          ].map(([label, value]) => (
            <div key={label} className="min-w-0 px-2">
              <dt className="text-[9px] uppercase tracking-[0.16em] text-forest-700/60">{label}</dt>
              <dd className="mt-0.5 truncate text-[12.5px] font-medium text-forest-950">{value}</dd>
            </div>
          ))}
        </dl>

        {/* Prix + action */}
        <div className="mt-auto flex items-end justify-between gap-3 pt-5">
          <div className="min-w-0">
            {oldPrice && <s className="block text-[12px] leading-none text-forest-700/50">{formatPrice(oldPrice)}</s>}
            <p className="mt-1 font-display text-[28px] font-semibold leading-none text-forest-950">{formatPrice(diamond.price_eur)}</p>
            {pricePerCarat && <p className="mt-1.5 whitespace-nowrap text-[11px] text-forest-700/60">{formatPrice(pricePerCarat)} {t('perCarat')}</p>}
          </div>
          <button
            type="button"
            disabled={unavailable}
            onClick={() => (inCart ? cart.openCart() : cart.add(diamond))}
            aria-label={inCart ? t('inSelection') : t('addToSelection')}
            className={`inline-flex h-11 shrink-0 items-center gap-1.5 whitespace-nowrap rounded-full px-4 text-[11px] uppercase tracking-[0.12em] transition-all disabled:cursor-not-allowed disabled:opacity-40 ${
              inCart
                ? 'bg-gold-500 text-forest-950'
                : 'bg-forest-900 text-cream-50 hover:bg-gold-500 hover:text-forest-950'
            }`}
          >
            {inCart ? <Check size={14} /> : <Plus size={14} />}
            {inCart ? t('cardAdded') : t('cardAdd')}
          </button>
        </div>
      </div>
    </article>
  );
}

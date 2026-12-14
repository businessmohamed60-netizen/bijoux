import { Link } from 'react-router-dom';
import type { Diamond } from '@/lib/types';
import { formatPrice, formatCarat } from '@/lib/format';
import { useT } from '@/lib/useT';
import { useLang } from '@/lib/i18n';

export function DiamondCard({ diamond }: { diamond: Diamond }) {
  const sold = diamond.status !== 'available';
  const { t } = useT();
  const { lang } = useLang();
  const name = lang === 'en' && diamond.name_en ? diamond.name_en : diamond.name;
  const SHAPE_LABELS: Record<string, string> = {
    cushion: t('shapeCushion'),
    round: t('shapeRound'),
    oval: t('shapeOval'),
    pear: t('shapePear'),
    emerald: t('shapeEmerald'),
    princess: t('shapePrincess'),
    radiant: t('shapeRadiant'),
    marquise: t('shapeMarquise'),
  };
  const COLOR_LABELS: Record<string, string> = {
    Colorless: t('colorColorless'),
    Yellow: t('colorYellow'),
    Pink: t('colorPink'),
    Blue: t('colorBlue'),
    Green: t('colorGreen'),
    Orange: t('colorOrange'),
    Brown: t('colorBrown'),
    Black: t('colorBlack'),
    Purple: t('colorPurple'),
  };
  return (
    <Link
      to={`/diamond/${diamond.stock_id}`}
      className="group block bg-white rounded-2xl overflow-hidden border border-stone-200 hover:shadow-xl transition-shadow duration-300"
    >
      <div className="relative aspect-square overflow-hidden bg-stone-100">
          <img
          src={diamond.image_url ?? ''}
          alt={name}
          loading="lazy"
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700"
        />
        {diamond.badge && (
          <span className="absolute top-3 right-3 bg-emerald-900 text-white text-xs px-3 py-1 rounded-full">
            {(lang === 'en' ? { bestseller: 'Best seller', new: 'New', last: 'Last pieces' } : { bestseller: 'Best-seller', new: 'Nouveauté', last: 'Fin de stock' })[diamond.badge as 'new']}
          </span>
        )}
        {sold && (
          <span className="absolute top-3 left-3 bg-stone-900/85 text-white text-[10px] uppercase tracking-[0.14em] px-3 py-1 rounded-full">
            {diamond.status === 'sold' ? t('sold') : t('reserved')}
          </span>
        )}
      </div>
      <div className="p-5">
        <p className="text-[11px] uppercase tracking-[0.16em] text-stone-500">
          {SHAPE_LABELS[diamond.shape] ?? diamond.shape} · {diamond.intensity} {COLOR_LABELS[diamond.color] ?? diamond.color}
        </p>
        <p className="mt-1.5 text-stone-900 text-sm leading-snug line-clamp-2">{name}</p>
        <div className="mt-3 flex items-center justify-between">
          <span className="text-stone-700 text-sm">{formatCarat(diamond.carat)}</span>
          <span className="font-medium text-stone-900">
            {(diamond.old_price_eur ?? 0) > diamond.price_eur && <s className="mr-2 text-xs font-normal text-stone-400">{formatPrice(diamond.old_price_eur!)}</s>}
            {formatPrice(diamond.price_eur)}
          </span>
        </div>
      </div>
    </Link>
  );
}

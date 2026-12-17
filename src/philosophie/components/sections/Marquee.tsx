import { useLang } from "../../lib/useLang";
import { DiamondMark } from "../DiamondMark";

/** Bandeau défilant : la signature de la Maison, répétée comme un fil d'or. */
export function Marquee() {
  const { t } = useLang();
  const items = Array.from({ length: 8 }, (_, index) => index);

  return (
    <div
      aria-hidden="true"
      className="relative overflow-hidden border-y border-pgold-400/15 bg-pforest-950 py-4"
    >
      <div className="marquee-track flex w-max">
        {[0, 1].map((copy) => (
          <div key={copy} className="flex shrink-0 items-center">
            {items.map((item) => (
              <span key={item} className="flex items-center">
                <span className="whitespace-nowrap px-8 font-display text-[22px] italic text-pgold-300">
                  {t.marquee}
                </span>
                <DiamondMark strokeWidth={1.4} className="h-4 w-[18px] text-pgold-500/80" />
              </span>
            ))}
          </div>
        ))}
      </div>
    </div>
  );
}

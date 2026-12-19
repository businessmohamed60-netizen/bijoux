import { Fragment, type ReactNode } from 'react';
import { CURRENCIES, getCurrency, usesFallbackSource, setCurrency, useCurrencyVersion } from '@/lib/currency';

/** Réaffiche le site quand la devise ou les taux changent, et propose le sélecteur. */
export function CurrencyArea({ children }: { children: ReactNode }) {
  const v = useCurrencyVersion();
  return (
    <>
      <Fragment key={v}>{children}</Fragment>
      <div className="fixed left-3 bottom-3 z-40 rounded-2xl bg-[#071b12] text-[#f4e7c3] border border-[#c9a86a]/50 px-3 py-2 text-xs">
        <select aria-label="Devise / Currency" value={getCurrency()} onChange={(e) => setCurrency(e.target.value)} className="bg-[#071b12] outline-none">
          {CURRENCIES.map((c) => <option key={c} value={c}>{c}</option>)}
        </select>
        <a href={usesFallbackSource() ? 'https://www.exchangerate-api.com' : 'https://www.ecb.europa.eu/stats/policy_and_exchange_rates/euro_reference_exchange_rates/html/index.en.html'} target="_blank" rel="noopener noreferrer" className="block text-[9px] opacity-60">{usesFallbackSource() ? 'Rates by Exchange Rate API' : 'ECB reference rates'}</a>
      </div>
    </>
  );
}

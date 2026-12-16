import { useEffect, useState } from 'react';
import { apiGet, apiPost } from '@/lib/api';
import type { DiscountTier } from '@/lib/partnerPricing';

interface Request { id: number; company: string; contact_name: string; email: string; phone: string; country: string; investment: string; message: string; status: string }

export function AdminPartners() {
  const [rows, setRows] = useState<Request[]>([]);
  const [tiers, setTiers] = useState<DiscountTier[]>([]);
  const [msg, setMsg] = useState('');
  const fail = () => setMsg('Erreur : vérifiez la migration et la connexion.');
  const load = () => {
    apiGet<Request[]>('/api/index.php?action=partner_list').then(setRows).catch(fail);
    apiGet<DiscountTier[]>('/api/index.php?action=partner_tiers').then(setTiers).catch(fail);
  };
  useEffect(load, []);
  const post = (action: string, body: unknown) => apiPost(`/api/index.php?action=${action}`, body).then(() => { setMsg('Enregistré.'); load(); }).catch(fail);
  const edit = (id: string, key: 'min_amount' | 'discount_pct', v: string) => setTiers(tiers.map((t) => (t.id === id ? { ...t, [key]: Number(v) } : t)));
  const input = 'border border-stone-300 rounded-lg px-2 py-1 w-28';

  return (
    <div className="space-y-5 text-sm">
      {msg && <p role="status">{msg}</p>}
      <div className="bg-white rounded-2xl p-5 space-y-2">
        <h2 className="font-serif text-xl">Paliers de remise</h2>
        {tiers.map((t) => (
          <div key={t.id} className="flex flex-wrap items-center gap-2">
            <span className="w-20">{t.name}</span>
            dès <input type="number" value={t.min_amount} onChange={(e) => edit(t.id, 'min_amount', e.target.value)} className={input} /> €
            <input type="number" value={t.discount_pct} onChange={(e) => edit(t.id, 'discount_pct', e.target.value)} className={input} /> %
            <button onClick={() => post('partner_tier_save', t)} className="bg-emerald-900 text-white rounded-lg px-3 py-1">Enregistrer</button>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-2xl p-5 space-y-3">
        <h2 className="font-serif text-xl">Demandes ({rows.length})</h2>
        {rows.map((r) => (
          <div key={r.id} className="border-t pt-3">
            <p><b>{r.company}</b> · {r.contact_name} · {r.country} · {r.investment} €</p>
            <p>{r.email} · {r.phone}</p>
            <p className="text-stone-500">{r.message}</p>
            <select value={r.status} onChange={(e) => post('partner_status', { id: r.id, status: e.target.value })} className={input}>
              <option value="new">Nouvelle</option><option value="review">En étude</option><option value="approved">Approuvée</option><option value="rejected">Refusée</option>
            </select>
          </div>
        ))}
      </div>
    </div>
  );
}

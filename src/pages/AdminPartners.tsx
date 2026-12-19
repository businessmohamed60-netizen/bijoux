import { useEffect, useState } from 'react';
import { apiGet, apiPost } from '@/lib/api';
import type { DiscountTier } from '@/lib/partnerPricing';

interface Request { id: number; company: string; contact_name: string; email: string; phone: string; country: string; address?: string; city?: string; investment: string; message: string; details?: string | null; status: string }

const LABELS: Record<string, string> = { legal_status: 'Statut', registration_no: 'N° d’enregistrement', markets: 'Clientèle visée', zone: 'Zone à couvrir', segments: 'Produits', monthly_volume: 'Volume mensuel', sales_points: 'Points de vente', team_size: 'Équipe', customer_base: 'Clientèle existante', channels: 'Réseaux', experience: 'Expérience', level_4c: 'Niveau 4C', level_lab: 'Niveau diamant de labo', level_cert: 'Niveau certificats', prior_trade: 'A déjà vendu du labo', languages: 'Langues', financing: 'Financement', start_date: 'Démarrage', how_found: 'Origine' };
const parseDetails = (d?: string | null): [string, string][] => { try { const o = JSON.parse(d || '{}') as Record<string, string | string[]>; return Object.entries(o).filter(([, v]) => (Array.isArray(v) ? v.length : v)).map(([k, v]) => [LABELS[k] ?? k, Array.isArray(v) ? v.join(', ') : v]); } catch { return []; } };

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
            dès <input type="number" value={t.min_amount} onChange={(e) => edit(t.id, 'min_amount', e.target.value)} className={input} /> USD
            <input type="number" value={t.discount_pct} onChange={(e) => edit(t.id, 'discount_pct', e.target.value)} className={input} /> %
            <button onClick={() => post('partner_tier_save', t)} className="bg-emerald-900 text-white rounded-lg px-3 py-1">Enregistrer</button>
          </div>
        ))}
      </div>
      <div className="bg-white rounded-2xl p-5 space-y-3">
        <h2 className="font-serif text-xl">Demandes ({rows.length})</h2>
        {rows.map((r) => (
          <div key={r.id} className="border-t pt-3">
            <p><b>{r.company}</b> · {r.contact_name} · {r.country} · {r.investment} USD</p>
            <p>{r.email} · {r.phone}</p>
            {(r.address || r.city) && <p className="text-stone-600">{[r.address, r.city, r.country].filter(Boolean).join(', ')}</p>}
            <p className="text-stone-500">{r.message}</p>
            {parseDetails(r.details).length > 0 && <details className="my-2"><summary className="cursor-pointer text-emerald-900">Réponses au questionnaire</summary><dl className="mt-2 grid sm:grid-cols-2 gap-x-6 gap-y-1">{parseDetails(r.details).map(([k, v]) => <div key={k}><dt className="inline text-stone-500">{k} : </dt><dd className="inline">{v}</dd></div>)}</dl></details>}
            <select value={r.status} onChange={(e) => post('partner_status', { id: r.id, status: e.target.value })} className={input}>
              <option value="new">Nouvelle</option><option value="review">En étude</option><option value="approved">Approuvée</option><option value="rejected">Refusée</option>
            </select>
          </div>
        ))}
      </div>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { apiGet, apiPost, ApiError } from '@/lib/api';
import { formatUSD as formatPrice } from '@/lib/currency';

interface Order { id: number; reference: string; full_name: string; email: string; phone: string; message: string; note: string | null; status: string; total_eur: number; created_at: string; items: { stock_id: string; name: string }[] }
const LABEL: Record<string, string> = { new: 'Nouvelle', confirmed: 'Confirmée', paid: 'Payée', shipped: 'Expédiée', delivered: 'Livrée', cancelled: 'Annulée' };
const box = 'bg-white border border-stone-200 rounded-2xl p-4';
const ctl = 'border border-stone-300 rounded-xl px-3 py-2 text-sm bg-white';
const PAID = ['paid', 'shipped', 'delivered'];

export function Shop({ view, onStockChange }: { view: 'orders' | 'clients'; onStockChange: () => void }) {
  const [orders, setOrders] = useState<Order[]>([]);
  const [q, setQ] = useState('');
  const [filter, setFilter] = useState('all');
  const [msg, setMsg] = useState('');
  const load = () => apiGet<Order[]>('/api/index.php?action=orders').then(setOrders).catch(() => setMsg('Chargement impossible. Vérifiez que migration_admin.sql est importé.'));
  useEffect(() => { load(); }, []);

  const save = async (o: Order, patch: Partial<Order>) => {
    setMsg('');
    try { await apiPost('/api/index.php?action=update_order', { id: o.id, status: o.status, note: o.note ?? '', ...patch }); onStockChange(); }
    catch (e) { setMsg(e instanceof ApiError && e.code === 'stone_taken' ? 'Une pierre de cette commande n’est plus disponible.' : 'Enregistrement impossible.'); }
    load();
  };
  const match = (o: Order) => [o.reference, o.full_name, o.email, o.phone].join(' ').toLowerCase().includes(q.toLowerCase());
  const clients = Object.values(orders.reduce<Record<string, Order[]>>((m, o) => { (m[o.email] ||= []).push(o); return m; }, {})).filter((l) => l.some(match));
  const paid = (l: Order[]) => l.filter((o) => PAID.includes(o.status)).reduce((s, o) => s + o.total_eur, 0);

  return (
    <div className="space-y-3">
      <div className="flex flex-wrap gap-2">
        <input value={q} onChange={(e) => setQ(e.target.value)} placeholder="Rechercher nom, e-mail, référence" className={`${ctl} flex-1`} />
        {view === 'orders' && (
          <select value={filter} onChange={(e) => setFilter(e.target.value)} className={ctl}>
            <option value="all">Tous les statuts</option>
            {Object.entries(LABEL).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
          </select>
        )}
      </div>
      {msg && <p role="alert" className="text-sm text-red-700">{msg}</p>}
      <p className="text-sm text-stone-600">{orders.filter((o) => o.status === 'new').length} nouvelle(s), {formatPrice(paid(orders))} encaissés</p>
      {view === 'orders' ? orders.filter((o) => match(o) && (filter === 'all' || o.status === filter)).map((o) => (
        <details key={o.id} className={box}>
          <summary className="cursor-pointer text-sm">{o.reference}, {o.full_name}, {formatPrice(o.total_eur)} ({LABEL[o.status]})</summary>
          <div className="mt-3 space-y-2 text-sm">
            <p>{o.email} {o.phone} le {o.created_at.slice(0, 10)}</p>
            {o.items.map((i) => <p key={i.stock_id}>{i.stock_id} : {i.name}</p>)}
            {o.message && <p className="text-stone-500">{o.message}</p>}
            <select aria-label="Statut" value={o.status} onChange={(e) => save(o, { status: e.target.value })} className={ctl}>
              {Object.entries(LABEL).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
            </select>
            <textarea aria-label="Note interne" placeholder="Note interne" defaultValue={o.note ?? ''} onBlur={(e) => e.target.value !== (o.note ?? '') && save(o, { note: e.target.value })} className={`${ctl} w-full`} />
          </div>
        </details>
      )) : clients.map((l) => (
        <div key={l[0].email} className={`${box} text-sm`}>
          <p className="font-medium">{l[0].full_name} {paid(l) >= 5000 && <span className="ml-2 text-emerald-800">VIP</span>}</p>
          <p><a className="underline" href={`mailto:${l[0].email}`}>{l[0].email}</a> {l[0].phone}</p>
          <p className="text-stone-500">{l.length} commande(s), {formatPrice(paid(l))} payés : {l.map((o) => o.reference).join(', ')}</p>
        </div>
      ))}
      {!orders.length && !msg && <p className="text-sm text-stone-500">Aucune commande pour le moment.</p>}
    </div>
  );
}

export function Upload360({ frames, onChange }: { frames: string[]; onChange: (f: string[]) => void }) {
  const [state, setState] = useState('');
  const upload = async (list: FileList) => {
    const urls: string[] = [];
    const files = Array.from(list).sort((a, b) => a.name.localeCompare(b.name, undefined, { numeric: true }));
    try {
      for (const file of files) {
        setState(`Envoi ${urls.length + 1}/${files.length}…`);
        const data = new FormData();
        data.append('file', file);
        const res = await fetch('/api/index.php?action=upload', { method: 'POST', body: data });
        if (!res.ok) throw new Error();
        urls.push((await res.json()).url);
      }
      onChange(urls);
      setState('');
    } catch { setState(`Échec sur l’image ${urls.length + 1} (JPG, PNG ou WebP, 2 Mo maximum).`); }
  };
  return (
    <div className="border border-dashed border-stone-300 rounded-2xl p-4 text-sm space-y-2">
      <p>Vue 360° : sélectionnez 8 à 72 photos, numérotées dans l’ordre de rotation.</p>
      <input type="file" multiple accept="image/jpeg,image/png,image/webp" onChange={(e) => e.target.files && upload(e.target.files)} />
      <p aria-live="polite">{state || `${frames.length} image(s)`} {frames.length > 0 && <button type="button" className="underline text-red-700 ml-2" onClick={() => onChange([])}>Retirer</button>}</p>
      <div className="flex gap-1 overflow-x-auto">{frames.map((f) => <img key={f} src={f} alt="" className="w-12 h-12 object-cover rounded" />)}</div>
    </div>
  );
}

import { useEffect, useState } from 'react';
import { Loader2, Lock, Plus, Pencil, Trash2, X, Check, LogOut, Gem, Copy, Download } from 'lucide-react';
import { useAuth } from '@/lib/auth';
import { apiGet, apiPost, ApiError } from '@/lib/api';
import { formatUSD as formatPrice } from '@/lib/currency';
import type { Diamond } from '@/lib/types';
import { AdminPartners } from '@/pages/AdminPartners';
import { Shop, Upload360 } from '@/pages/AdminShop';
import { AdminHome, AdminMessages } from '@/pages/AdminHome';
import { AdminCms } from '@/pages/AdminCms';

const SHAPES = ['cushion', 'round', 'oval', 'pear', 'emerald', 'princess', 'radiant', 'marquise'];
const COLORS = ['Colorless', 'Yellow', 'Pink', 'Blue', 'Green', 'Orange', 'Brown', 'Black', 'Purple'];
const INTENSITIES = ['Colorless', 'Fancy Light', 'Fancy', 'Fancy Intense', 'Fancy Vivid', 'Fancy Deep'];
const CLARITIES = ['FL', 'VVS1', 'VVS2', 'VS1', 'VS2', 'SI1', 'SI2'];
const CUTS = ['Excellent', 'Very Good'];
const STATUSES = ['available', 'reserved', 'sold'];
const BADGE_LABEL: Record<string, string> = { '': 'Aucun', bestseller: 'Best-seller', new: 'Nouveauté', last: 'Fin de stock' };

interface FormState {
  stock_id: string;
  name: string;
  shape: string;
  carat: string;
  color: string;
  overtone: string;
  intensity: string;
  clarity: string;
  cut: string;
  certificate_lab: string;
  certificate_number: string;
  measurements: string;
  origin: string;
  price_eur: string;
  image_url: string;
  image_url_2: string;
  description: string;
  status: string;
  badge: string;
  old_price_eur: string;
  images_360: string[];
}

const EMPTY_FORM: FormState = {
  stock_id: '',
  name: '',
  shape: 'cushion',
  carat: '',
  color: 'Yellow',
  overtone: '',
  intensity: 'Fancy',
  clarity: 'VS1',
  cut: 'Excellent',
  certificate_lab: 'IGI',
  certificate_number: '',
  measurements: '',
  origin: 'Lab Grown',
  price_eur: '',
  image_url: '',
  image_url_2: '',
  description: '',
  status: 'available',
  badge: '',
  old_price_eur: '',
  images_360: [],
};

function toFormState(d: Diamond): FormState {
  return {
    stock_id: d.stock_id,
    name: d.name,
    shape: d.shape,
    carat: String(d.carat),
    color: d.color,
    overtone: d.overtone ?? '',
    intensity: d.intensity,
    clarity: d.clarity,
    cut: d.cut,
    certificate_lab: d.certificate_lab,
    certificate_number: d.certificate_number,
    measurements: d.measurements ?? '',
    origin: d.origin,
    price_eur: String(d.price_eur),
    image_url: d.image_url ?? '',
    image_url_2: d.image_url_2 ?? '',
    description: d.description ?? '',
    status: d.status,
    badge: d.badge ?? '',
    images_360: d.images_360 ?? [],
    old_price_eur: d.old_price_eur ? String(d.old_price_eur) : '',
  };
}

function toPayload(f: FormState) {
  return {
    stock_id: f.stock_id.trim(),
    name: f.name.trim(),
    shape: f.shape,
    carat: Number(f.carat),
    color: f.color,
    overtone: f.overtone.trim() || null,
    intensity: f.intensity,
    clarity: f.clarity,
    cut: f.cut,
    polish: 'Excellent',
    symmetry: 'Excellent',
    fluorescence: 'None',
    certificate_lab: f.certificate_lab,
    certificate_number: f.certificate_number.trim(),
    measurements: f.measurements.trim() || null,
    origin: f.origin,
    price_eur: Math.round(Number(f.price_eur)),
    image_url: f.image_url.trim() || null,
    image_url_2: f.image_url_2.trim() || null,
    description: f.description.trim() || null,
    status: f.status,
    badge: f.badge || null,
    images_360: f.images_360,
    old_price_eur: Math.round(Number(f.old_price_eur)) || null,
  };
}

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <div>
      <label className="text-sm text-stone-600 block mb-1.5">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-stone-300 rounded-xl px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-700"
      >
        {options.map((o) => (
          <option key={o} value={o}>{o}</option>
        ))}
      </select>
    </div>
  );
}

function Input({ label, value, onChange, type = 'text', required = false, placeholder = '' }: { label: string; value: string; onChange: (v: string) => void; type?: string; required?: boolean; placeholder?: string }) {
  return (
    <div>
      <label className="text-sm text-stone-600 block mb-1.5">{label}</label>
      <input
        type={type}
        value={value}
        required={required}
        placeholder={placeholder}
        step={type === 'number' ? 'any' : undefined}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-stone-300 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
      />
    </div>
  );
}

function LoginForm() {
  const { signIn, signUp } = useAuth();
  const [mode, setMode] = useState<'signin' | 'signup'>('signin');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const { error: err } = mode === 'signin' ? await signIn(email, password) : await signUp(email, password);
    if (err) setError(err);
    setBusy(false);
  };

  return (
    <div className="max-w-md mx-auto px-4 py-24">
      <div className="bg-white border border-stone-200 rounded-3xl p-8">
        <div className="text-center mb-8">
          <Lock size={22} className="text-stone-500 mx-auto mb-3" />
          <h1 className="font-serif text-3xl text-stone-900">Espace administrateur</h1>
          <p className="text-xs text-stone-500 mt-2">
            {mode === 'signin' ? 'Connectez-vous pour gérer le catalogue.' : 'Créez le compte administrateur de la Maison.'}
          </p>
        </div>
        <form onSubmit={submit} className="space-y-4">
          <Input label="E-mail" value={email} onChange={setEmail} type="email" required />
          <Input label="Mot de passe" value={password} onChange={setPassword} type="password" required />
          {error && <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl p-3">{error}</p>}
          <button
            type="submit"
            disabled={busy}
            className="w-full inline-flex items-center justify-center gap-2 bg-stone-900 text-white text-sm uppercase tracking-[0.14em] rounded-full py-3.5 hover:bg-stone-700 transition-colors disabled:opacity-60"
          >
            {busy && <Loader2 size={15} className="animate-spin" />}
            {mode === 'signin' ? 'Se connecter' : 'Créer le compte'}
          </button>
        </form>
        <button
          onClick={() => setMode(mode === 'signin' ? 'signup' : 'signin')}
          className="w-full mt-5 text-xs text-stone-500 underline underline-offset-4 hover:text-stone-900"
        >
          {mode === 'signin' ? "Créer le premier compte administrateur" : 'J’ai déjà un compte'}
        </button>
      </div>
    </div>
  );
}

function DiamondForm({ initial, copy, onClose, onSaved }: { initial: Diamond | null; copy?: Diamond; onClose: () => void; onSaved: () => void }) {
  const [form, setForm] = useState<FormState>(
    initial ? toFormState(initial) : copy ? { ...toFormState(copy), stock_id: `${copy.stock_id}-COPIE`, certificate_number: '' } : EMPTY_FORM,
  );
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const set = (k: Exclude<keyof FormState, 'images_360'>) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

  const submit = async (e: React.FormEvent) => {
    e.preventDefault();
    setBusy(true);
    setError(null);
    const payload = toPayload(form);
    try {
      await apiPost(
        initial ? '/api/index.php?action=update_diamond' : '/api/index.php?action=create_diamond',
        initial ? { ...payload, stock_id_original: initial.stock_id } : payload,
      );
      onSaved();
    } catch (e) {
      setError(
        e instanceof ApiError && e.code === 'duplicate'
          ? 'Cette référence (stock_id) ou ce numéro de certificat existe déjà.'
          : "Impossible d'enregistrer le diamant. Vérifiez les champs et réessayez.",
      );
      setBusy(false);
      return;
    }
  };

  return (
    <div className="fixed inset-0 z-50 overflow-y-auto bg-stone-900/40 p-4 sm:p-8" onClick={onClose}>
      <div className="max-w-3xl mx-auto bg-white rounded-3xl p-8" onClick={(e) => e.stopPropagation()}>
        <div className="flex items-center justify-between mb-8">
          <h2 className="font-serif text-2xl text-stone-900">
            {initial ? 'Modifier le diamant' : 'Nouveau diamant'}
          </h2>
          <button onClick={onClose} className="p-1.5 text-stone-500 hover:text-stone-900" aria-label="Fermer">
            <X size={20} />
          </button>
        </div>

        <form onSubmit={submit} className="space-y-5">
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Référence (stock_id)" value={form.stock_id} onChange={set('stock_id')} required placeholder="LD-CUSH-301" />
            <Input label="Nom affiché" value={form.name} onChange={set('name')} required placeholder="Diamant de synthèse Cushion…" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <Select label="Forme" value={form.shape} onChange={set('shape')} options={SHAPES} />
            <Input label="Carat" value={form.carat} onChange={set('carat')} type="number" required />
            <Select label="Couleur" value={form.color} onChange={set('color')} options={COLORS} />
            <Input label="Overtone" value={form.overtone} onChange={set('overtone')} placeholder="Yellowish" />
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
            <Select label="Intensité" value={form.intensity} onChange={set('intensity')} options={INTENSITIES} />
            <Select label="Pureté" value={form.clarity} onChange={set('clarity')} options={CLARITIES} />
            <Select label="Taille" value={form.cut} onChange={set('cut')} options={CUTS} />
            <Select label="Statut" value={form.status} onChange={set('status')} options={STATUSES} />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <Input label="Prix (USD)" value={form.price_eur} onChange={set('price_eur')} type="number" required />
            <Input label="Laboratoire" value={form.certificate_lab} onChange={set('certificate_lab')} />
            <Input label="N° de certificat" value={form.certificate_number} onChange={set('certificate_number')} required />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Photo principale (URL)" value={form.image_url} onChange={set('image_url')} placeholder="https://…" />
            <Input label="Photo secondaire (URL)" value={form.image_url_2} onChange={set('image_url_2')} placeholder="https://…" />
          </div>

          <div>
            <label className="text-sm text-stone-600 block mb-1.5">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => set('description')(e.target.value)}
              rows={3}
              className="w-full border border-stone-300 rounded-xl px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-emerald-700"
            />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 bg-emerald-50 rounded-2xl p-4">
            <div>
              <label className="text-sm text-stone-600 block mb-1.5">Badge affiché en boutique</label>
              <select value={form.badge} onChange={(e) => set('badge')(e.target.value)} className="w-full border border-stone-300 rounded-xl px-3 py-2.5 text-sm bg-white">
                {Object.entries(BADGE_LABEL).map(([v, l]) => <option key={v} value={v}>{l}</option>)}
              </select>
            </div>
            <Input label="Ancien prix barré (USD), pour une remise" value={form.old_price_eur} onChange={set('old_price_eur')} type="number" />
          </div>

          <Upload360 frames={form.images_360} onChange={(images_360) => setForm((f) => ({ ...f, images_360 }))} />

          {error && <p className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl p-3">{error}</p>}

          <div className="flex justify-end gap-3 pt-2">
            <button type="button" onClick={onClose} className="text-sm text-stone-600 px-6 py-3 hover:text-stone-900">
              Annuler
            </button>
            <button
              type="submit"
              disabled={busy}
              className="inline-flex items-center gap-2 bg-stone-900 text-white text-sm uppercase tracking-[0.14em] rounded-full px-8 py-3 hover:bg-stone-700 transition-colors disabled:opacity-60"
            >
              {busy ? <Loader2 size={15} className="animate-spin" /> : <Check size={15} />}
              Enregistrer
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}

const STATUS_LABEL: Record<string, string> = { available: 'Disponible', reserved: 'Réservé', sold: 'Vendu' };
const STATUS_STYLE: Record<string, string> = { available: 'bg-emerald-100 text-emerald-800', reserved: 'bg-amber-100 text-amber-800', sold: 'bg-stone-200 text-stone-600' };
const card = 'bg-white border border-stone-200 rounded-2xl';
const ctl = 'border border-stone-300 rounded-xl px-3 py-2 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-emerald-700';

function exportCsv(list: Diamond[]) {
  const cols = ['stock_id', 'name', 'shape', 'carat', 'color', 'clarity', 'certificate_number', 'price_eur', 'old_price_eur', 'badge', 'status'] as const;
  const cell = (v: unknown) => `"${String(v ?? '').replace(/^([=+\-@])/, "'$1").replace(/"/g, '""')}"`;
  const csv = [cols.join(';'), ...list.map((d) => cols.map((c) => cell(d[c])).join(';'))].join('\n');
  const url = URL.createObjectURL(new Blob(['\ufeff' + csv], { type: 'text/csv;charset=utf-8' }));
  const a = document.createElement('a');
  a.href = url;
  a.download = 'catalogue-diamvero.csv';
  a.click();
  URL.revokeObjectURL(url);
}

function Dashboard() {
  const { user, signOut } = useAuth();
  const [tab, setTab] = useState<'overview' | 'stones' | 'orders' | 'clients' | 'partners' | 'pages' | 'home' | 'messages'>('overview');
  const [diamonds, setDiamonds] = useState<Diamond[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [form, setForm] = useState<{ initial: Diamond | null; copy?: Diamond } | null>(null);
  const [toDelete, setToDelete] = useState<Diamond[]>([]);
  const [selected, setSelected] = useState<string[]>([]);
  const [search, setSearch] = useState('');
  const [status, setStatus] = useState('all');
  const [sort, setSort] = useState('recent');

  const load = async () => {
    try {
      setDiamonds(await apiGet<Diamond[]>('/api/index.php?action=diamonds&order=created_at:desc'));
    } catch {
      setError('Impossible de charger le catalogue. Actualisez la page.');
    }
    setLoading(false);
  };
  useEffect(() => { load(); }, []);

  const run = async (jobs: () => Promise<void>) => {
    setError('');
    try {
      await jobs();
      setSelected([]);
    } catch {
      setError('Une action a échoué. Vérifiez la liste puis réessayez.');
    }
    await load();
  };

  const changeStatus = (list: Diamond[], next: string) =>
    run(async () => {
      for (const d of list) {
        await apiPost('/api/index.php?action=update_diamond', { ...toPayload({ ...toFormState(d), status: next }), stock_id_original: d.stock_id });
      }
    });

  const [percent, setPercent] = useState('10');
  const discount = (pct: number) => {
    if (pct < 0 || pct > 90) return setError('La remise doit être comprise entre 1 et 90 %.');
    run(async () => {
      for (const d of chosen) {
        const base = d.old_price_eur || d.price_eur;
        await apiPost('/api/index.php?action=update_diamond', { ...toPayload(toFormState(d)), price_eur: Math.round(base * (1 - pct / 100)), old_price_eur: pct ? base : null, stock_id_original: d.stock_id });
      }
    });
  };

  const remove = () => {
    const list = toDelete;
    setToDelete([]);
    run(async () => {
      for (const d of list) await apiPost('/api/index.php?action=delete_diamond', { stock_id: d.stock_id });
    });
  };

  const q = search.trim().toLowerCase();
  const filtered = diamonds
    .filter((d) => status === 'all' || d.status === status)
    .filter((d) => [d.name, d.stock_id, d.certificate_number, d.color, d.shape].join(' ').toLowerCase().includes(q));
  if (sort === 'price-asc') filtered.sort((a, b) => a.price_eur - b.price_eur);
  if (sort === 'price-desc') filtered.sort((a, b) => b.price_eur - a.price_eur);
  const chosen = diamonds.filter((d) => selected.includes(d.stock_id));
  const available = diamonds.filter((d) => d.status === 'available');
  const stats = [
    ['Pierres au catalogue', diamonds.length],
    ['Disponibles', available.length],
    ['Valeur disponible', formatPrice(available.reduce((s, d) => s + d.price_eur, 0))],
    ['En promotion', diamonds.filter((d) => (d.old_price_eur ?? 0) > d.price_eur).length],
  ];

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-8 grid lg:grid-cols-[230px_1fr] gap-6">
      <aside className="bg-stone-900 text-white rounded-3xl p-4 flex lg:flex-col gap-2 flex-wrap lg:self-start lg:sticky lg:top-24">
        <p className="font-serif text-2xl px-3 py-2 lg:mb-4 flex items-center gap-2"><Gem size={18} /> Atelier</p>
        {([['overview', 'Vue d’ensemble'], ['stones', 'Diamants'], ['orders', 'Commandes'], ['clients', 'Clients'], ['partners', 'Marchands'], ['pages', 'Éditeur de pages'], ['home', 'Contenu de l’accueil'], ['messages', 'Messages']] as const).map(([id, label]) => (
          <button key={id} onClick={() => setTab(id)} className={`text-left text-sm rounded-xl px-3 py-2.5 ${tab === id ? 'bg-white text-stone-900' : 'hover:bg-white/10'}`}>{label}</button>
        ))}
        <button onClick={() => signOut()} className="text-left text-sm rounded-xl px-3 py-2.5 hover:bg-white/10 flex items-center gap-2 lg:mt-8"><LogOut size={14} /> Se déconnecter</button>
        <p className="hidden lg:block text-xs text-white/60 px-3 break-all">{user?.email}</p>
      </aside>

      <div className="min-w-0 space-y-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h1 className="font-serif text-3xl text-stone-900">{{ overview: 'Vue d’ensemble', stones: 'Diamants', orders: 'Commandes', clients: 'Clients', partners: 'Marchands', pages: 'Éditeur visuel du site', home: 'Contenu de l’accueil', messages: 'Messages et newsletter' }[tab]}</h1>
          <div className="flex gap-2">
            <button onClick={() => exportCsv(filtered)} className={`${ctl} inline-flex items-center gap-2`}><Download size={15} /> Exporter CSV</button>
            <button onClick={() => setForm({ initial: null })} className="inline-flex items-center gap-2 bg-emerald-900 text-white text-sm rounded-xl px-4 py-2 hover:bg-emerald-800"><Plus size={15} /> Ajouter un diamant</button>
          </div>
        </div>
        {error && <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl p-3">{error}</p>}

        {loading ? (
          <Loader2 className="animate-spin text-stone-400 mx-auto my-20" size={28} />
        ) : tab === 'partners' ? (
          <AdminPartners />
        ) : tab === 'orders' || tab === 'clients' ? (
          <Shop view={tab} onStockChange={load} />
        ) : tab === 'pages' ? (
          <AdminCms />
        ) : tab === 'home' ? (
          <AdminHome />
        ) : tab === 'messages' ? (
          <AdminMessages />
        ) : tab === 'overview' ? (
          <>
            <div className="grid grid-cols-2 xl:grid-cols-4 gap-4">
              {stats.map(([label, value]) => (
                <div key={label} className={`${card} p-5`}>
                  <p className="text-sm text-stone-500">{label}</p>
                  <p className="font-serif text-3xl text-stone-900 mt-2">{value}</p>
                </div>
              ))}
            </div>
            <div className={`${card} p-5 space-y-3`}>
              <h2 className="font-serif text-xl">Stock par forme</h2>
              {SHAPES.map((s) => {
                const n = diamonds.filter((d) => d.shape === s).length;
                return (
                  <div key={s} className="flex items-center gap-3 text-sm">
                    <span className="w-20 capitalize">{s}</span>
                    <div className="flex-1 h-2 bg-stone-100 rounded-full"><div className="h-2 bg-emerald-800 rounded-full" style={{ width: `${diamonds.length ? (n / diamonds.length) * 100 : 0}%` }} /></div>
                    <span className="w-6 text-right">{n}</span>
                  </div>
                );
              })}
            </div>
          </>
        ) : (
          <>
            <div className="flex flex-wrap gap-2">
              <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder="Rechercher un nom, une référence, un certificat" className={`${ctl} flex-1 min-w-[220px]`} />
              <select value={status} onChange={(e) => { setStatus(e.target.value); setSelected([]); }} className={ctl}>
                <option value="all">Tous les statuts</option>
                {STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
              </select>
              <select value={sort} onChange={(e) => setSort(e.target.value)} className={ctl}>
                <option value="recent">Plus récents</option>
                <option value="price-asc">Prix croissant</option>
                <option value="price-desc">Prix décroissant</option>
              </select>
            </div>
            {chosen.length > 0 && (
              <div className="flex flex-wrap items-center gap-2 bg-emerald-50 border border-emerald-200 rounded-xl p-3 text-sm">
                <span className="mr-auto">{chosen.length} sélectionné(s)</span>
                {STATUSES.map((s) => <button key={s} onClick={() => changeStatus(chosen, s)} className={ctl}>Marquer « {STATUS_LABEL[s]} »</button>)}
                <input type="number" min="1" max="90" aria-label="Remise en %" value={percent} onChange={(e) => setPercent(e.target.value)} className={`${ctl} w-20`} />
                <button onClick={() => Number(percent) > 0 && discount(Number(percent))} className={ctl}>Appliquer la remise (%)</button>
                <button onClick={() => discount(0)} className={ctl}>Retirer la promo</button>
                <button onClick={() => setToDelete(chosen)} className={`${ctl} text-red-700`}>Supprimer</button>
              </div>
            )}
            <div className={`${card} overflow-x-auto`}>
              <table className="w-full text-sm">
                <tbody className="divide-y divide-stone-100">
                  {filtered.map((d) => (
                    <tr key={d.stock_id} className="hover:bg-stone-50">
                      <td className="pl-4"><input type="checkbox" aria-label={`Sélectionner ${d.stock_id}`} checked={selected.includes(d.stock_id)} onChange={() => setSelected((s) => s.includes(d.stock_id) ? s.filter((x) => x !== d.stock_id) : [...s, d.stock_id])} /></td>
                      <td className="p-3">
                        <div className="flex items-center gap-3 min-w-[240px]">
                          <img src={d.image_url ?? ''} alt="" className="w-12 h-12 rounded-xl object-cover bg-stone-100" />
                          <div>
                            <p className="text-stone-900 line-clamp-1">{d.name}</p>
                            <p className="text-xs text-stone-500">{d.stock_id}, {d.carat.toFixed(2)} ct {d.badge && <span className="ml-1 text-emerald-800 font-medium">{BADGE_LABEL[d.badge]}</span>}</p>
                          </div>
                        </div>
                      </td>
                      <td className="p-3 whitespace-nowrap">
                        {formatPrice(d.price_eur)}
                        {(d.old_price_eur ?? 0) > d.price_eur && <span className="block text-xs text-red-700">-{Math.round((1 - d.price_eur / d.old_price_eur!) * 100)} %</span>}
                      </td>
                      <td className="p-3">
                        <select aria-label="Statut" value={d.status} onChange={(e) => changeStatus([d], e.target.value)} className={`rounded-full px-3 py-1 text-xs border-0 ${STATUS_STYLE[d.status]}`}>
                          {STATUSES.map((s) => <option key={s} value={s}>{STATUS_LABEL[s]}</option>)}
                        </select>
                      </td>
                      <td className="p-3 whitespace-nowrap text-right">
                        <button onClick={() => setForm({ initial: d })} className="p-2" aria-label="Modifier"><Pencil size={15} /></button>
                        <button onClick={() => setForm({ initial: null, copy: d })} className="p-2" aria-label="Dupliquer"><Copy size={15} /></button>
                        <button onClick={() => setToDelete([d])} className="p-2 text-red-600" aria-label="Supprimer"><Trash2 size={15} /></button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
              {filtered.length === 0 && <p className="text-center text-stone-500 text-sm py-10">Aucun diamant ne correspond. Modifiez la recherche ou le filtre.</p>}
            </div>
          </>
        )}
      </div>

      {form && <DiamondForm initial={form.initial} copy={form.copy} onClose={() => setForm(null)} onSaved={() => { setForm(null); load(); }} />}

      {toDelete.length > 0 && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/50 p-4" onClick={() => setToDelete([])}>
          <div className={`${card} p-7 max-w-sm w-full`} onClick={(e) => e.stopPropagation()}>
            <h3 className="font-serif text-xl mb-2">Supprimer {toDelete.length} diamant(s) ?</h3>
            <p className="text-sm text-stone-600 mb-6">Cette action est définitive.</p>
            <div className="flex justify-end gap-3">
              <button onClick={() => setToDelete([])} className={ctl}>Annuler</button>
              <button onClick={remove} className="bg-red-700 text-white text-sm rounded-xl px-4 py-2">Supprimer</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export function AdminPage() {
  const { user, isAdmin, loading } = useAuth();

  if (loading) {
    return (
      <div className="py-32 flex justify-center">
        <Loader2 className="animate-spin text-stone-400" size={28} />
      </div>
    );
  }

  if (!user) return <LoginForm />;
  if (!isAdmin) {
    return (
      <div className="max-w-md mx-auto px-4 py-24 text-center">
        <Lock size={24} className="text-stone-400 mx-auto mb-4" />
        <h1 className="font-serif text-2xl text-stone-900 mb-2">Accès non autorisé</h1>
        <p className="text-sm text-stone-600">Ce compte n'a pas les droits d'administration du catalogue.</p>
      </div>
    );
  }

  return <Dashboard />;
}

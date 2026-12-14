import { useEffect, useMemo, useState } from 'react';
import { Loader2, Lock, Plus, Pencil, Trash2, X, Check, LogOut, Gem, Clock, Ban, Wallet, Search } from 'lucide-react';
import { useAuth } from '@/lib/auth';
import { useT } from '@/lib/useT';
import { apiGet, apiPost, ApiError } from '@/lib/api';
import { formatPrice } from '@/lib/format';
import type { Diamond } from '@/lib/types';

const SHAPES = ['cushion', 'round', 'oval', 'pear', 'emerald', 'princess', 'radiant', 'marquise'];
const COLORS = ['Colorless', 'Yellow', 'Pink', 'Blue', 'Green', 'Orange', 'Brown', 'Black', 'Purple'];
const INTENSITIES = ['Colorless', 'Fancy Light', 'Fancy', 'Fancy Intense', 'Fancy Vivid', 'Fancy Deep'];
const CLARITIES = ['FL', 'VVS1', 'VVS2', 'VS1', 'VS2', 'SI1', 'SI2'];
const CUTS = ['Excellent', 'Very Good'];
const STATUSES = ['available', 'reserved', 'sold'];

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
  };
}

function Select({ label, value, onChange, options }: { label: string; value: string; onChange: (v: string) => void; options: string[] }) {
  return (
    <div>
      <label className="text-[11px] uppercase tracking-[0.14em] text-stone-500 block mb-1.5">{label}</label>
      <select
        value={value}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-stone-300 rounded-lg px-3 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-stone-400"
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
      <label className="text-[11px] uppercase tracking-[0.14em] text-stone-500 block mb-1.5">{label}</label>
      <input
        type={type}
        value={value}
        required={required}
        placeholder={placeholder}
        step={type === 'number' ? 'any' : undefined}
        onChange={(e) => onChange(e.target.value)}
        className="w-full border border-stone-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-stone-400"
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

function DiamondForm({ initial, onClose, onSaved }: { initial: Diamond | null; onClose: () => void; onSaved: () => void }) {
  const [form, setForm] = useState<FormState>(initial ? toFormState(initial) : EMPTY_FORM);
  const [error, setError] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const set = (k: keyof FormState) => (v: string) => setForm((f) => ({ ...f, [k]: v }));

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
            <Input label="Prix (€)" value={form.price_eur} onChange={set('price_eur')} type="number" required />
            <Input label="Laboratoire" value={form.certificate_lab} onChange={set('certificate_lab')} />
            <Input label="N° de certificat" value={form.certificate_number} onChange={set('certificate_number')} required />
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <Input label="Photo principale (URL)" value={form.image_url} onChange={set('image_url')} placeholder="https://…" />
            <Input label="Photo secondaire (URL)" value={form.image_url_2} onChange={set('image_url_2')} placeholder="https://…" />
          </div>

          <div>
            <label className="text-[11px] uppercase tracking-[0.14em] text-stone-500 block mb-1.5">Description</label>
            <textarea
              value={form.description}
              onChange={(e) => set('description')(e.target.value)}
              rows={3}
              className="w-full border border-stone-300 rounded-lg px-3 py-2.5 text-sm focus:outline-none focus:ring-2 focus:ring-stone-400"
            />
          </div>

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

function StatCard({ icon: Icon, label, value, hint }: { icon: typeof Gem; label: string; value: string; hint?: string }) {
  return (
    <div className="bg-white border border-stone-200 rounded-2xl p-5">
      <div className="flex items-center gap-2 text-stone-500 mb-3">
        <Icon size={16} />
        <span className="text-[11px] uppercase tracking-[0.14em]">{label}</span>
      </div>
      <p className="font-serif text-2xl text-stone-900">{value}</p>
      {hint && <p className="text-[11px] text-stone-500 mt-1">{hint}</p>}
    </div>
  );
}

function Dashboard() {
  const { user, signOut } = useAuth();
  const { t } = useT();
  const [diamonds, setDiamonds] = useState<Diamond[]>([]);
  const [loading, setLoading] = useState(true);
  const [editing, setEditing] = useState<Diamond | null>(null);
  const [creating, setCreating] = useState(false);
  const [deleting, setDeleting] = useState<Diamond | null>(null);
  const [search, setSearch] = useState('');
  const [statusFilter, setStatusFilter] = useState<'all' | 'available' | 'reserved' | 'sold'>('all');
  const [sort, setSort] = useState<'created' | 'price-asc' | 'price-desc' | 'carat-desc'>('created');

  const load = async () => {
    setLoading(true);
    try {
      const data = await apiGet<Diamond[]>('/api/index.php?action=diamonds&order=created_at:desc');
      setDiamonds(data);
    } catch {
      // Le message d'erreur existant s'affiche via l'état vide.
    }
    setLoading(false);
  };

  useEffect(() => {
    load();
  }, []);

  const confirmDelete = async () => {
    if (!deleting) return;
    try {
      await apiPost('/api/index.php?action=delete_diamond', { stock_id: deleting.stock_id });
      setDeleting(null);
      load();
    } catch {
      // Suppression impossible : on laisse la liste inchangée.
    }
  };

  const filtered = useMemo(() => {
    let list = diamonds;
    if (statusFilter !== 'all') list = list.filter((d) => d.status === statusFilter);
    const q = search.trim().toLowerCase();
    if (q) {
      list = list.filter((d) =>
        [d.name, d.stock_id, d.certificate_number, d.certificate_lab, d.color, d.shape]
          .some((v) => (v ?? '').toLowerCase().includes(q)),
      );
    }
    const sorted = [...list];
    if (sort === 'price-asc') sorted.sort((a, b) => a.price_eur - b.price_eur);
    else if (sort === 'price-desc') sorted.sort((a, b) => b.price_eur - a.price_eur);
    else if (sort === 'carat-desc') sorted.sort((a, b) => b.carat - a.carat);
    return sorted;
  }, [diamonds, search, statusFilter, sort]);

  const stats = useMemo(() => {
    const available = diamonds.filter((d) => d.status === 'available');
    const reserved = diamonds.filter((d) => d.status === 'reserved');
    const sold = diamonds.filter((d) => d.status === 'sold');
    const totalValue = available.reduce((s, d) => s + d.price_eur, 0);
    const totalCarats = diamonds.reduce((s, d) => s + d.carat, 0);
    const avg = available.length ? Math.round(totalValue / available.length) : 0;
    return { available: available.length, reserved: reserved.length, sold: sold.length, totalValue, totalCarats, avg };
  }, [diamonds]);

  return (
    <div className="max-w-7xl mx-auto px-4 sm:px-6 py-10">
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 mb-8">
        <div>
          <h1 className="font-serif text-3xl text-stone-900">{t('catalog')}</h1>
          <p className="text-xs text-stone-500 mt-1">{diamonds.length} {t('diamonds')} · {t('signedAs')} {user?.email}</p>
        </div>
        <div className="flex items-center gap-3">
          <button
            onClick={() => setCreating(true)}
            className="inline-flex items-center gap-2 bg-stone-900 text-white text-xs uppercase tracking-[0.14em] rounded-full px-6 py-3 hover:bg-stone-700 transition-colors"
          >
            <Plus size={15} /> {t('addDiamond')}
          </button>
          <button
            onClick={() => signOut()}
            className="inline-flex items-center gap-2 border border-stone-300 text-stone-700 text-xs uppercase tracking-[0.14em] rounded-full px-5 py-3 hover:border-stone-900 transition-colors"
          >
            <LogOut size={14} /> {t('logout')}
          </button>
        </div>
      </div>

      <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 mb-8">
        <StatCard icon={Gem} label={t('statTotal')} value={String(diamonds.length)} />
        <StatCard icon={Check} label={t('statAvailable')} value={String(stats.available)} />
        <StatCard icon={Clock} label={t('statReserved')} value={String(stats.reserved)} />
        <StatCard icon={Ban} label={t('statSold')} value={String(stats.sold)} />
        <StatCard icon={Wallet} label={t('statValue')} value={formatPrice(stats.totalValue)} hint={`${t('statAvgPrice')}: ${formatPrice(stats.avg)}`} />
        <StatCard icon={Gem} label={t('statCarats')} value={`${stats.totalCarats.toFixed(2)} ct`} />
      </div>

      <div className="flex flex-col md:flex-row gap-3 mb-5">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3.5 top-1/2 -translate-y-1/2 text-stone-400" />
          <input
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder={t('searchPlaceholder')}
            className="w-full border border-stone-300 rounded-full pl-10 pr-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-stone-400"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => setStatusFilter(e.target.value as typeof statusFilter)}
          className="border border-stone-300 rounded-full px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-stone-400"
        >
          <option value="all">{t('allStatuses')}</option>
          <option value="available">{t('statAvailable')}</option>
          <option value="reserved">{t('statReserved')}</option>
          <option value="sold">{t('statSold')}</option>
        </select>
        <select
          value={sort}
          onChange={(e) => setSort(e.target.value as typeof sort)}
          className="border border-stone-300 rounded-full px-4 py-2.5 text-sm bg-white focus:outline-none focus:ring-2 focus:ring-stone-400"
        >
          <option value="created">{t('sortFeatured')}</option>
          <option value="price-asc">{t('sortPriceAsc')}</option>
          <option value="price-desc">{t('sortPriceDesc')}</option>
          <option value="carat-desc">{t('sortCaratDesc')}</option>
        </select>
      </div>

      {loading ? (
        <div className="py-24 flex justify-center">
          <Loader2 className="animate-spin text-stone-400" size={28} />
        </div>
      ) : (
        <div className="bg-white border border-stone-200 rounded-2xl overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="bg-[#f3efe9] text-left">
                  <th className="px-4 py-3 text-[11px] uppercase tracking-[0.14em] text-stone-500 font-medium">Pierre</th>
                  <th className="px-4 py-3 text-[11px] uppercase tracking-[0.14em] text-stone-500 font-medium">Réf.</th>
                  <th className="px-4 py-3 text-[11px] uppercase tracking-[0.14em] text-stone-500 font-medium">Carat</th>
                  <th className="px-4 py-3 text-[11px] uppercase tracking-[0.14em] text-stone-500 font-medium">Couleur</th>
                  <th className="px-4 py-3 text-[11px] uppercase tracking-[0.14em] text-stone-500 font-medium">Prix</th>
                  <th className="px-4 py-3 text-[11px] uppercase tracking-[0.14em] text-stone-500 font-medium">Statut</th>
                  <th className="px-4 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-stone-100">
                {filtered.map((d) => (
                  <tr key={d.id} className="hover:bg-stone-50/60">
                    <td className="px-4 py-3">
                      <div className="flex items-center gap-3">
                        <img src={d.image_url ?? ''} alt="" className="w-10 h-10 rounded-lg object-cover bg-stone-100" />
                        <span className="text-stone-900 max-w-[280px] truncate">{d.name}</span>
                      </div>
                    </td>
                    <td className="px-4 py-3 text-stone-500 text-xs">{d.stock_id}</td>
                    <td className="px-4 py-3 text-stone-700">{d.carat.toFixed(2)}</td>
                    <td className="px-4 py-3 text-stone-700">{d.color}</td>
                    <td className="px-4 py-3 text-stone-900">{formatPrice(d.price_eur)}</td>
                    <td className="px-4 py-3">
                      <span className={`text-[11px] uppercase tracking-[0.1em] px-2.5 py-1 rounded-full ${
                        d.status === 'available' ? 'bg-emerald-50 text-emerald-700' : d.status === 'reserved' ? 'bg-amber-50 text-amber-700' : 'bg-stone-200 text-stone-600'
                      }`}>
                        {d.status === 'available' ? 'Disponible' : d.status === 'reserved' ? 'Réservé' : 'Vendu'}
                      </span>
                    </td>
                    <td className="px-4 py-3">
                      <div className="flex justify-end gap-1">
                        <button onClick={() => setEditing(d)} className="p-2 text-stone-500 hover:text-stone-900" aria-label="Modifier">
                          <Pencil size={15} />
                        </button>
                        <button onClick={() => setDeleting(d)} className="p-2 text-stone-400 hover:text-red-600" aria-label="Supprimer">
                          <Trash2 size={15} />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
            {filtered.length === 0 && (
              <p className="text-center text-sm text-stone-500 py-10">{t('noResultsAdmin')}</p>
            )}
          </div>
        </div>
      )}

      {(creating || editing) && (
        <DiamondForm
          initial={editing}
          onClose={() => {
            setCreating(false);
            setEditing(null);
          }}
          onSaved={() => {
            setCreating(false);
            setEditing(null);
            load();
          }}
        />
      )}

      {deleting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-stone-900/40 p-4" onClick={() => setDeleting(null)}>
          <div className="bg-white rounded-2xl p-7 max-w-sm w-full" onClick={(e) => e.stopPropagation()}>
            <h3 className="font-serif text-xl text-stone-900 mb-2">{t('deleteDiamondQ')}</h3>
            <p className="text-sm text-stone-600 mb-6">
              « {deleting.name} » {t('deleteText')}
            </p>
            <div className="flex justify-end gap-3">
              <button onClick={() => setDeleting(null)} className="text-sm text-stone-600 px-5 py-2.5 hover:text-stone-900">
                {t('cancel')}
              </button>
              <button
                onClick={confirmDelete}
                className="inline-flex items-center gap-2 bg-red-700 text-white text-sm rounded-full px-6 py-2.5 hover:bg-red-800 transition-colors"
              >
                <Trash2 size={14} /> {t('deleteBtn')}
              </button>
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

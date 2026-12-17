import { useEffect, useState } from 'react';
import { ArrowDown, ArrowUp, Loader2, Plus, RotateCcw, Save, Trash2 } from 'lucide-react';
import { apiGet, apiPost } from '@/lib/api';
import { DEFAULT_CONTENT, parseContent } from '@/refonte/content';
import { t as headerT } from '@/refonte/components/Header';

type Field = { key: string; label: string; kind: 'text' | 'area' | 'paragraphs' };
type Section = { key: string; title: string; help: string; itemLabel: string; fields: Field[] | null };

const SECTIONS: Section[] = [
  { key: 'home.announcements', title: 'Bandeau d’annonces', help: 'Messages qui défilent tout en haut de l’accueil, dans les 3 langues.', itemLabel: 'Annonce',
    fields: [{ key: 'fr', label: 'Français', kind: 'text' }, { key: 'en', label: 'English', kind: 'text' }, { key: 'it', label: 'Italiano', kind: 'text' }] },
  { key: 'home.journal', title: 'Le Journal (articles)', help: 'Les cartes d’articles de l’accueil. Séparez les paragraphes par une ligne vide.', itemLabel: 'Article',
    fields: [{ key: 'title', label: 'Titre', kind: 'text' }, { key: 'cat', label: 'Rubrique', kind: 'text' }, { key: 'date', label: 'Mention (ex. 9 min de lecture)', kind: 'text' }, { key: 'img', label: 'Adresse de l’image', kind: 'text' }, { key: 'body', label: 'Texte', kind: 'paragraphs' }] },
  { key: 'home.faq', title: 'Questions fréquentes', help: 'La FAQ de l’accueil.', itemLabel: 'Question',
    fields: [{ key: 'q', label: 'Question', kind: 'text' }, { key: 'a', label: 'Réponse', kind: 'area' }] },
  { key: 'home.cities', title: 'Présence mondiale (villes)', help: 'Les villes qui défilent dans la bande « Présence mondiale ».', itemLabel: 'Ville', fields: null },
];

const defaultsFor = (key: string): any[] => {
  if (key === 'home.announcements') return headerT.fr.ann.map((_: string, i: number) => ({ fr: headerT.fr.ann[i], en: headerT.en.ann[i], it: headerT.it.ann[i] }));
  if (key === 'home.journal') return DEFAULT_CONTENT.articles;
  if (key === 'home.faq') return DEFAULT_CONTENT.faqs;
  return DEFAULT_CONTENT.cities;
};
const input = 'w-full rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm';

function SectionEditor({ section, saved, onChanged }: { section: Section; saved: boolean; onChanged: () => void }) {
  const [items, setItems] = useState<any[]>([]);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  useEffect(() => { setItems(JSON.parse(JSON.stringify(defaultsFor(section.key)))); }, [section.key]);

  // Valeurs enregistrées en base (si elles existent) à la place des textes d'origine
  useEffect(() => {
    apiGet<Record<string, unknown>>('/api/index.php?action=site_content').then(raw => {
      const c = parseContent(raw);
      if (!raw || Array.isArray(raw) || !(section.key in (raw as object))) return;
      const v = section.key === 'home.announcements' ? c.announcements : section.key === 'home.journal' ? c.articles : section.key === 'home.faq' ? c.faqs : c.cities;
      if (v) setItems(JSON.parse(JSON.stringify(v)));
    }).catch(() => {});
  }, [section.key, saved]);

  const setField = (i: number, k: string, v: any) => setItems(a => a.map((x, j) => (j === i ? { ...x, [k]: v } : x)));
  const move = (i: number, d: -1 | 1) => setItems(a => { const b = [...a]; const j = i + d; if (j < 0 || j >= b.length) return a; [b[i], b[j]] = [b[j], b[i]]; return b; });
  const blank = () => section.fields ? Object.fromEntries(section.fields.map(f => [f.key, f.kind === 'paragraphs' ? [] : ''])) : '';
  const save = async () => {
    setBusy(true); setNotice('');
    try {
      await apiPost('/api/index.php?action=site_content_save', { key: section.key, content: items });
      setNotice('Enregistré : la modification est visible sur l’accueil.'); onChanged();
    } catch { setNotice('Enregistrement impossible. Vérifiez la migration « migration_home.sql » et votre session.'); }
    setBusy(false);
  };
  const reset = async () => {
    if (!window.confirm('Rétablir le texte d’origine de cette section ?')) return;
    setBusy(true);
    try { await apiPost('/api/index.php?action=site_content_reset', { key: section.key }); setItems(JSON.parse(JSON.stringify(defaultsFor(section.key)))); setNotice('Texte d’origine rétabli.'); onChanged(); }
    catch { setNotice('Action impossible.'); }
    setBusy(false);
  };

  return (
    <div className="rounded-2xl border border-stone-200 bg-white p-5 space-y-4">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div><h3 className="font-serif text-xl text-stone-900">{section.title}</h3><p className="text-xs text-stone-500 mt-1">{section.help}</p></div>
        <div className="flex gap-2">
          <button onClick={reset} disabled={busy} className="inline-flex items-center gap-2 rounded-xl border border-stone-300 px-3 py-2 text-sm hover:bg-stone-50"><RotateCcw size={14} /> Texte d’origine</button>
          <button onClick={save} disabled={busy} className="inline-flex items-center gap-2 rounded-xl bg-emerald-900 text-white px-4 py-2 text-sm hover:bg-emerald-800 disabled:opacity-60">{busy ? <Loader2 size={14} className="animate-spin" /> : <Save size={14} />} Enregistrer</button>
        </div>
      </div>
      {notice && <p className="text-sm rounded-xl bg-emerald-50 text-emerald-800 p-3">{notice}</p>}
      <div className="space-y-3">
        {items.map((it, i) => (
          <div key={i} className="rounded-xl border border-stone-200 bg-stone-50 p-3 space-y-2">
            <div className="flex items-center justify-between"><p className="text-xs uppercase tracking-wider text-stone-500">{section.itemLabel} {i + 1}</p>
              <div className="flex gap-1">
                <button aria-label="Monter" onClick={() => move(i, -1)} className="p-1.5 rounded-lg hover:bg-white"><ArrowUp size={14} /></button>
                <button aria-label="Descendre" onClick={() => move(i, 1)} className="p-1.5 rounded-lg hover:bg-white"><ArrowDown size={14} /></button>
                <button aria-label="Supprimer" onClick={() => setItems(a => a.filter((_, j) => j !== i))} className="p-1.5 rounded-lg hover:bg-white text-red-600"><Trash2 size={14} /></button>
              </div></div>
            {section.fields ? section.fields.map(f => (
              <label key={f.key} className="block text-xs text-stone-600">{f.label}
                {f.kind === 'text' ? <input className={input + ' mt-1'} value={it[f.key] ?? ''} onChange={e => setField(i, f.key, e.target.value)} />
                  : f.kind === 'area' ? <textarea rows={4} className={input + ' mt-1'} value={it[f.key] ?? ''} onChange={e => setField(i, f.key, e.target.value)} />
                  : <textarea rows={7} className={input + ' mt-1'} value={(it[f.key] ?? []).join('\n\n')} onChange={e => setField(i, f.key, e.target.value.split(/\n\s*\n/))} />}
              </label>
            )) : <input className={input} value={it} onChange={e => setItems(a => a.map((x, j) => (j === i ? e.target.value : x)))} />}
          </div>
        ))}
        <button onClick={() => setItems(a => [...a, blank()])} className="inline-flex items-center gap-2 rounded-xl border border-dashed border-stone-400 px-3 py-2 text-sm hover:bg-stone-50"><Plus size={14} /> Ajouter {section.itemLabel.toLowerCase()}</button>
      </div>
    </div>
  );
}

export function AdminHome() {
  const [tick, setTick] = useState(0);
  return (
    <div className="space-y-5">
      <p className="text-sm text-stone-600">Ces sections de la page d’accueil sont lues en base de données (table <code>site_content</code>). Tant qu’une section n’est pas enregistrée, le texte d’origine s’affiche. Les pages libres restent dans l’« Éditeur de pages ».</p>
      {SECTIONS.map(s => <SectionEditor key={s.key} section={s} saved={tick % 2 === 0} onChanged={() => setTick(t => t + 1)} />)}
    </div>
  );
}

type Msg = { id: number; source: 'form' | 'advisor'; name: string; email: string; subject: string; message: string; status: 'new' | 'read' | 'done'; created_at: string };
type Sub = { id: number; email: string; created_at: string };

export function AdminMessages() {
  const [msgs, setMsgs] = useState<Msg[]>([]);
  const [subs, setSubs] = useState<Sub[]>([]);
  const [err, setErr] = useState('');
  const load = () => {
    apiGet<Msg[]>('/api/index.php?action=contact_list').then(setMsgs).catch(() => setErr('Impossible de charger les messages. Vérifiez la migration « migration_home.sql ».'));
    apiGet<Sub[]>('/api/index.php?action=newsletter_list').then(setSubs).catch(() => {});
  };
  useEffect(load, []);
  const setStatus = async (id: number, status: Msg['status']) => { await apiPost('/api/index.php?action=contact_status', { id, status }); load(); };
  return (
    <div className="space-y-6">
      {err && <p role="alert" className="text-sm text-red-700 bg-red-50 border border-red-200 rounded-xl p-3">{err}</p>}
      <section className="rounded-2xl border border-stone-200 bg-white divide-y divide-stone-100">
        <h3 className="px-5 py-3 font-semibold">Messages reçus ({msgs.length})</h3>
        {msgs.length === 0 && <p className="px-5 py-6 text-sm text-stone-500">Aucun message pour le moment.</p>}
        {msgs.map(m => (
          <div key={m.id} className="px-5 py-4 space-y-1">
            <div className="flex flex-wrap items-center gap-2 text-xs text-stone-500">
              <span className={`rounded-full px-2 py-0.5 ${m.status === 'new' ? 'bg-amber-100 text-amber-800' : m.status === 'done' ? 'bg-emerald-100 text-emerald-800' : 'bg-stone-100'}`}>{m.status === 'new' ? 'Nouveau' : m.status === 'done' ? 'Traité' : 'Lu'}</span>
              <span>{m.source === 'advisor' ? 'Chat conseiller' : 'Formulaire'}</span><span>{new Date(m.created_at.replace(' ', 'T')).toLocaleString('fr-FR')}</span>
            </div>
            <p className="text-sm"><strong>{m.name}</strong> {m.email ? <a className="text-emerald-800 underline" href={`mailto:${m.email}`}>{m.email}</a> : <em className="text-stone-400">e-mail non renseigné</em>}{m.subject && <> · {m.subject}</>}</p>
            <p className="text-sm text-stone-700 whitespace-pre-wrap">{m.message}</p>
            <div className="flex gap-2 pt-1">{(['read', 'done'] as const).map(s => <button key={s} onClick={() => setStatus(m.id, s)} className="text-xs rounded-lg border border-stone-300 px-2.5 py-1 hover:bg-stone-50">{s === 'read' ? 'Marquer lu' : 'Marquer traité'}</button>)}</div>
          </div>
        ))}
      </section>
      <section className="rounded-2xl border border-stone-200 bg-white">
        <h3 className="px-5 py-3 font-semibold">Inscrits à la newsletter ({subs.length})</h3>
        <div className="px-5 pb-4 text-sm text-stone-700 flex flex-wrap gap-x-5 gap-y-1">{subs.map(s => <span key={s.id}>{s.email}</span>)}{subs.length === 0 && <span className="text-stone-500">Aucun inscrit pour le moment.</span>}</div>
      </section>
    </div>
  );
}

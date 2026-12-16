import { useEffect, useState, type CSSProperties, type ReactNode } from 'react';
import { ArrowDown, ArrowUp, Eye, FilePlus2, Grid3X3, Image, LayoutTemplate, Link2, Monitor, Save, Smartphone, Trash2, Type, X } from 'lucide-react';
import { apiGet, apiPost } from '@/lib/api';

type BlockType = 'hero' | 'text' | 'image' | 'button' | 'spacer' | 'cards' | 'native';
type CardItem = { title: string; text: string; image?: string; url?: string };
type Block = { id: string; type: BlockType; title?: string; text?: string; image?: string; url?: string; align?: string; height?: number; background?: string; items?: CardItem[] };
type CmsPage = { id: number; title: string; slug: string; status: 'draft' | 'published'; blocks: Block[]; updated_at?: string };
const makeId = () => `${Date.now()}-${Math.random().toString(36).slice(2, 8)}`;
const starter = (): Block[] => [
  { id: makeId(), type: 'hero', title: 'L’élégance des diamants, autrement', text: 'Découvrez une sélection de pierres précieuses choisies avec exigence.', align: 'center', background: '#f3f0e8' },
  { id: makeId(), type: 'text', title: 'Une maison, une exigence', text: 'Chaque pierre raconte une histoire. Explorez notre univers et trouvez celle qui vous ressemble.', align: 'center' },
  { id: makeId(), type: 'button', title: 'Découvrir la collection', url: '/collection', align: 'center' },
];
const SITE_TEMPLATES = [
  { slug: 'accueil', title: 'Accueil', path: '/', intro: 'Page d’accueil du site' },
  { slug: 'collection', title: 'Collection', path: '/collection', intro: 'Page catalogue des diamants' },
  { slug: 'philosophie', title: 'Philosophie', path: '/philosophie', intro: 'Présentation de la maison' },
  { slug: 'guide', title: 'Guide', path: '/guide', intro: 'Guide et conseils' },
  { slug: 'journal', title: 'Journal', path: '/journal', intro: 'Articles et actualités' },
  { slug: 'creer-votre-bijou', title: 'Créer votre bijou', path: '/creer-votre-bijou', intro: 'Parcours de création de bijou' },
  { slug: 'faq', title: 'FAQ', path: '/faq', intro: 'Questions fréquentes' },
  { slug: 'contact', title: 'Contact', path: '/contact', intro: 'Coordonnées et formulaire de contact' },
  { slug: 'devenir-marchand', title: 'Devenir marchand', path: '/devenir-marchand', intro: 'Espace partenaires et marchands' },
];
const templateBlocks = (_title: string, _intro: string): Block[] => [
  { id: makeId(), type: 'native', title: 'Contenu actuel du site' },
];
const btn = 'inline-flex items-center gap-2 rounded-xl border border-stone-300 bg-white px-3 py-2 text-sm hover:bg-stone-50';

export function AdminCms() {
  const [pages, setPages] = useState<CmsPage[]>([]);
  const [page, setPage] = useState<CmsPage | null>(null);
  const [selected, setSelected] = useState<string | null>(null);
  const [busy, setBusy] = useState(false);
  const [notice, setNotice] = useState('');
  const [preview, setPreview] = useState(false);
  const [device, setDevice] = useState<'desktop' | 'mobile'>('desktop');
  const current = page?.blocks.find(b => b.id === selected) ?? null;

  const load = async () => {
    try {
      const data = await apiGet<CmsPage[]>('/api/index.php?action=cms_pages');
      setPages(data);
    } catch {
      if (import.meta.env.DEV) {
        const local = JSON.parse(localStorage.getItem('diamvero-cms-pages') || '[]') as CmsPage[];
        setPages(local);
      } else setNotice('Impossible de charger les pages. Vérifiez la migration CMS.');
    }
  };
  useEffect(() => { void load(); }, []);

  const update = (id: string, patch: Partial<Block>) => setPage(p => p ? ({ ...p, blocks: p.blocks.map(b => b.id === id ? { ...b, ...patch } : b) }) : p);
  const addBlock = (type: BlockType) => {
    if (!page) return;
    const block: Block = { id: makeId(), type, title: type === 'hero' ? 'Votre titre ici' : type === 'button' ? 'En savoir plus' : type === 'text' ? 'Votre texte ici…' : '', text: type === 'hero' ? 'Ajoutez un sous-titre pour présenter votre page.' : '', image: '', url: '/', align: 'center', background: '#f3f0e8', height: 220, items: type === 'cards' ? [{ title: 'Carte 1', text: 'Votre description', url: '/' }, { title: 'Carte 2', text: 'Votre description', url: '/' }, { title: 'Carte 3', text: 'Votre description', url: '/' }] : undefined };
    setPage({ ...page, blocks: [...page.blocks, block] }); setSelected(block.id); setPreview(false);
  };
  const move = (id: string, direction: -1 | 1) => {
    if (!page) return;
    const arr = [...page.blocks]; const i = arr.findIndex(b => b.id === id); const j = i + direction;
    if (j < 0 || j >= arr.length) return;
    [arr[i], arr[j]] = [arr[j], arr[i]]; setPage({ ...page, blocks: arr });
  };
  const save = async (publish = false) => {
    if (!page) return;
    setBusy(true); setNotice('');
    const payload = { ...page, status: publish ? 'published' : page.status };
    try {
      const saved = await apiPost<{id:number}>('/api/index.php?action=cms_save_page', payload);
      payload.id = saved.id || payload.id;
      setPage(payload); setNotice(publish ? 'Page publiée avec succès.' : 'Modifications enregistrées.'); await load();
    } catch (e) {
      if (import.meta.env.DEV) {
        const next = [...pages.filter(p => p.id !== page.id), payload]; localStorage.setItem('diamvero-cms-pages', JSON.stringify(next)); setPages(next); setPage(payload); setNotice('Enregistré en aperçu local (non publié sur le site en ligne).');
      } else setNotice(e instanceof Error ? e.message : 'Enregistrement impossible.');
    } finally { setBusy(false); }
  };
  const create = () => {
    const title = window.prompt('Nom de la nouvelle page :'); if (!title?.trim()) return;
    const p: CmsPage = { id: 0, title: title.trim(), slug: title.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, ''), status: 'draft', blocks: starter() };
    setPage(p); setSelected(p.blocks[0].id); setPreview(false);
  };
  const renderBlock = (b: Block, editing = false) => {
    const common: CSSProperties = { textAlign: (b.align as CSSProperties['textAlign']) || 'left' };
    if (b.type === 'native') return <div className="m-4 border border-dashed border-emerald-500 rounded-xl bg-emerald-50 p-8 text-center text-emerald-900"><p className="font-semibold">Contenu actuel du site</p><p className="text-sm mt-2">Cette section conserve la page existante et ses fonctionnalités. Ajoutez vos blocs avant ou après, ou supprimez-la pour reconstruire la page.</p></div>;
    if (b.type === 'hero') return <section style={{ ...common, background: b.background || '#f3f0e8', padding: '64px 24px', minHeight: b.height || 220 }}><h1 className="font-serif text-4xl md:text-6xl text-stone-900">{b.title}</h1><p className="mt-5 text-stone-600 max-w-2xl mx-auto">{b.text}</p></section>;
    if (b.type === 'text') return <section style={common} className="px-8 py-12 max-w-4xl mx-auto"><h2 className="font-serif text-3xl text-stone-900">{b.title}</h2><p className="mt-4 leading-8 text-stone-600 whitespace-pre-wrap">{b.text}</p></section>;
    if (b.type === 'image') return <section className="px-6 py-8"><div className="max-w-5xl mx-auto">{b.image ? <img src={b.image} alt={b.title || ''} className="w-full max-h-[520px] object-cover" /> : <div className="h-64 bg-stone-100 flex flex-col items-center justify-center text-stone-400"><Image size={30}/><span className="text-sm mt-2">Ajoutez l’URL d’une image dans les réglages</span></div>}</div></section>;
    if (b.type === 'button') return <div style={common} className="py-8"><a href={b.url || '#'} onClick={e => editing && e.preventDefault()} className="inline-block bg-stone-900 text-white px-7 py-3 rounded-full text-xs uppercase tracking-widest">{b.title || 'En savoir plus'}</a></div>;
    if (b.type === 'cards') return <section className="px-6 py-12 max-w-6xl mx-auto"><h2 className="font-serif text-3xl text-center mb-8">{b.title}</h2><div className="grid md:grid-cols-3 gap-5">{(b.items || []).map((item, i) => <div key={i} className="border border-stone-200 rounded-2xl overflow-hidden bg-white">{item.image && <img src={item.image} alt="" className="w-full h-40 object-cover"/>}<div className="p-5"><h3 className="font-serif text-xl">{item.title}</h3><p className="text-sm text-stone-600 mt-2">{item.text}</p>{item.url && <p className="text-xs text-stone-500 mt-4">{item.url}</p>}</div></div>)}</div></section>;
    return <div style={{ height: b.height || 48 }} />;
  };

  if (!page) return <div className="space-y-6"><div className="flex flex-wrap items-center justify-between gap-3"><div><h2 className="font-serif text-2xl">Éditeur du site</h2><p className="text-sm text-stone-500 mt-1">Personnalisez les pages existantes ou créez de nouvelles pages avec des blocs à glisser-déposer.</p></div><button className="bg-stone-900 text-white rounded-xl px-4 py-2.5 text-sm inline-flex items-center gap-2" onClick={create}><FilePlus2 size={16}/> Nouvelle page</button></div>
    <section><h3 className="font-semibold mb-3">Pages existantes à personnaliser</h3><div className="grid sm:grid-cols-2 xl:grid-cols-3 gap-3">{SITE_TEMPLATES.map(t => { const existing = pages.find(p => p.slug === t.slug); return <div key={t.slug} className="rounded-2xl border border-stone-200 bg-white p-4"><div className="flex items-start justify-between gap-2"><div><p className="font-medium">{t.title}</p><p className="text-xs text-stone-500 mt-1">{t.intro}</p><p className="text-xs text-stone-400 mt-2">{t.path}</p></div><span className={`text-[10px] rounded-full px-2 py-1 ${existing?.status === 'published' ? 'bg-emerald-50 text-emerald-800' : 'bg-stone-100 text-stone-500'}`}>{existing?.status === 'published' ? 'Personnalisée' : 'Version actuelle'}</span></div><button className={`${btn} mt-4 w-full justify-center`} onClick={() => { const p = existing || { id: 0, title: t.title, slug: t.slug, status: 'draft' as const, blocks: templateBlocks(t.title, t.intro) }; setPage(p); setSelected(p.blocks[0]?.id ?? null); setPreview(false); }}><Type size={15}/>{existing ? 'Modifier' : 'Personnaliser'}</button></div>; })}</div></section>
    <section><h3 className="font-semibold mb-3">Pages personnalisées</h3><div className="rounded-2xl border border-stone-200 bg-white divide-y divide-stone-100">{pages.filter(p => !SITE_TEMPLATES.some(t => t.slug === p.slug)).length ? pages.filter(p => !SITE_TEMPLATES.some(t => t.slug === p.slug)).map(p => <div key={p.id || p.slug} className="p-4 flex flex-wrap items-center gap-3"><div className="flex-1 min-w-0"><p className="font-medium">{p.title}</p><p className="text-xs text-stone-500">/{p.slug} · {p.status === 'published' ? 'Publiée' : 'Brouillon'}</p></div><button className={btn} onClick={() => { setPage(p); setSelected(p.blocks[0]?.id ?? null); }}><Type size={15}/> Modifier</button>{p.status === 'published' && <a className={btn} href={`/page/${p.slug}`} target="_blank" rel="noreferrer"><Eye size={15}/> Voir</a>}</div>) : <div className="p-6 text-center text-sm text-stone-500">Aucune page supplémentaire pour le moment.</div>}</div></section></div>;

  return <div className="space-y-4">
    <div className="flex flex-wrap items-center justify-between gap-3"><div className="flex items-center gap-3"><button className={btn} onClick={() => setPage(null)}><X size={15}/> Pages</button><div><input aria-label="Titre de la page" value={page.title} onChange={e => setPage({ ...page, title: e.target.value, slug: page.id ? page.slug : e.target.value.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, '-').replace(/(^-|-$)/g, '') })} className="font-serif text-xl bg-transparent border-b border-transparent focus:border-stone-400 outline-none w-full max-w-[260px]"/><p className="text-xs text-stone-500">/{page.slug}</p></div></div><div className="flex flex-wrap gap-2"><button className={btn} onClick={() => setPreview(!preview)}><Eye size={15}/>{preview ? 'Éditer' : 'Prévisualiser'}</button><button className={btn} disabled={busy} onClick={() => void save(false)}><Save size={15}/>{busy ? 'Enregistrement…' : 'Enregistrer'}</button><button className="bg-emerald-900 text-white rounded-xl px-3 py-2 text-sm" disabled={busy} onClick={() => void save(true)}>Publier</button></div></div>
    {notice && <p className="text-sm rounded-xl bg-emerald-50 text-emerald-800 p-3">{notice}</p>}
    {!preview ? <div className="grid xl:grid-cols-[210px_minmax(0,1fr)_260px] gap-4 items-start">
      <aside className="rounded-2xl border border-stone-200 bg-white p-3 space-y-2"><p className="text-xs uppercase tracking-wider text-stone-500 font-semibold px-2 py-1">Ajouter un bloc</p>{([['hero','Bannière',LayoutTemplate],['text','Texte',Type],['image','Image',Image],['button','Bouton',Link2],['spacer','Espace',Smartphone]] as const).map(([type,label,Icon]) => <button key={type} draggable onDragStart={e => e.dataTransfer.setData('application/diamvero-block', type)} onClick={() => addBlock(type)} className="w-full flex items-center gap-2 p-2.5 rounded-xl hover:bg-stone-100 text-sm"><Icon size={16}/>{label}<span className="ml-auto text-stone-400">+</span></button>)}<p className="text-[11px] text-stone-400 px-2 pt-3">Glissez les blocs dans la page ou utilisez les flèches pour les réordonner.</p></aside>
      <main className="rounded-2xl border border-stone-200 bg-white overflow-hidden min-w-0"><div className="bg-stone-100 border-b border-stone-200 px-3 py-2 flex justify-between text-xs text-stone-500"><span>APERÇU DE LA PAGE · Glisser-déposer</span><span>{page.blocks.length} blocs</span></div><div className="min-h-[500px]" onDragOver={e => e.preventDefault()} onDrop={e => { e.preventDefault(); if (!page) return; const newType = e.dataTransfer.getData('application/diamvero-block') as BlockType; if (['hero','text','image','button','spacer','cards'].includes(newType)) { addBlock(newType); return; } const id = e.dataTransfer.getData('text/plain'); const target = (e.target as HTMLElement).closest('[data-block-id]')?.getAttribute('data-block-id'); if (!id || !target) return; const arr = [...page.blocks]; const from = arr.findIndex(b => b.id === id), to = arr.findIndex(b => b.id === target); if (from < 0 || to < 0 || from === to) return; const [item] = arr.splice(from,1); arr.splice(to,0,item); setPage({ ...page, blocks: arr }); }}>
        {page.blocks.map((b,i) => <div key={b.id} data-block-id={b.id} draggable onDragStart={e => e.dataTransfer.setData('text/plain', b.id)} onClick={() => setSelected(b.id)} className={`relative group cursor-grab border-2 ${selected === b.id ? 'border-emerald-700' : 'border-transparent hover:border-stone-300'}`}><div className="absolute z-10 top-2 left-2 flex gap-1 opacity-0 group-hover:opacity-100 focus-within:opacity-100"><span className="bg-stone-900 text-white text-[10px] px-2 py-1 rounded">{b.type}</span><button title="Monter" className="bg-white border rounded p-1" onClick={e => {e.stopPropagation();move(b.id,-1)}}><ArrowUp size={12}/></button><button title="Descendre" className="bg-white border rounded p-1" onClick={e => {e.stopPropagation();move(b.id,1)}}><ArrowDown size={12}/></button></div>{renderBlock(b,true)}</div>)}
        {!page.blocks.length && <div className="p-16 text-center text-stone-400">Ajoutez un bloc depuis la colonne de gauche.</div>}
      </div></main>
      <aside className="rounded-2xl border border-stone-200 bg-white p-4 space-y-3"><p className="text-xs uppercase tracking-wider text-stone-500 font-semibold">Réglages du bloc</p>{current ? <><p className="text-sm font-medium capitalize">{current.type}</p>{current.type !== 'spacer' && <label className="block text-xs text-stone-600">Titre / libellé<input className="mt-1 w-full border rounded-lg p-2 text-sm" value={current.title || ''} onChange={e => update(current.id,{title:e.target.value})}/></label>}{(current.type === 'hero' || current.type === 'text') && <label className="block text-xs text-stone-600">Texte<textarea rows={5} className="mt-1 w-full border rounded-lg p-2 text-sm" value={current.text || ''} onChange={e => update(current.id,{text:e.target.value})}/></label>}{current.type === 'image' && <label className="block text-xs text-stone-600">URL de l’image<input className="mt-1 w-full border rounded-lg p-2 text-sm" placeholder="https://…" value={current.image || ''} onChange={e => update(current.id,{image:e.target.value})}/></label>}{current.type === 'button' && <label className="block text-xs text-stone-600">Lien<input className="mt-1 w-full border rounded-lg p-2 text-sm" value={current.url || ''} onChange={e => update(current.id,{url:e.target.value})}/></label>}{current.type === 'cards' && <div className="space-y-3">{(current.items || []).map((item, index) => <div key={index} className="rounded-xl bg-stone-50 p-3 space-y-2"><p className="text-xs font-semibold">Carte {index + 1}</p><input aria-label={`Titre carte ${index+1}`} className="w-full border rounded-lg p-2 text-sm" placeholder="Titre" value={item.title} onChange={e => update(current.id,{items: current.items?.map((x,i) => i === index ? {...x,title:e.target.value} : x)})}/><textarea aria-label={`Texte carte ${index+1}`} rows={2} className="w-full border rounded-lg p-2 text-sm" placeholder="Description" value={item.text} onChange={e => update(current.id,{items: current.items?.map((x,i) => i === index ? {...x,text:e.target.value} : x)})}/><input aria-label={`Image carte ${index+1}`} className="w-full border rounded-lg p-2 text-sm" placeholder="URL image (facultatif)" value={item.image || ''} onChange={e => update(current.id,{items: current.items?.map((x,i) => i === index ? {...x,image:e.target.value} : x)})}/><input aria-label={`Lien carte ${index+1}`} className="w-full border rounded-lg p-2 text-sm" placeholder="Lien" value={item.url || ''} onChange={e => update(current.id,{items: current.items?.map((x,i) => i === index ? {...x,url:e.target.value} : x)})}/></div>)}</div>}{current.type !== 'spacer' && <label className="block text-xs text-stone-600">Alignement<select className="mt-1 w-full border rounded-lg p-2 text-sm" value={current.align || 'left'} onChange={e => update(current.id,{align:e.target.value})}><option value="left">Gauche</option><option value="center">Centré</option><option value="right">Droite</option></select></label>}{(current.type === 'hero' || current.type === 'spacer') && <label className="block text-xs text-stone-600">Hauteur (px)<input type="number" className="mt-1 w-full border rounded-lg p-2 text-sm" value={current.height || 220} onChange={e => update(current.id,{height:Number(e.target.value)})}/></label>}{current.type === 'hero' && <label className="block text-xs text-stone-600">Couleur de fond<input type="color" className="mt-1 w-full h-10 border rounded-lg p-1" value={current.background || '#f3f0e8'} onChange={e => update(current.id,{background:e.target.value})}/></label>}<button className="w-full mt-2 text-red-700 border border-red-200 rounded-xl p-2 text-sm flex items-center justify-center gap-2" onClick={() => {setPage({...page,blocks:page.blocks.filter(b=>b.id!==current.id)});setSelected(null)}}><Trash2 size={14}/> Supprimer le bloc</button></> : <p className="text-sm text-stone-400">Sélectionnez un bloc pour modifier son contenu et son apparence.</p>}</aside>
    </div> : <div className="rounded-2xl border border-stone-200 bg-stone-100 p-4"><div className="flex justify-center gap-2 mb-4"><button className={btn} onClick={() => setDevice('desktop')}><Monitor size={15}/> Bureau</button><button className={btn} onClick={() => setDevice('mobile')}><Smartphone size={15}/> Mobile</button></div><div className={`mx-auto bg-white shadow-xl min-h-[520px] ${device === 'mobile' ? 'max-w-[390px]' : 'max-w-5xl'}`}>{page.blocks.map(b => <div key={b.id}>{renderBlock(b)}</div>)}</div></div>}
  </div>;
}

export function CmsRenderedContent({ page, nativeElement }: { page: CmsPage; nativeElement?: ReactNode }) {
  return <article>{page.blocks.map(b => <section key={b.id}>{b.type === 'native' ? nativeElement ?? null : b.type === 'hero' ? <div style={{background:b.background || '#f3f0e8',textAlign:(b.align as 'left'|'center'|'right')||'center',minHeight:b.height||220}} className="px-6 py-20"><h1 className="font-serif text-4xl md:text-6xl text-stone-900">{b.title}</h1><p className="mt-5 text-stone-600">{b.text}</p></div> : b.type === 'text' ? <div style={{textAlign:(b.align as 'left'|'center'|'right')||'left'}} className="max-w-4xl mx-auto px-8 py-14"><h2 className="font-serif text-3xl">{b.title}</h2><p className="mt-4 leading-8 whitespace-pre-wrap text-stone-600">{b.text}</p></div> : b.type === 'image' ? b.image ? <img src={b.image} alt={b.title||''} className="max-w-5xl w-full mx-auto py-8"/> : null : b.type === 'button' ? <div className="text-center py-8"><a href={b.url||'#'} className="inline-block bg-stone-900 text-white px-7 py-3 rounded-full">{b.title}</a></div> : b.type === 'cards' ? <section className="px-6 py-12 max-w-6xl mx-auto"><h2 className="font-serif text-3xl text-center mb-8">{b.title}</h2><div className="grid md:grid-cols-3 gap-5">{(b.items||[]).map((item,i) => <a key={i} href={item.url||'#'} className="border border-stone-200 rounded-2xl overflow-hidden bg-white hover:shadow-lg transition-shadow">{item.image && <img src={item.image} alt="" className="w-full h-48 object-cover"/>}<div className="p-5"><h3 className="font-serif text-xl">{item.title}</h3><p className="text-sm text-stone-600 mt-2">{item.text}</p></div></a>)}</div></section> : <div style={{height:b.height||48}}/>}</section>)}</article>;
}

export function CmsPageOrFallback({ slug, children }: { slug: string; children: ReactNode }) {
  const [page, setPage] = useState<CmsPage | null>(null);
  const [checked, setChecked] = useState(false);
  useEffect(() => { let active = true; setChecked(false); setPage(null); apiGet<CmsPage[]>(`/api/index.php?action=cms_pages&slug=${encodeURIComponent(slug)}`).then(rows => { if (active) setPage(rows[0] ?? null); }).catch(() => { if (active) setPage(null); }).finally(() => { if (active) setChecked(true); }); return () => { active = false; }; }, [slug]);
  if (!checked) return <div className="min-h-[40vh]" aria-label="Chargement de la page"/>;
  return page ? <CmsRenderedContent page={page} nativeElement={children}/> : <>{children}</>;
}

export function CmsPublicPage({ slug }: { slug: string }) {
  const [page, setPage] = useState<CmsPage | null>(null);
  useEffect(() => { apiGet<CmsPage[]>(`/api/index.php?action=cms_pages&slug=${encodeURIComponent(slug)}`).then(rows => setPage(rows[0] ?? null)).catch(() => setPage(null)); }, [slug]);
  if (!page) return <div className="py-32 text-center text-stone-500">Page introuvable ou non publiée.</div>;
  return <CmsRenderedContent page={page}/>;
}

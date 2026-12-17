export type Diamond = {
  id: string; ref: string; shape: string; carat: number;
  color: string; clarity: string; cut: string; price: number;
  universe: 'incolore' | 'fancy'; tint: string; tint2: string;
  badge?: string; tech: string; measure: string;
  polish?: string; symmetry?: string; raw?: unknown; // renseignés quand la pierre vient de la base de données
};

export const diamonds: Diamond[] = [
  { id:'1', ref:'DV-2481', shape:'Ronde', carat:1.02, color:'D', clarity:'VVS1', cut:'Excellent', price:1890, universe:'incolore', tint:'#cfe4e2', tint2:'#7fa5a8', badge:'Populaire', tech:'CVD', measure:'6,45 × 6,48 × 4,02 mm' },
  { id:'2', ref:'DV-3107', shape:'Ovale', carat:1.50, color:'E', clarity:'VS1', cut:'Excellent', price:2640, universe:'incolore', tint:'#d5e8d8', tint2:'#8ab894', badge:'Nouveau', tech:'HPHT', measure:'8,92 × 6,05 × 3,98 mm' },
  { id:'3', ref:'DV-1874', shape:'Coussin', carat:2.01, color:'F', clarity:'VVS2', cut:'Très bien', price:3980, universe:'incolore', tint:'#eadfc0', tint2:'#b39d68', tech:'CVD', measure:'7,80 × 7,65 × 5,10 mm' },
  { id:'4', ref:'DV-2210', shape:'Poire', carat:1.30, color:'E', clarity:'IF', cut:'Excellent', price:2490, universe:'incolore', tint:'#d3e2ee', tint2:'#84a6c2', tech:'HPHT', measure:'9,10 × 5,85 × 3,90 mm' },
  { id:'5', ref:'DV-0963', shape:'Émeraude', carat:1.75, color:'D', clarity:'VS2', cut:'Très bien', price:3210, universe:'incolore', tint:'#d2e6d2', tint2:'#80ac84', tech:'CVD', measure:'8,40 × 6,20 × 4,45 mm' },
  { id:'6', ref:'DV-2745', shape:'Radiant', carat:2.25, color:'G', clarity:'VS1', cut:'Excellent', price:4150, universe:'incolore', tint:'#dfe4c8', tint2:'#9aa873', badge:'À partir de 2 ct', tech:'HPHT', measure:'9,60 × 7,10 × 4,90 mm' },
  { id:'7', ref:'DV-5120', shape:'Ovale', carat:1.12, color:'Fancy Vivid Yellow', clarity:'VVS1', cut:'Excellent', price:2980, universe:'fancy', tint:'#fbe38a', tint2:'#e8b73c', badge:'Signature', tech:'HPHT', measure:'7,95 × 5,60 × 3,75 mm' },
  { id:'8', ref:'DV-5088', shape:'Coussin', carat:1.48, color:'Fancy Intense Pink', clarity:'VS1', cut:'Très bien', price:4750, universe:'fancy', tint:'#f9c3d2', tint2:'#e07d9a', badge:'Rare', tech:'CVD', measure:'7,20 × 6,85 × 4,60 mm' },
  { id:'9', ref:'DV-5201', shape:'Émeraude', carat:1.05, color:'Fancy Deep Brown', clarity:'VVS2', cut:'Excellent', price:1640, universe:'fancy', tint:'#c99a68', tint2:'#8a5f30', tech:'HPHT', measure:'7,10 × 5,40 × 3,70 mm' },
  { id:'10', ref:'DV-5333', shape:'Princesse', carat:1.60, color:'Fancy Black', clarity:'VS2', cut:'Très bien', price:2130, universe:'fancy', tint:'#4a4a52', tint2:'#17171c', badge:'Audacieux', tech:'CVD', measure:'6,85 × 6,80 × 4,60 mm' },
  { id:'11', ref:'DV-5402', shape:'Poire', carat:0.92, color:'Fancy Green', clarity:'IF', cut:'Excellent', price:3890, universe:'fancy', tint:'#b5e3c2', tint2:'#5fb47e', badge:'Pièce rare', tech:'HPHT', measure:'8,30 × 5,50 × 3,60 mm' },
  { id:'12', ref:'DV-5519', shape:'Marquise', carat:1.34, color:'Fancy Vivid Blue', clarity:'VVS1', cut:'Excellent', price:5620, universe:'fancy', tint:'#bcd7f5', tint2:'#5f8fd0', tech:'CVD', measure:'10,20 × 5,10 × 3,40 mm' },
];

export const shapes = [
  { name:'Ronde', desc:'58 facettes, le maximum d\'éclat. Le classique absolu de la joaillerie.', best:'Solitaire intemporel' },
  { name:'Ovale', desc:'Allonge le doigt et capte la lumière avec une douceur incomparable.', best:'Bague de fiançailles' },
  { name:'Coussin', desc:'Des contours adoucis, un feu ancien, un charme très "vintage".', best:'Créations romantiques' },
  { name:'Poire', desc:'Une goutte de lumière, asymétrique et délicieusement sculpturale.', best:'Pendentifs & boucles' },
  { name:'Émeraude', desc:'La taille en gradins révèle une profondeur limpide et graphique.', best:'Élégance architecturale' },
  { name:'Princesse', desc:'La géométrie nette d\'un carré ultra-brillant, contemporain.', best:'Design moderne' },
  { name:'Radiant', desc:'L\'éclat de la ronde, la ligne de l\'émeraude : le meilleur des deux mondes.', best:'Grandes pierres' },
  { name:'Marquise', desc:'Née pour la cour de Louis XV, elle maximise l\'illusion de taille.', best:'Pièces majestueuses' },
];

export const fancyColors = [
  { name:'Jaunes', label:'Fancy Vivid Yellow', tint:'#f7d54d', tint2:'#e0a100', desc:'Un soleil captive dans la pierre. Les jaunes vifs HPHT sont la signature lumineuse de la Maison.', detail:'Intensités Fancy Light → Fancy Vivid · Formes ovale, coussin, poire' },
  { name:'Roses', label:'Fancy Intense Pink', tint:'#f6a8bd', tint2:'#dd6d8d', desc:'La teinte la plus convoitée. Chaque rose DIAM\'VERO est sélectionnée pour sa saturation rare, sans fluorescence excessive.', detail:'Rose, rose profond, rose rougeâtre · Souvent en coussin' },
  { name:'Chocolat & Champagne', label:'Fancy Brown / Champagne', tint:'#c08a4e', tint2:'#7d4f21', desc:'Des nuances chaudes et racées, entre cacao profond et champagne doré. Parfaites en or jaune 18K.', detail:'Chocolat, cognac, champagne · Montures or jaune conseillées' },
  { name:'Noirs', label:'Fancy Black', tint:'#3a3a42', tint2:'#101014', desc:'Noir profond, mystère graphique. Une audace contemporaine qui sublime aussi bien le platine que l\'or rose.', detail:'Noir naturel de couleur · Faible transparence, fort caractère' },
  { name:'Verts rares', label:'Fancy Green', tint:'#8fd0a4', tint2:'#3d8a58', desc:'Parmi les plus rares au monde. Un vert vif, presque électrique, taillé en poire ou en ovale pour maximiser sa lumière.', detail:'Vert vif · Disponibilité limitée, pièces certifiées une à une' },
  { name:'Bleus', label:'Fancy Vivid Blue', tint:'#9cc0ee', tint2:'#3f6fb8', desc:'La couleur des grands diamants naturels, cultivée en laboratoire avec une saturation exceptionnelle.', detail:'Bleu vif / bleu profond · Marquise et ovale prisés' },
];

export const cities = ['Paris','Madrid','Milan','Tokyo','New York','Monaco','Toronto · Canada','Dubaï','Anvers','Genève'];

export const articles = [
  { title:'Diamants Fancy Color : comprendre les intensités, de Fancy Light à Fancy Vivid', cat:'Guide · Couleur', img:'/images/orig/bijoux.webp', date:'12 min de lecture', body:['Sur un certificat IGI, la couleur d\'un diamant fancy se lit en deux temps : l\'intensité (Light, Fancy, Intense, Vivid, Deep) et la teinte dominante, parfois accompagnée d\'une teinte secondaire. C\'est cette combinaison qui fait toute la valeur d\'une pierre.','Chez DIAM\'VERO, nous privilégions les intensités Intense et Vivid : ce sont elles qui restent éclatantes à la lumière du jour comme en intérieur. Une pierre Fancy Light, plus pâle, conviendra en revanche aux montures pavées où la couleur doit rester délicate.','Notre conseil : demandez toujours une vue à 360° et comparez deux pierres sous la même lumière. La couleur fancy se juge à l\'œil, jamais sur un écran mal calibré.'] },
  { title:'Diamant de laboratoire ou diamant naturel : que peut vraiment la science ?', cat:'Science', img:'/images/ring-macro.jpg', date:'9 min de lecture', body:['Chimiquement, physiquement, optiquement : un diamant de laboratoire est un diamant. Même réseau de carbone, même dureté (10 sur l\'échelle de Mohs), même feu. Seule une analyse gemmologique avancée permet de distinguer l\'origine d\'une pierre.','Deux procédés produisent ces cristaux : le CVD, où le carbone se dépose couche après couche dans un plasma, et le HPHT, qui recrée les pressions et températures du manteau terrestre. DIAM\'VERO sélectionne des pierres issues des deux technologies, toujours certifiées IGI.','Le résultat : des diamants d\'exception, traçables, à une fraction du prix d\'une pierre extraite — et la liberté de choisir la pièce que vous aimez vraiment.'] },
  { title:'Bien choisir sa bague de fiançailles : les 5 questions à se poser avant de commander', cat:'Conseil atelier', img:'/images/woman-jewelry.jpg', date:'7 min de lecture', body:['1. Quelle forme ressemble à sa personnalité ? Ronde intemporelle, ovale allongée, émeraude graphique… la forme est la première émotion. 2. Quel budget carat viser ? Souvent, un H VS1 paraît aussi blanc qu\'un D IF une fois monté — mieux vaut investir dans le carat.','3. Quelle monture pour son quotidien ? Un chaton protège la pierre, un halo la fait paraître plus grande. 4. Quel métal ? Or jaune 18K, or rose, platine 950 : chacun change la perception de la couleur. 5. Quel délai ? Une création sur mesure demande 3 à 5 semaines de fabrication italienne.','Nos gemmologues vous accompagnent à chaque réponse, sous 24 h ouvrées — en visio ou en showroom, sur rendez-vous.'] },
];

export const faqs = [
  { q:'Un diamant de laboratoire est-il un vrai diamant ?', a:'Oui. Il est composé de carbone pur cristallisé, exactement comme un diamant naturel : mêmes propriétés physiques, chimiques et optiques, même dureté. Seuls des instruments gemmologiques spécialisés peuvent identifier son origine. Chaque pierre DIAM\'VERO est certifiée IGI, avec un numéro de série gravé au laser sur la pierre.' },
  { q:'Quelle différence entre CVD et HPHT ?', a:'Le CVD (dépôt chimique en phase vapeur) fait croître le cristal couche après couche dans un plasma de gaz carboné. Le HPHT (haute pression, haute température) recrée les conditions du manteau terrestre, à plus de 150 km de profondeur. Les deux procédés donnent des diamants certifiables IGI ; nous sélectionnons chaque pierre selon son résultat, pas selon sa méthode.' },
  { q:'Comment choisir entre D et H, IF et VS1 ?', a:'Une fois monté, un H VS1 est visuellement indiscernable d\'un D IF pour la plupart des regards. Notre guide des 4C interactif vous aide à arbitrer : souvent, investir dans le carat plutôt que dans une pureté invisible est le plus beau compromis.' },
  { q:'La livraison est-elle vraiment assurée ?', a:'Oui. Chaque commande est expédiée dans un conditionnement adapté au transport de valeurs, entièrement assurée, par DHL/EPS partout dans le monde, avec un délai de livraison de 7 à 14 jours.' },
  { q:'Puis-je créer un bijou autour d\'un diamant du catalogue ?', a:'C\'est notre spécialité. Choisissez votre pierre (ou laissez nos gemmologues vous aider), partagez votre vision, puis recevez croquis et validations 3D avant fabrication artisanale en Italie, en or 18K ou platine 950.' },
];

export const fmt = (n: number) => n.toLocaleString('fr-FR') + ' €';

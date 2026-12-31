const VERSIONS = {
  it: {
    name: 'Gestionnaire IT',
    crumb: 'Gestionnaire IT & Support',
    title: 'Gestionnaire IT, Support Applicatif & Digitalisation',
    box: ['Gestionnaire IT', 'Support <em>×</em> Digitalisation'],
    price: 'CDI / Disponible dès le 22 janvier',
    cv: 'assets/cv/CV_Gilles_Ruszczycki_Gestionnaire_IT_ATS.pdf',
    features: [
      ['🛠️', 'Support N1/N2 & ERP', 'Support applicatif, diagnostic d\u2019incidents et évolutions ERP (Laravel, Vue/Nuxt) chez Rotyre au Luxembourg.'],
      ['</>', 'Projets IT & automatisation', 'Réalisation de projets numériques de A à Z (Web RG Est), workflows n8n, React/Next.js, Node.js, SQL, Docker.'],
      ['🛡️', 'Sécurité, RGPD & coordination', 'Gestion des accès, sauvegardes, documentation, pilotage de prestataires externes et 13 ans de management d\u2019équipe.']
    ],
    description: [
      "Titre professionnel Développeur Web et Web Mobile (Bac+2, 2025), complété par une expérience opérationnelle en support applicatif et évolutions ERP chez Rotyre au Luxembourg, ainsi que des projets complets livrés via Web RG Est.",
      "J\u2019assure le lien entre les utilisateurs, la direction et les prestataires techniques : résolution d\u2019incidents, digitalisation de processus internes, automatisation et rédaction de procédures claires.",
      "Mon atout : 22 ans en entreprise (dont 13 ans de management chez Stellantis), donc des solutions fiables et pensées pour le terrain."
    ]
  },
  logistique: {
    name: 'Logistique',
    crumb: 'Logistique & Administratif',
    title: 'Coordinateur Logistique & Administratif : Flux, ERP, Lean & Management',
    box: ['Logistique', 'Flux <em>×</em> Lean'],
    price: 'CDI / Disponible dès le 22 janvier',
    cv: 'assets/cv/CV_Gilles_Ruszczycki_Logistique_ATS.pdf',
    features: [
      ['📦', 'Commandes, tracking & fournisseurs', 'Suivi administratif des commandes B2B, tracking transporteurs, fournisseurs et anomalies flux ERP/CSV/FTP chez Rotyre (Luxembourg).'],
      ['👥', 'Management d\u2019équipe', '13 ans de Team Leader Logistique chez Stellantis (équipes jusqu\u2019à 25 personnes) : plannings, polyvalence et habilitations.'],
      ['📈', 'Lean, ISO 9001 & HACCP', 'Kaizen, 5S, Kanban, standards qualité ISO 9001 et CAP/BEP Pâtissier (hygiène alimentaire, normes HACCP et chaîne du froid).']
    ],
    description: [
      "22 ans d\u2019expérience chez Stellantis (dont 13 ans comme Team Leader Logistique sur site ISO 9001 / IATF 16949), complétés chez Rotyre au Luxembourg par la gestion administrative des commandes B2B, du tracking transporteurs et du suivi fournisseurs.",
      "Organisation du travail, approvisionnement des lignes, suivi des anomalies et coordination inter-services (SAV, Comptabilité, IT), avec une solide maîtrise des ERP et d\u2019Excel.",
      "Titulaire également d\u2019un CAP/BEP Pâtissier, Chocolatier, Confiseur, Glacier, je connais concrètement les exigences d\u2019hygiène alimentaire, les normes HACCP et la chaîne du froid."
    ]
  }
};

const ALL = ['it', 'logistique'];
const LOG = ['logistique'];
const WEB = ['it'];

const PROJECTS = [
  { v: ALL, id: 'lean-app', cat: 'outil', title: 'Web RG Est / Logistique', img: 'assets/img/lean-app-cover.jpg', text: "Mon application de rituel terrain : tableau kanban, rituel SQCDP de 5 minutes, plan d'actions et KPI automatiques. Pensée pour le mobile.", tags: ['Lean', 'SQCDP', 'Next.js'], url: 'https://webrgest-logistique.vercel.app', label: "Tester l'application" },
  { v: LOG, id: 'kanban', cat: 'lean', title: 'Tournée kanban optimisée', img: 'assets/img/lean-kanban.svg', text: "Participation au chantier : fusion de deux chariots kanban en un, tournée maintenue sous une heure, charge de l'opérateur équilibrée au Yamazumi, pièces passées du picking au stock sol, chasse aux muda pour réduire le temps de livraison.", tags: ['Kanban', 'Yamazumi', 'Muda'] },
  { v: LOG, id: 'tri', cat: 'lean', title: 'Zone de tri au retour des kanbans', img: 'assets/img/lean-tri.svg', text: "Réaménagement de la zone : tri des emballages vides (vides spécifiques comme les contenants de soupapes, bacs GEFCO) et des déchets (PP, PF), sens de circulation revus pour que trains kanban et caristes ne se croisent plus.", tags: ['Réaménagement', 'Sécurité', 'Flux'] },
  { v: LOG, id: 'stock-dw', cat: 'lean', title: 'Rapatriement du stock moteur DW', img: 'assets/img/lean-stock.svg', text: "Participation au grand chantier de transfert du stock moteur DW dans notre bâtiment, avec compactage de tout notre stock pour faire la place.", tags: ['Stock', 'Implantation', 'Chantier'] },
  { v: LOG, id: 'polyvalence', cat: 'lean', title: 'Polyvalence, habilitations et plannings', img: 'assets/img/lean-polyvalence.svg', text: "Suivi de qui est formé à quel poste dans un tableau Excel, pour bâtir les plannings et faire tourner les opérateurs afin de limiter les TMS. Gestion des imprévus et des absences. Habilitation au poste validée avec l'opérateur (standard, fiche sécurité, fiche qualité) et signée, revue régulièrement, avec des audits surprises sur le respect des bonnes pratiques.", tags: ['Polyvalence', 'Habilitations', 'Prévention TMS'] },
  { v: LOG, id: 'kaizen', cat: 'lean', title: 'Kaizen, 5S et standards', img: 'assets/img/lean-kaizen.svg', text: "Chantiers Kaizen, analyses 5 pourquoi, standards 5S et standards de poste rédigés, puis appliqués et suivis avec l'équipe, la sécurité en premier.", tags: ['Kaizen', '5S', 'Standards'] },
  { v: WEB, id: 'oliwood', cat: 'client', title: "Oli'Wood", img: 'assets/img/oliwood-accueil.jpg', text: "Site livré pour une entreprise de charpente du Jura : réalisations, devis en ligne, back-office.", tags: ['Next.js', 'Prisma', 'PostgreSQL'], url: 'https://oliwood-jura.fr', label: 'Voir le site' },
  { v: WEB, id: 'oliwood-noel', cat: 'client', title: "Oli'Wood, thème de Noël", img: 'assets/img/oliwood-noel-accueil.jpg', text: "Décorations saisonnières activables en un clic depuis l'administration.", tags: ['Back-office', 'Thèmes'], url: 'https://oliwood-jura.fr', label: 'Voir le site' },
  { v: WEB, id: 'webrgest', cat: 'client', title: 'Web RG Est', img: 'assets/img/webrgest-cover.png', text: "Mon activité de création web et solutions digitales : site vitrine, SEO, blog.", tags: ['Next.js', 'Tailwind', 'SEO'], url: 'https://webrgest.fr', label: 'Voir le site' },
  {
    v: WEB, id: 'burovia', cat: 'client', title: 'Burovia', img: 'assets/img/burovia-cover.png',
    text: "E-commerce d'accessoires de télétravail : catalogue, panier, paiement Stripe.",
    tags: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Stripe'],
    label: 'Voir le détail technique',
    details: {
      kicker: 'Web RG Est · Étude technique (site archivé)',
      context: "Boutique e-commerce complète conçue et déployée pour la vente d'accessoires de télétravail (confort, posture, organisation, périphériques) avec livraison France, Belgique et Luxembourg.",
      features: [
        'Catalogue produits avec catégories et filtres dynamiques',
        'Panier persistant et tunnel de commande complet',
        'Paiement sécurisé intégré via Stripe',
        'Authentification utilisateurs et espace commandes',
        'Newsletter et back-office de gestion des commandes',
        'Interface responsive optimisée mobile',
        'Déploiement production et administration sur VPS Hostinger'
      ],
      stack: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Stripe', 'VPS Hostinger']
    }
  },
  { v: WEB, id: 'auction', cat: 'pro', title: 'Auction Showcase (stage CK)', img: 'assets/img/auction-cover.png', text: "Enchères internes en temps réel avec authentification Azure.", tags: ['Node.js', 'WebSocket', 'MySQL'], url: 'https://www.youtube.com/watch?v=fjJrTaBJ95k', label: 'Démo vidéo' },
  { v: WEB, id: 'greenbin', cat: 'formation', title: 'GreenBin', img: 'assets/img/greenbin-dashboard.png', text: "Dashboard de gestion des déchets avec rôles et utilisateurs.", tags: ['React', 'Express', 'Docker'], url: 'portfolio-classique.html#projets', label: 'Détails' },
  { v: WEB, id: 'artisan', cat: 'formation', title: 'Trouve Ton Artisan', img: 'assets/img/artisan-home-desktop.png', text: "Recherche d'artisans responsive, fiches détaillées et contact.", tags: ['React', 'Sequelize', 'MySQL'], url: 'portfolio-classique.html#projets', label: 'Détails' },
  { v: WEB, id: 'russell', cat: 'formation', title: 'Port de plaisance Russell', img: 'assets/img/russell-cover-v71.jpg', text: "API REST de gestion portuaire avec JWT et CRUD complet.", tags: ['Node.js', 'MongoDB', 'JWT'], url: 'portfolio-classique.html#projets', label: 'Détails' }
];

const FILTERS = [['all', 'Tous'], ['lean', 'Chantiers Lean'], ['outil', 'Outil terrain'], ['client', 'En ligne'], ['pro', 'Stage'], ['formation', 'Formation']];

const projects = () => PROJECTS.filter((p) => p.v.includes(current));
const projLink = (p, cls) => {
  if (p.details) return `<button type="button" class="sh-btn ${cls} sh-btn-inline" data-details="${p.id}">${esc(p.label || 'Voir le détail')}</button>`;
  return p.url ? `<a class="sh-btn ${cls} sh-btn-inline" href="${p.url}"${external(p.url)}>${esc(p.label)}</a>` : '';
};

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const external = (url) => /^https?:/.test(url) ? ' target="_blank" rel="noopener noreferrer"' : '';

let current = 'it';
let selection = [];
try { selection = JSON.parse(localStorage.getItem('profilSelection') || '[]'); } catch { selection = []; }

function renderVariants() {
  $('variants').innerHTML = Object.entries(VERSIONS).map(([key, v]) =>
    `<button type="button" role="radio" class="sh-variant" data-v="${key}" aria-checked="${key === current}">
       <strong>${esc(v.name)}</strong><span>CV PDF inclus</span>
     </button>`).join('');
  $('variants').querySelectorAll('.sh-variant').forEach((b) => b.addEventListener('click', () => setVersion(b.dataset.v)));
}

function setVersion(key) {
  if (key === 'dev') key = 'it';
  if (!VERSIONS[key]) key = 'it';
  current = key;
  const v = VERSIONS[key];
  $('pTitle').textContent = v.title;
  $('crumbVersion').textContent = v.crumb;
  $('variantName').textContent = v.name;
  $('boxTitle').textContent = v.box[0];
  $('boxSub').innerHTML = v.box[1];
  $('pPrice').textContent = v.price;
  $('cvBtn').href = v.cv;
  $('cvBtn').textContent = `Télécharger le CV ${v.name.toLowerCase()}`;
  $('pFeatures').innerHTML = v.features.map(([ic, t, d]) =>
    `<li><span class="sh-fic">${esc(ic)}</span><div><strong>${esc(t)}</strong><p>${esc(d)}</p></div></li>`).join('');
  $('pDescription').innerHTML = v.description.map((p) => `<p>${esc(p)}</p>`).join('') +
    `<p><a class="sh-link" href="${v.cv}" target="_blank" rel="noopener noreferrer">Ouvrir le CV ${esc(v.name.toLowerCase())} en PDF</a></p>`;
  renderVariants();
  updateAddBtn();
  renderThumbs();
  showStage('box');
  renderCards();
  const infoCol = $('infoCol');
  if (infoCol) {
    infoCol.classList.remove('is-switching');
    void infoCol.offsetWidth;
    infoCol.classList.add('is-switching');
  }
  const url = new URL(location.href);
  url.searchParams.set('version', key);
  history.replaceState(null, '', url);
}

function renderThumbs() {
  const list = projects();
  const items = [{ id: 'box', title: 'Profil', img: 'assets/img/portrait.webp' }, ...list.slice(0, 6)];
  $('thumbs').innerHTML = items.map((p, i) =>
    `<li><button type="button" class="sh-thumb" data-id="${p.id}" aria-pressed="${i === 0}" aria-label="${esc(p.title)}">
       <img src="${p.img}" alt="" loading="lazy"></button></li>`).join('') +
    (list.length > 6 ? `<li><a class="sh-thumb sh-thumb-more" href="#onglets" data-tab-link="projets" aria-label="Voir tous les projets">+${list.length - 6}</a></li>` : '');
  bindTabLinks($('thumbs'));
  $('thumbs').querySelectorAll('button.sh-thumb').forEach((b) => {
    b.addEventListener('click', () => showStage(b.dataset.id));
    b.addEventListener('mouseenter', () => { if (matchMedia('(hover: hover)').matches) showStage(b.dataset.id); });
  });
}

function showStage(id) {
  $('thumbs').querySelectorAll('button.sh-thumb').forEach((b) => b.setAttribute('aria-pressed', String(b.dataset.id === id)));
  const p = PROJECTS.find((x) => x.id === id);
  $('boxView').hidden = !!p;
  $('shotView').hidden = !p;
  $('zoomHint').textContent = p ? 'Cliquez sur l\u2019image pour l\u2019agrandir' : 'Cliquez sur une vignette pour voir mes projets';
  if (!p) return;
  $('shotImg').src = p.img;
  $('shotImg').alt = `Capture du projet ${p.title}`;
  $('shotTitle').textContent = p.title;
  $('shotText').textContent = p.text;
  $('shotLinks').innerHTML = `${projLink(p, 'sh-btn-orange')}
    <a class="sh-btn sh-btn-line sh-btn-inline" href="#onglets" data-tab-link="projets">Tous les projets</a>`;
  bindTabLinks($('shotLinks'));
  bindDetailsButtons($('shotLinks'));
}

function renderCards(filter = 'all', query = '') {
  const q = query.trim().toLowerCase();
  const all = projects();
  const list = all.filter((p) => (filter === 'all' || p.cat === filter) &&
    (!q || [p.title, p.text, ...p.tags].join(' ').toLowerCase().includes(q)));
  $('projCount').textContent = `(${all.length})`;
  $('filters').innerHTML = FILTERS.filter(([k]) => k === 'all' || all.some((p) => p.cat === k)).map(([k, l]) =>
    `<button type="button" class="sh-chip" data-f="${k}" aria-pressed="${k === filter}">${l}</button>`).join('') +
    (q ? `<span class="sh-query">Résultats pour « ${esc(query)} » <button type="button" id="clearQuery">effacer</button></span>` : '');
  $('filters').querySelectorAll('.sh-chip').forEach((b) => b.addEventListener('click', () => renderCards(b.dataset.f, query)));
  const clear = $('clearQuery');
  if (clear) clear.addEventListener('click', () => { $('searchInput').value = ''; renderCards(filter); });
  $('cards').innerHTML = list.length ? list.map((p) =>
    `<article class="sh-card">
       <button type="button" class="sh-card-img" data-zoom="${p.img}" aria-label="Agrandir ${esc(p.title)}"><img src="${p.img}" alt="Capture du projet ${esc(p.title)}" loading="lazy"></button>
       <div class="sh-card-body">
         <h3>${esc(p.title)}</h3>
         <p class="sh-stars-sm" aria-hidden="true">★★★★★</p>
         <p>${esc(p.text)}</p>
         <p class="sh-tags">${p.tags.map((t) => `<span>${esc(t)}</span>`).join('')}</p>
         ${projLink(p, 'sh-btn-yellow')}
       </div>
     </article>`).join('') : '<p class="sh-empty">Aucun projet ne correspond. Essayez « Lean », « Kanban » ou « React ».</p>';
  $('cards').querySelectorAll('[data-zoom]').forEach((b) => b.addEventListener('click', () => openLightbox(b.dataset.zoom)));
  bindDetailsButtons($('cards'));
}

function bindDetailsButtons(root = document) {
  root.querySelectorAll('[data-details]').forEach((b) => b.addEventListener('click', () => openDetailsModal(b.dataset.details)));
}

function openDetailsModal(id) {
  const p = PROJECTS.find((x) => x.id === id && x.details);
  if (!p || !$('techModal')) return;
  const d = p.details;
  $('techModalKicker').textContent = d.kicker;
  $('techModalTitle').textContent = p.title;
  $('techModalBody').innerHTML = `
    <img class="sh-modal-cover" src="${p.img}" alt="Capture du projet ${esc(p.title)}">
    <div class="sh-modal-section">
      <h3>Contexte</h3>
      <p>${esc(d.context)}</p>
    </div>
    <div class="sh-modal-section">
      <h3>Architecture &amp; réalisations</h3>
      <ul>${d.features.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
    </div>
    <div class="sh-modal-section">
      <h3>Stack technique</h3>
      <p class="sh-tags">${d.stack.map((t) => `<span>${esc(t)}</span>`).join('')}</p>
    </div>`;
  $('techModal').classList.add('open');
  $('techModal').setAttribute('aria-hidden', 'false');
}

function closeDetailsModal() {
  if (!$('techModal')) return;
  $('techModal').classList.remove('open');
  $('techModal').setAttribute('aria-hidden', 'true');
}

function openTab(name) {
  document.querySelectorAll('[role="tab"]').forEach((t) => t.setAttribute('aria-selected', String(t.dataset.tab === name)));
  document.querySelectorAll('.sh-panel').forEach((p) => { p.hidden = p.dataset.panel !== name; });
}

function openFromHash() {
  const tab = location.hash.slice(1);
  if (!['projets', 'faq'].includes(tab)) return;
  openTab(tab);
  $('onglets').scrollIntoView({ behavior: 'smooth' });
}
function bindTabLinks(root = document) {
  root.querySelectorAll('[data-tab-link]').forEach((a) => a.addEventListener('click', () => openTab(a.dataset.tabLink)));
}

function openLightbox(src) {
  $('lightboxImg').src = src;
  $('lightbox').classList.add('open');
  $('lightbox').setAttribute('aria-hidden', 'false');
}

function closeLightbox() {
  $('lightbox').classList.remove('open');
  $('lightbox').setAttribute('aria-hidden', 'true');
}

function saveSelection() {
  localStorage.setItem('profilSelection', JSON.stringify(selection));
  $('cartCount').textContent = selection.length;
  $('drawerEmpty').hidden = selection.length > 0;
  $('drawerList').innerHTML = selection.map((k) => {
    const v = VERSIONS[k];
    return `<li><div><strong>CV ${esc(v.name.toLowerCase())}</strong><span>${esc(v.title)}</span></div>
      <a href="${v.cv}" target="_blank" rel="noopener noreferrer">PDF</a>
      <button type="button" data-remove="${k}" aria-label="Retirer">✕</button></li>`;
  }).join('');
  $('drawerList').querySelectorAll('[data-remove]').forEach((b) => b.addEventListener('click', () => {
    selection = selection.filter((k) => k !== b.dataset.remove);
    saveSelection();
    updateAddBtn();
  }));
  const names = selection.map((k) => VERSIONS[k].name.toLowerCase()).join(', ');
  $('drawerMail').href = `mailto:gilles.dev57@outlook.fr?subject=${encodeURIComponent('Entretien, profil ' + (names || 'gestionnaire IT'))}`;
}

function updateAddBtn() {
  const inSel = selection.includes(current);
  $('addBtn').textContent = inSel ? '♥ Dans ma sélection' : '♡ Ajouter à ma sélection';
  $('addBtn').classList.toggle('is-on', inSel);
}

function toggleDrawer(open) {
  $('drawer').classList.toggle('open', open);
  $('drawer').setAttribute('aria-hidden', String(!open));
}

document.addEventListener('DOMContentLoaded', () => {
  selection = [...new Set(selection.map((k) => (k === 'dev' ? 'it' : k)))].filter((k) => VERSIONS[k]);
  const params = new URLSearchParams(location.search);
  setVersion(params.get('version') || 'it');
  saveSelection();
  bindTabLinks();

  document.querySelectorAll('[role="tab"]').forEach((t) => t.addEventListener('click', () => openTab(t.dataset.tab)));
  $('shotZoom').addEventListener('click', () => openLightbox($('shotImg').src));
  $('lightbox').addEventListener('click', (e) => { if (e.target !== $('lightboxImg')) closeLightbox(); });
  $('addBtn').addEventListener('click', () => {
    selection = selection.includes(current) ? selection.filter((k) => k !== current) : [...selection, current];
    saveSelection();
    updateAddBtn();
    if (selection.includes(current)) toggleDrawer(true);
  });
  $('cartBtn').addEventListener('click', () => toggleDrawer(true));
  $('drawerClose').addEventListener('click', () => toggleDrawer(false));
  $('drawer').addEventListener('click', (e) => { if (e.target === $('drawer')) toggleDrawer(false); });
  if ($('techModalClose')) $('techModalClose').addEventListener('click', closeDetailsModal);
  if ($('techModal')) $('techModal').addEventListener('click', (e) => { if (e.target === $('techModal')) closeDetailsModal(); });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') { closeLightbox(); toggleDrawer(false); closeDetailsModal(); } });
  $('searchForm').addEventListener('submit', (e) => {
    e.preventDefault();
    openTab('projets');
    renderCards('all', $('searchInput').value);
    $('onglets').scrollIntoView({ behavior: 'smooth' });
  });
  $('backTop').addEventListener('click', (e) => { e.preventDefault(); scrollTo({ top: 0, behavior: 'smooth' }); });
  $('year').textContent = new Date().getFullYear();
  openFromHash();
  addEventListener('hashchange', openFromHash);

  const reveals = document.querySelectorAll('.sh-reveal');
  if ('IntersectionObserver' in window) {
    const io = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add('is-visible');
          io.unobserve(entry.target);
        }
      });
    }, { threshold: 0.08 });
    reveals.forEach((el) => io.observe(el));
  } else {
    reveals.forEach((el) => el.classList.add('is-visible'));
  }
});

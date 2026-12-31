const TRACKS = {
  it: {
    badge: 'PROFIL GESTIONNAIRE IT & SUPPORT',
    titleHtml: 'Terrain, <em>IT</em> &amp; Digitalisation.',
    lead: "22 ans de rigueur terrain chez Stellantis, une expérience ERP & flux B2B chez Rotyre au Luxembourg, et des applications métier livrées de A à Z.",
    sub: "J'assure le lien entre les utilisateurs, la direction et les prestataires techniques : support applicatif N1/N2, évolutions ERP (Laravel / Vue), automatisation n8n, sécurisation des accès et rédaction de procédures claires.",
    primaryCv: 'assets/cv/CV_Gilles_Ruszczycki_Gestionnaire_IT_ATS.pdf',
    primaryCvLabel: 'Télécharger le CV Gestionnaire IT (PDF)',
    secondaryCv: 'assets/cv/CV_Gilles_Ruszczycki_Logistique_ATS.pdf',
    secondaryCvLabel: 'CV Logistique (PDF)',
    pillars: [
      ['01', 'Support N1/N2 & ERP', "Support applicatif, diagnostic d'incidents et évolutions ERP (Laravel, Vue/Nuxt) chez Rotyre au Luxembourg."],
      ['02', 'Projets IT & automatisation', "Réalisation d'applications complètes (Web RG Est), workflows n8n, React/Next.js, Node.js, SQL et Docker."],
      ['03', 'Sécurité, RGPD & coordination', "Gestion des accès, sauvegardes, documentation, pilotage de prestataires et 13 ans de management d'équipe."]
    ]
  },
  logistique: {
    badge: 'PROFIL LOGISTIQUE & ADMINISTRATIF',
    titleHtml: 'Flux, <em>Lean</em> &amp; Logistique.',
    lead: "22 ans chez Stellantis (dont 13 ans Team Leader jusqu'à 25 personnes), gestion B2B & tracking chez Rotyre au Luxembourg, et CAP/BEP alimentaire HACCP.",
    sub: "Suivi administratif des commandes B2B, tracking transporteurs, anomalies fournisseurs et flux ERP/CSV/FTP, alliés à une maîtrise terrain du Lean, du Kaizen, d'Excel et de la norme ISO 9001.",
    primaryCv: 'assets/cv/CV_Gilles_Ruszczycki_Logistique_ATS.pdf',
    primaryCvLabel: 'Télécharger le CV Logistique (PDF)',
    secondaryCv: 'assets/cv/CV_Gilles_Ruszczycki_Gestionnaire_IT_ATS.pdf',
    secondaryCvLabel: 'CV Gestionnaire IT (PDF)',
    pillars: [
      ['01', 'Commandes, tracking & fournisseurs', "Suivi administratif des commandes B2B, tracking transporteurs, fournisseurs et flux ERP/CSV/FTP chez Rotyre (Luxembourg)."],
      ['02', "Management d'équipe", "13 ans de Team Leader Logistique chez Stellantis (équipes jusqu'à 25 personnes) : plannings, polyvalence et habilitations."],
      ['03', 'Lean, ISO 9001 & HACCP', "Kaizen, 5S, Kanban, standards qualité ISO 9001 et CAP/BEP Pâtissier (hygiène alimentaire, HACCP et chaîne du froid)."]
    ]
  }
};

const ALL = ['it', 'logistique'];
const LOG = ['logistique'];
const WEB = ['it'];

const PROJECTS = [
  { v: ALL, id: 'lean-app', cat: 'outil', catLabel: 'Outil terrain', title: 'Web RG Est / Logistique', img: 'assets/img/lean-app-cover.jpg', text: "Application de rituel terrain : tableau kanban, rituel SQCDP de 5 minutes, plan d'actions et KPI automatiques sur mobile.", tags: ['Lean', 'SQCDP', 'Next.js'], url: 'https://webrgest-logistique.vercel.app', label: "Tester l'application" },
  { v: LOG, id: 'kanban', cat: 'lean', catLabel: 'Chantier Lean', title: 'Tournée kanban optimisée', img: 'assets/img/lean-kanban.svg', text: "Fusion de deux chariots kanban en un, tournée sous une heure, charge opérateur équilibrée au Yamazumi et chasse aux muda.", tags: ['Kanban', 'Yamazumi', 'Muda'] },
  { v: LOG, id: 'tri', cat: 'lean', catLabel: 'Chantier Lean', title: 'Zone de tri retour kanbans', img: 'assets/img/lean-tri.svg', text: "Réaménagement du tri des emballages vides et déchets, sens de circulation revus pour supprimer les croisements caristes/trains.", tags: ['Sécurité', 'Flux', '5S'] },
  { v: LOG, id: 'stock-dw', cat: 'lean', catLabel: 'Chantier Lean', title: 'Rapatriement stock moteur DW', img: 'assets/img/lean-stock.svg', text: "Participation au grand chantier de transfert du stock moteur DW avec compactage complet des emplacements.", tags: ['Stock', 'Implantation', 'Chantier'] },
  { v: LOG, id: 'polyvalence', cat: 'lean', catLabel: 'Chantier Lean', title: 'Polyvalence & habilitations', img: 'assets/img/lean-polyvalence.svg', text: "Suivi des habilitations par poste (standard, sécurité, qualité) et rotation opérateurs pour limiter les TMS.", tags: ['Polyvalence', 'Habilitations', 'TMS'] },
  { v: LOG, id: 'kaizen', cat: 'lean', catLabel: 'Chantier Lean', title: 'Kaizen, 5S et standards', img: 'assets/img/lean-kaizen.svg', text: "Chantiers Kaizen, analyses 5 pourquoi et rédaction de standards de poste suivis sur le terrain avec l'équipe.", tags: ['Kaizen', '5S', 'Standards'] },
  { v: WEB, id: 'oliwood', cat: 'client', catLabel: 'Site client', title: "Oli'Wood — Charpente Jura", img: 'assets/img/oliwood-accueil.jpg', text: "Site livré pour une entreprise de charpente du Jura : réalisations, devis en ligne et back-office complet.", tags: ['Next.js', 'Prisma', 'PostgreSQL'], url: 'https://oliwood-jura.fr', label: 'Voir le site' },
  { v: WEB, id: 'oliwood-noel', cat: 'client', catLabel: 'Site client', title: "Oli'Wood — Thème de Noël", img: 'assets/img/oliwood-noel-accueil.jpg', text: "Décorations saisonnières activables en un clic depuis l'administration sans intervention technique.", tags: ['Back-office', 'Thèmes'], url: 'https://oliwood-jura.fr', label: 'Voir le site' },
  { v: WEB, id: 'webrgest', cat: 'client', catLabel: 'En ligne', title: 'Web RG Est', img: 'assets/img/webrgest-cover.png', text: "Mon activité de création web et solutions digitales : site vitrine, SEO local, blog et formulaires sécurisés.", tags: ['Next.js', 'Tailwind', 'SEO'], url: 'https://webrgest.fr', label: 'Voir le site' },
  {
    v: WEB, id: 'burovia', cat: 'client', catLabel: 'Étude technique', title: 'Burovia (e-commerce)', img: 'assets/img/burovia-cover.png',
    text: "E-commerce d'accessoires de télétravail : catalogue avec filtres, panier persistant, paiement Stripe et déploiement VPS.",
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
  { v: WEB, id: 'auction', cat: 'pro', catLabel: 'Stage', title: 'Auction Showcase (stage CK)', img: 'assets/img/auction-cover.png', text: "Enchères internes en temps réel avec authentification Azure et mise à jour instantanée.", tags: ['Node.js', 'WebSocket', 'MySQL'], url: 'https://www.youtube.com/watch?v=fjJrTaBJ95k', label: 'Démo vidéo' },
  { v: WEB, id: 'greenbin', cat: 'formation', catLabel: 'Formation', title: 'GreenBin', img: 'assets/img/greenbin-dashboard.png', text: "Dashboard de gestion des déchets avec gestion des rôles, utilisateurs et conteneurisation Docker.", tags: ['React', 'Express', 'Docker'], url: 'portfolio-classique.html#projets', label: 'Détails' },
  { v: WEB, id: 'artisan', cat: 'formation', catLabel: 'Formation', title: 'Trouve Ton Artisan', img: 'assets/img/artisan-home-desktop.png', text: "Annuaire responsive de recherche d'artisans avec fiches détaillées et prise de contact.", tags: ['React', 'Sequelize', 'MySQL'], url: 'portfolio-classique.html#projets', label: 'Détails' },
  { v: WEB, id: 'russell', cat: 'formation', catLabel: 'Formation', title: 'Port de plaisance Russell', img: 'assets/img/russell-cover-v71.jpg', text: "API REST de gestion portuaire complète avec authentification JWT et CRUD.", tags: ['Node.js', 'MongoDB', 'JWT'], url: 'portfolio-classique.html#projets', label: 'Détails' }
];

const FILTERS = [
  ['all', 'Tous'],
  ['client', 'Projets Web'],
  ['outil', 'Outil terrain'],
  ['lean', 'Chantiers Lean'],
  ['pro', 'Stage'],
  ['formation', 'Formation']
];

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const external = (url) => /^https?:/.test(url) ? ' target="_blank" rel="noopener noreferrer"' : '';

let currentTrack = 'it';
let currentFilter = 'all';

function setTrack(key) {
  if (key === 'dev') key = 'it';
  if (!TRACKS[key]) key = 'it';
  currentTrack = key;
  currentFilter = 'all';
  const t = TRACKS[key];

  document.querySelectorAll('[data-track]').forEach((b) => {
    b.setAttribute('aria-checked', String(b.dataset.track === key));
  });

  $('heroTitle').innerHTML = t.titleHtml;
  $('heroLead').textContent = t.lead;
  $('heroSub').textContent = t.sub;
  if ($('cvItBtn') && $('cvLogBtn')) {
    const isIt = key === 'it';
    $('cvItBtn').className = `ed-btn ${isIt ? 'ed-btn-primary' : 'ed-btn-outline'}`;
    $('cvLogBtn').className = `ed-btn ${isIt ? 'ed-btn-outline' : 'ed-btn-primary'}`;
  }
  $('trackBadge').textContent = t.badge;

  $('pillars').innerHTML = t.pillars.map(([num, title, desc]) => `
    <article class="ed-pillar">
      <div class="ed-pillar-num">${num}</div>
      <h3>${esc(title)}</h3>
      <p>${esc(desc)}</p>
    </article>
  `).join('');

  renderCards();
}

function renderAction(p) {
  if (p.details) {
    return `<button type="button" class="ed-link" data-details="${p.id}">${esc(p.label)} →</button>`;
  }
  if (p.url) {
    return `<a class="ed-link" href="${p.url}"${external(p.url)}>${esc(p.label)} →</a>`;
  }
  return '';
}

function renderCards(query = $('searchInput') ? $('searchInput').value : '') {
  const q = query.trim().toLowerCase();
  const trackProjects = PROJECTS.filter((p) => p.v.includes(currentTrack));
  const filtered = trackProjects.filter((p) =>
    (currentFilter === 'all' || p.cat === currentFilter) &&
    (!q || [p.title, p.text, p.catLabel, ...p.tags].join(' ').toLowerCase().includes(q))
  );

  $('projCount').textContent = `(${trackProjects.length})`;
  $('filters').innerHTML = FILTERS
    .filter(([k]) => k === 'all' || trackProjects.some((p) => p.cat === k))
    .map(([k, label]) => `<button type="button" class="ed-chip" data-f="${k}" aria-pressed="${k === currentFilter}">${label}</button>`)
    .join('');

  $('filters').querySelectorAll('.ed-chip').forEach((b) => {
    b.addEventListener('click', () => {
      currentFilter = b.dataset.f;
      renderCards();
    });
  });

  $('cards').innerHTML = filtered.length ? filtered.map((p, idx) => `
    <article class="ed-work">
      <button type="button" class="ed-work-img" data-zoom="${p.img}" aria-label="Agrandir ${esc(p.title)}">
        <img src="${p.img}" alt="Capture du projet ${esc(p.title)}" loading="lazy">
      </button>
      <div class="ed-work-body">
        <div class="ed-work-meta">
          <span>${String(idx + 1).padStart(2, '0')} / ${esc(p.catLabel)}</span>
          <span>${p.details ? 'ARCHIVÉ' : (p.url ? 'LIEN' : 'TERRAIN')}</span>
        </div>
        <h3>${esc(p.title)}</h3>
        <p>${esc(p.text)}</p>
        <div class="ed-tags">${p.tags.map((tag) => `<span>${esc(tag)}</span>`).join('')}</div>
        ${renderAction(p)}
      </div>
    </article>
  `).join('') : '<p class="ed-empty">Aucune réalisation ne correspond à cette recherche. Essayez « Lean », « React » ou « Stripe ».</p>';

  bindMediaTriggers($('cards'));
}

function bindMediaTriggers(root = document) {
  root.querySelectorAll('[data-zoom]').forEach((b) => {
    b.addEventListener('click', () => openLightbox(b.dataset.zoom));
  });
  root.querySelectorAll('[data-details]').forEach((b) => {
    b.addEventListener('click', () => openDetailsModal(b.dataset.details));
  });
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

function openDetailsModal(id) {
  const p = PROJECTS.find((x) => x.id === id && x.details);
  if (!p) return;
  const d = p.details;
  $('techModalKicker').textContent = d.kicker;
  $('techModalTitle').textContent = p.title;
  $('techModalBody').innerHTML = `
    <img class="ed-modal-cover" src="${p.img}" alt="Capture du projet ${esc(p.title)}">
    <div class="ed-modal-section">
      <h3>Contexte</h3>
      <p>${esc(d.context)}</p>
    </div>
    <div class="ed-modal-section">
      <h3>Architecture &amp; réalisations</h3>
      <ul>${d.features.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
    </div>
    <div class="ed-modal-section">
      <h3>Stack technique</h3>
      <div class="ed-tags">${d.stack.map((t) => `<span>${esc(t)}</span>`).join('')}</div>
    </div>`;
  $('techModal').classList.add('open');
  $('techModal').setAttribute('aria-hidden', 'false');
}

function closeDetailsModal() {
  $('techModal').classList.remove('open');
  $('techModal').setAttribute('aria-hidden', 'true');
}

function initReveals() {
  const els = document.querySelectorAll('.ed-reveal');
  if (!('IntersectionObserver' in window)) {
    els.forEach((el) => el.classList.add('is-visible'));
    return;
  }
  const io = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        io.unobserve(entry.target);
      }
    });
  }, { threshold: 0.08 });
  els.forEach((el) => io.observe(el));
}

const COVER_STORAGE_KEY = 'edJournalCoverSeen2027v2';
let coverAutoTimer = null;

function turnNewspaperPage() {
  const cover = $('paperCover');
  if (!cover || cover.classList.contains('is-turning') || cover.classList.contains('is-done')) return;
  if (coverAutoTimer) {
    clearTimeout(coverAutoTimer);
    coverAutoTimer = null;
  }
  cover.classList.add('is-turning');
  try { sessionStorage.setItem(COVER_STORAGE_KEY, '1'); } catch {}
  setTimeout(() => {
    cover.classList.add('is-done');
    document.body.classList.remove('ed-cover-pending');
  }, 1250);
}

function playNewspaperCover(force = false) {
  const cover = $('paperCover');
  if (!cover) return;
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  let seen = false;
  try { seen = sessionStorage.getItem(COVER_STORAGE_KEY) === '1'; } catch {}

  if (!force && (reduced || seen)) {
    cover.classList.add('is-done');
    document.body.classList.remove('ed-cover-pending');
    return;
  }

  cover.classList.remove('is-done', 'is-turning');
  document.body.classList.add('ed-cover-pending');
  if (coverAutoTimer) clearTimeout(coverAutoTimer);
  coverAutoTimer = setTimeout(turnNewspaperPage, 4400);
}

document.addEventListener('DOMContentLoaded', () => {
  if ($('turnPageBtn')) $('turnPageBtn').addEventListener('click', turnNewspaperPage);
  if ($('replayCoverBtn')) $('replayCoverBtn').addEventListener('click', () => playNewspaperCover(true));

  document.querySelectorAll('[data-track]').forEach((b) => {
    b.addEventListener('click', () => setTrack(b.dataset.track));
  });

  if ($('searchInput')) {
    $('searchInput').addEventListener('input', () => renderCards());
  }

  $('lightboxClose').addEventListener('click', closeLightbox);
  $('lightbox').addEventListener('click', (e) => { if (e.target === $('lightbox')) closeLightbox(); });
  $('techModalClose').addEventListener('click', closeDetailsModal);
  $('techModal').addEventListener('click', (e) => { if (e.target === $('techModal')) closeDetailsModal(); });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeLightbox(); closeDetailsModal(); turnNewspaperPage(); }
  });

  bindMediaTriggers(document);
  initReveals();

  const param = new URLSearchParams(location.search).get('version');
  setTrack(param || 'it');
  playNewspaperCover(false);
});

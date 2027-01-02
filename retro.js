const TRACKS = {
  it: {
    kicker: 'DOSSIER ACTIF : GESTIONNAIRE IT, SUPPORT & DIGITALISATION',
    status: 'STATUT : DISPONIBLE CDI 22 JANVIER · PROFIL : GESTIONNAIRE IT & SUPPORT',
    tag: 'OPÉRATEUR IT · NIVEAU 22',
    lead: "22 ans de rigueur terrain chez Stellantis, une expérience ERP et flux B2B chez Rotyre au Luxembourg, et des applications métier livrées de A à Z.",
    skills: [
      ['SUPPORT ERP & IT', 92],
      ['DEV WEB FULL STACK', 95],
      ['LOGISTIQUE & LEAN', 90],
      ['AUTOMATISATION n8n', 50],
      ['MANAGEMENT 25 PERS.', 90]
    ],
    perks: [
      ['PERK_01', 'Support N1/N2 & ERP', "Support applicatif quotidien, diagnostic d'incidents et évolutions ERP (Laravel, Vue/Nuxt) chez Rotyre au Luxembourg."],
      ['PERK_02', 'Apps Web & n8n', "Réalisation d'applications complètes (Web RG Est), workflows d'automatisation n8n, React/Next.js, Node.js, SQL et Docker."],
      ['PERK_03', 'Sécurité & Coordination', "Gestion des accès, sauvegardes, documentation claire, pilotage de prestataires et 13 ans de management d'équipe."]
    ]
  },
  logistique: {
    kicker: 'DOSSIER ACTIF : LOGISTIQUE, ADMINISTRATIF & TEAM LEADER',
    status: 'STATUT : DISPONIBLE CDI 22 JANVIER · PROFIL : LOGISTIQUE & ADMINISTRATIF',
    tag: 'TEAM LEADER · 13 ANS',
    lead: "22 ans chez Stellantis (dont 13 ans Team Leader jusqu'à 25 personnes), gestion B2B et tracking chez Rotyre au Luxembourg, et CAP/BEP alimentaire HACCP.",
    skills: [
      ['LOGISTIQUE & FLUX B2B', 95],
      ['MANAGEMENT 25 PERS.', 95],
      ['LEAN / KAIZEN / 5S', 92],
      ['ERP / CSV / FTP / EXCEL', 90],
      ['ISO 9001 & HACCP', 88]
    ],
    perks: [
      ['PERK_01', 'Commandes & Tracking', "Suivi administratif des commandes B2B, tracking transporteurs, anomalies fournisseurs et flux ERP/CSV/FTP chez Rotyre (Luxembourg)."],
      ['PERK_02', 'Management terrain', "13 ans de Team Leader Logistique chez Stellantis (équipes jusqu'à 25 personnes) : plannings, polyvalence et habilitations."],
      ['PERK_03', 'Qualité ISO & HACCP', "Chantiers Kaizen, 5S, Kanban, standards ISO 9001 et CAP/BEP Pâtissier (hygiène alimentaire, HACCP et chaîne du froid)."]
    ]
  }
};

const PROJECTS = [
  {
    id: 'traduction-app', cat: 'app', catLabel: 'Appli en ligne',
    title: 'Web RG Est / Traduction',
    img: 'assets/img/traduction-app.jpg',
    text: "Assistant SAV multilingue (luxembourgeois, allemand, anglais, portugais) avec dictée vocale, choix du ton et retraduction de vérification.",
    tags: ['Next.js', 'TypeScript', 'Whisper', 'SAV'],
    url: 'https://webrgest-traduction.vercel.app', label: "Tester l'application"
  },
  {
    id: 'lean-app', cat: 'app', catLabel: 'Appli en ligne',
    title: 'Web RG Est / Logistique',
    img: 'assets/img/lean-app-cover.jpg',
    text: "Application de rituel terrain SQCDP en 5 minutes sur mobile : tableau kanban, plan d'actions quotidien et indicateurs KPI automatiques.",
    tags: ['Lean', 'SQCDP', 'Next.js', 'Mobile'],
    url: 'https://webrgest-logistique.vercel.app', label: "Tester l'application"
  },
  {
    id: 'habilitations-app', cat: 'app', catLabel: 'Appli en ligne',
    title: 'Web RG Est / Habilitations',
    img: 'assets/img/habilitations-app.png',
    text: "Suivi des habilitations par poste (standard, sécurité, qualité) et génération automatique des plannings de rotation pour limiter les TMS.",
    tags: ['Management', 'TMS', 'Next.js'],
    url: 'https://webrgest-habilitations.vercel.app', label: "Tester l'application"
  },
  {
    id: 'oliwood', cat: 'client', catLabel: 'Site client',
    title: "Oli'Wood, Charpente Jura",
    img: 'assets/img/oliwood-accueil.jpg',
    text: "Site livré pour une entreprise de charpente du Jura : réalisations, devis en ligne et back-office complet.",
    tags: ['Next.js', 'Prisma', 'PostgreSQL'],
    url: 'https://oliwood-jura.fr', label: 'Voir le site'
  },
  {
    id: 'oliwood-noel', cat: 'client', catLabel: 'Site client',
    title: "Oli'Wood, Thème de Noël",
    img: 'assets/img/oliwood-noel-accueil.jpg',
    text: "Décorations saisonnières activables en un clic depuis l'administration sans intervention technique.",
    tags: ['Back-office', 'Thèmes'],
    url: 'https://oliwood-jura.fr', label: 'Voir le site'
  },
  {
    id: 'webrgest', cat: 'client', catLabel: 'Site client',
    title: 'Web RG Est',
    img: 'assets/img/webrgest-cover.png',
    text: "Mon activité de création web et solutions digitales : site vitrine, SEO local, blog et formulaires sécurisés.",
    tags: ['Next.js', 'Tailwind', 'SEO'],
    url: 'https://webrgest.fr', label: 'Voir le site'
  },
  {
    id: 'burovia', cat: 'client', catLabel: 'Étude technique', experimental: true,
    title: 'Burovia (e-commerce)',
    img: 'assets/img/burovia-cover.png',
    text: "E-commerce d'accessoires de télétravail : catalogue avec filtres, panier persistant, paiement Stripe et déploiement VPS.",
    tags: ['React', 'Node.js', 'Express', 'PostgreSQL', 'Stripe'],
    label: 'Voir le détail technique',
    details: {
      kicker: 'WEB RG EST · ÉTUDE TECHNIQUE (SITE ARCHIVÉ)',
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
  {
    id: 'kanban', cat: 'lean', catLabel: 'Chantier Lean',
    title: 'Tournée kanban optimisée',
    img: 'assets/img/lean-kanban.svg',
    text: "Fusion de deux chariots kanban en un, tournée sous une heure, charge opérateur équilibrée au Yamazumi et chasse aux muda.",
    tags: ['Kanban', 'Yamazumi', 'Muda']
  },
  {
    id: 'tri', cat: 'lean', catLabel: 'Chantier Lean',
    title: 'Zone de tri retour kanbans',
    img: 'assets/img/lean-tri.svg',
    text: "Réaménagement du tri des emballages vides et déchets, sens de circulation revus pour supprimer les croisements caristes/trains.",
    tags: ['Sécurité', 'Flux', '5S']
  },
  {
    id: 'stock-dw', cat: 'lean', catLabel: 'Chantier Lean',
    title: 'Rapatriement stock moteur DW',
    img: 'assets/img/lean-stock.svg',
    text: "Participation au grand chantier de transfert du stock moteur DW avec compactage complet des emplacements.",
    tags: ['Stock', 'Implantation', 'Chantier']
  },
  {
    id: 'polyvalence', cat: 'lean', catLabel: 'Chantier Lean',
    title: 'Polyvalence & habilitations',
    img: 'assets/img/lean-polyvalence.svg',
    text: "Suivi des habilitations par poste (standard, sécurité, qualité) et rotation opérateurs pour limiter les TMS.",
    tags: ['Polyvalence', 'Habilitations', 'TMS']
  },
  {
    id: 'kaizen', cat: 'lean', catLabel: 'Chantier Lean',
    title: 'Kaizen, 5S et standards',
    img: 'assets/img/lean-kaizen.svg',
    text: "Chantiers Kaizen, analyses 5 pourquoi et rédaction de standards de poste suivis sur le terrain avec l'équipe.",
    tags: ['Kaizen', '5S', 'Standards']
  },
  {
    id: 'auction', cat: 'other', catLabel: 'Stage',
    title: 'Auction Showcase (stage CK)',
    img: 'assets/img/auction-cover.png',
    text: "Enchères internes en temps réel avec authentification Azure et mise à jour instantanée.",
    tags: ['Node.js', 'WebSocket', 'MySQL'],
    url: 'https://www.youtube.com/watch?v=fjJrTaBJ95k', label: 'Démo vidéo'
  },
  {
    id: 'greenbin', cat: 'other', catLabel: 'Formation', experimental: true,
    title: 'GreenBin',
    img: 'assets/img/greenbin-dashboard.png',
    text: "Dashboard de gestion des déchets avec gestion des rôles, utilisateurs et conteneurisation Docker.",
    tags: ['React', 'Express', 'Docker'],
    url: 'portfolio-classique.html#projets', label: 'Détails'
  },
  {
    id: 'artisan', cat: 'other', catLabel: 'Formation',
    title: 'Trouve Ton Artisan',
    img: 'assets/img/artisan-home-desktop.png',
    text: "Annuaire responsive de recherche d'artisans avec fiches détaillées et prise de contact.",
    tags: ['React', 'Sequelize', 'MySQL'],
    url: 'portfolio-classique.html#projets', label: 'Détails'
  },
  {
    id: 'russell', cat: 'other', catLabel: 'Formation',
    title: 'Port de plaisance Russell',
    img: 'assets/img/russell-cover-v71.jpg',
    text: "API REST de gestion portuaire complète avec authentification JWT et CRUD.",
    tags: ['Node.js', 'MongoDB', 'JWT'],
    url: 'portfolio-classique.html#projets', label: 'Détails'
  }
];

const INV_FILTERS = [
  ['all', 'TOUS'],
  ['app', 'APPLIS EN LIGNE'],
  ['client', 'PROJETS WEB'],
  ['lean', 'CHANTIERS LEAN'],
  ['other', 'STAGE & FORMATION']
];

const $ = (id) => document.getElementById(id);
const esc = (s) => String(s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

let currentTrack = 'it';
let currentTab = 'stat';
let currentFilter = 'all';
let selectedProjectId = PROJECTS[0].id;

/* ===== AUDIO RÉTRO (WEB AUDIO API SANS FICHIER EXTERNE) ===== */
let audioCtx = null;
let radioOn = false;
let radioTimer = null;
let radioStep = 0;

function ensureAudio() {
  if (!audioCtx) {
    const Ctx = window.AudioContext || window.webkitAudioContext;
    if (Ctx) audioCtx = new Ctx();
  }
  if (audioCtx && audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
}

function playClick(freq = 640, dur = 0.03) {
  if (!radioOn) return;
  ensureAudio();
  if (!audioCtx) return;
  const osc = audioCtx.createOscillator();
  const gain = audioCtx.createGain();
  osc.type = 'square';
  osc.frequency.setValueAtTime(freq, audioCtx.currentTime);
  gain.gain.setValueAtTime(0.035, audioCtx.currentTime);
  gain.gain.exponentialRampToValueAtTime(0.001, audioCtx.currentTime + dur);
  osc.connect(gain);
  gain.connect(audioCtx.destination);
  osc.start();
  osc.stop(audioCtx.currentTime + dur);
}

function playGeiger() {
  if (!radioOn) return;
  ensureAudio();
  if (!audioCtx) return;
  [0, 0.055, 0.14].forEach((offset) => {
    const osc = audioCtx.createOscillator();
    const gain = audioCtx.createGain();
    osc.type = 'sawtooth';
    osc.frequency.setValueAtTime(1400 + Math.random() * 600, audioCtx.currentTime + offset);
    gain.gain.setValueAtTime(0.025, audioCtx.currentTime + offset);
    gain.gain.exponentialRampToValueAtTime(0.0008, audioCtx.currentTime + offset + 0.014);
    osc.connect(gain);
    gain.connect(audioCtx.destination);
    osc.start(audioCtx.currentTime + offset);
    osc.stop(audioCtx.currentTime + offset + 0.015);
  });
}

function playSwingStep() {
  if (!audioCtx || !radioOn) return;
  // Basse swing douce années 50 (Cmaj7 -> Am7 -> Dm7 -> G7)
  const bassNotes = [130.81, 164.81, 196.0, 220.0, 110.0, 130.81, 164.81, 146.83, 146.83, 174.61, 220.0, 196.0, 196.0, 146.83, 123.47, 146.83];
  const chords = [
    [261.63, 329.63, 392.0, 493.88],
    [220.0, 261.63, 329.63, 392.0],
    [293.66, 349.23, 440.0, 523.25],
    [246.94, 293.66, 349.23, 392.0]
  ];
  const now = audioCtx.currentTime;
  const note = bassNotes[radioStep % bassNotes.length];

  const bOsc = audioCtx.createOscillator();
  const bGain = audioCtx.createGain();
  bOsc.type = 'triangle';
  bOsc.frequency.setValueAtTime(note, now);
  bGain.gain.setValueAtTime(0.045, now);
  bGain.gain.exponentialRampToValueAtTime(0.001, now + 0.42);
  bOsc.connect(bGain);
  bGain.connect(audioCtx.destination);
  bOsc.start(now);
  bOsc.stop(now + 0.44);

  if (radioStep % 4 === 0) {
    const chord = chords[Math.floor((radioStep % 16) / 4)];
    chord.forEach((f) => {
      const cOsc = audioCtx.createOscillator();
      const cGain = audioCtx.createGain();
      cOsc.type = 'sine';
      cOsc.frequency.setValueAtTime(f, now);
      cGain.gain.setValueAtTime(0.012, now);
      cGain.gain.exponentialRampToValueAtTime(0.0008, now + 1.1);
      cOsc.connect(cGain);
      cGain.connect(audioCtx.destination);
      cOsc.start(now);
      cOsc.stop(now + 1.12);
    });
  }
  radioStep += 1;
}

function toggleRadio() {
  radioOn = !radioOn;
  $('radioBtn').setAttribute('aria-pressed', String(radioOn));
  $('radioLabel').textContent = radioOn ? 'RADIO : ON' : 'RADIO : OFF';
  if (radioOn) {
    ensureAudio();
    playClick(820, 0.04);
    playSwingStep();
    radioTimer = setInterval(playSwingStep, 480);
  } else if (radioTimer) {
    clearInterval(radioTimer);
    radioTimer = null;
  }
}

/* ===== MODE HAUTE LISIBILITÉ ===== */
function setReadability(enabled) {
  document.body.classList.toggle('high-readability', enabled);
  $('readabilityBtn').setAttribute('aria-pressed', String(enabled));
  try {
    localStorage.setItem('retroHighReadability', enabled ? '1' : '0');
  } catch (_) {}
}

/* ===== ONGLETS ===== */
function setTab(tab) {
  currentTab = tab;
  playClick(680, 0.028);
  document.querySelectorAll('.crt-tab').forEach((btn) => {
    const active = btn.dataset.tab === tab;
    btn.setAttribute('aria-selected', String(active));
  });
  document.querySelectorAll('.crt-panel').forEach((panel) => {
    const active = panel.id === `panel-${tab}`;
    panel.hidden = !active;
    panel.classList.toggle('is-active', active);
  });
}

/* ===== PROFILS IT / LOGISTIQUE ===== */
function setTrack(key) {
  if (!TRACKS[key]) key = 'it';
  currentTrack = key;
  const t = TRACKS[key];
  playClick(540, 0.032);

  document.querySelectorAll('[data-track]').forEach((btn) => {
    btn.setAttribute('aria-checked', String(btn.dataset.track === key));
  });

  $('cvItTop').classList.toggle('is-active', key === 'it');
  $('cvLogTop').classList.toggle('is-active', key === 'logistique');

  $('statKicker').textContent = t.kicker;
  $('statLead').textContent = t.lead;
  $('mascotTag').textContent = t.tag;
  $('statusLine').textContent = t.status;

  $('skillBars').innerHTML = t.skills.map(([label, pct]) => `
    <div class="skill-row">
      <span class="skill-name">${esc(label)}</span>
      <div class="skill-track" role="progressbar" aria-valuenow="${pct}" aria-valuemin="0" aria-valuemax="100" aria-label="${esc(label)}">
        <div class="skill-fill" style="width:${pct}%"></div>
      </div>
      <span class="skill-val">${pct}%</span>
    </div>
  `).join('');

  $('perksList').innerHTML = t.perks.map(([code, name], idx) => `
    <button type="button" class="perk-btn" data-perk="${idx}" aria-pressed="${idx === 0}">${esc(name)}</button>
  `).join('');

  const showPerk = (idx) => {
    const [code, , desc] = t.perks[idx];
    $('perkCode').textContent = code;
    $('perkDetail').textContent = desc;
    $('perksList').querySelectorAll('.perk-btn').forEach((b) => {
      b.setAttribute('aria-pressed', String(Number(b.dataset.perk) === idx));
    });
  };
  showPerk(0);

  $('perksList').querySelectorAll('.perk-btn').forEach((b) => {
    b.addEventListener('click', () => {
      playClick(740, 0.025);
      showPerk(Number(b.dataset.perk));
    });
  });
}

/* ===== INVENTAIRE PROJETS ===== */
function getFilteredProjects() {
  const q = ($('invSearch') ? $('invSearch').value : '').trim().toLowerCase();
  return PROJECTS.filter((p) =>
    (currentFilter === 'all' || p.cat === currentFilter) &&
    (!q || [p.title, p.text, p.catLabel, ...p.tags].join(' ').toLowerCase().includes(q))
  );
}

function renderInv() {
  $('invFilters').innerHTML = INV_FILTERS.map(([k, label]) => `
    <button type="button" class="inv-chip" data-f="${k}" aria-pressed="${k === currentFilter}">${label}</button>
  `).join('');

  $('invFilters').querySelectorAll('.inv-chip').forEach((b) => {
    b.addEventListener('click', () => {
      currentFilter = b.dataset.f;
      playClick(600, 0.025);
      renderInv();
    });
  });

  const list = getFilteredProjects();
  if (!list.length) {
    $('invList').innerHTML = '<p style="padding:10px;opacity:0.75">Aucun projet ne correspond à ce filtre.</p>';
    $('invDetail').innerHTML = '<p>Essayez un autre mot-clé ou cliquez sur TOUS.</p>';
    return;
  }

  if (!list.some((p) => p.id === selectedProjectId)) {
    selectedProjectId = list[0].id;
  }

  $('invList').innerHTML = list.map((p) => `
    <button type="button" class="inv-item" role="option" data-pid="${p.id}" aria-selected="${p.id === selectedProjectId}">
      <span>${esc(p.title)}</span>
      <span class="inv-item-cat">${esc(p.catLabel)}</span>
    </button>
  `).join('');

  $('invList').querySelectorAll('.inv-item').forEach((btn) => {
    btn.addEventListener('click', () => {
      selectedProjectId = btn.dataset.pid;
      const proj = PROJECTS.find((x) => x.id === selectedProjectId);
      if (proj && proj.experimental) playGeiger();
      else playClick(660, 0.024);
      renderInv();
    });
  });

  const p = list.find((x) => x.id === selectedProjectId) || list[0];
  let actionHtml = '';
  if (p.details) {
    actionHtml = `<button type="button" class="crt-btn crt-btn-primary" data-details="${p.id}">&gt; ${esc(p.label)}</button>`;
  } else if (p.url) {
    const ext = /^https?:/.test(p.url) ? ' target="_blank" rel="noopener noreferrer"' : '';
    actionHtml = `<a class="crt-btn crt-btn-primary" href="${p.url}"${ext}>&gt; ${esc(p.label)}</a>`;
  }

  $('invDetail').innerHTML = `
    <div class="inv-detail-meta">
      <span>CATÉGORIE : ${esc(p.catLabel).toUpperCase()}</span>
      <span>${p.experimental ? '[ARCHIVE / RAD]' : '[EN PRODUCTION]'}</span>
    </div>
    <button type="button" class="inv-detail-img" data-zoom="${p.img}" data-title="${esc(p.title)}" aria-label="Agrandir ${esc(p.title)}">
      <img src="${p.img}" alt="Capture de ${esc(p.title)}" loading="lazy">
    </button>
    <h3>${esc(p.title)}</h3>
    <p>${esc(p.text)}</p>
    <div class="inv-tags">${p.tags.map((t) => `<span class="inv-tag">${esc(t)}</span>`).join('')}</div>
    <div class="inv-actions">
      ${actionHtml}
      <button type="button" class="crt-btn" data-zoom="${p.img}" data-title="${esc(p.title)}">&gt; AGRANDIR L'APERÇU</button>
    </div>
  `;
}

/* ===== MODALES (LIGHTBOX & DÉTAIL BUROVIA) ===== */
function openLightbox(src, title) {
  $('lightboxImg').src = src;
  $('lightboxTitle').textContent = title ? `APERÇU : ${title.toUpperCase()}` : 'APERÇU CAPTURE';
  $('lightbox').setAttribute('aria-hidden', 'false');
}

function closeLightbox() {
  $('lightbox').setAttribute('aria-hidden', 'true');
  $('lightboxImg').src = '';
}

function openTechModal(id) {
  const p = PROJECTS.find((x) => x.id === id);
  if (!p || !p.details) return;
  $('techModalKicker').textContent = p.details.kicker;
  $('techModalTitle').textContent = p.title;
  $('techModalBody').innerHTML = `
    <p>${esc(p.details.context)}</p>
    <h4>Fonctionnalités réalisées</h4>
    <ul>${p.details.features.map((f) => `<li>${esc(f)}</li>`).join('')}</ul>
    <h4>Stack technique</h4>
    <div class="inv-tags">${p.details.stack.map((s) => `<span class="inv-tag">${esc(s)}</span>`).join('')}</div>
  `;
  $('techModal').setAttribute('aria-hidden', 'false');
}

function closeTechModal() {
  $('techModal').setAttribute('aria-hidden', 'true');
}

/* ===== MINI-JEU TERMINAL BONUS (DATA) ===== */
const HACK_POOL = ['KAIZEN', 'KANBAN', 'DOCKER', 'RESEAU', 'CLIENT', 'SCRIPT', 'ROTYRE', 'STUDIO', 'FLUXIT'];
let hackSecret = '';
let hackAttempts = 4;
let hackDone = false;

function initHackGame() {
  hackSecret = HACK_POOL[Math.floor(Math.random() * HACK_POOL.length)];
  hackAttempts = 4;
  hackDone = false;
  $('hackStatus').textContent = 'ESSAIS RESTANTS : ■ ■ ■ ■';
  $('hackLog').textContent = '> Sélectionnez un mot-clé de 6 lettres.';
  $('hackWords').innerHTML = HACK_POOL.map((w) => `<button type="button" class="hack-word" data-word="${w}">${w}</button>`).join('');
  $('hackWords').querySelectorAll('.hack-word').forEach((btn) => {
    btn.addEventListener('click', () => handleHackGuess(btn, btn.dataset.word));
  });
}

function handleHackGuess(btn, word) {
  if (hackDone) return;
  btn.disabled = true;
  if (word === hackSecret) {
    hackDone = true;
    playClick(980, 0.06);
    $('hackStatus').textContent = 'ACCÈS AUTORISÉ : ANECDOTE DÉBLOQUÉE';
    $('hackLog').innerHTML = '<strong>&gt; ACCÈS VALIDÉ :</strong> De la pâtisserie (CAP/BEP) à 22 ans en logistique automobile chez Stellantis puis au support ERP Laravel/Vue au Luxembourg : mon fil rouge reste le même, transformer un flux complexe en routine simple et fiable.';
    $('hackWords').querySelectorAll('.hack-word').forEach((b) => { b.disabled = true; });
    return;
  }

  let likeness = 0;
  for (let i = 0; i < word.length; i++) {
    if (word[i] === hackSecret[i]) likeness += 1;
  }
  hackAttempts -= 1;
  playClick(320, 0.04);
  $('hackStatus').textContent = `ESSAIS RESTANTS : ${'■ '.repeat(hackAttempts).trim() || 'AUCUN'}`;
  if (hackAttempts <= 0) {
    hackDone = true;
    $('hackLog').innerHTML = `&gt; ${word} : ${likeness}/6 lettres exactes. Terminal verrouillé (mot : <strong>${hackSecret}</strong>). <button type="button" class="crt-btn-sm" id="hackRetry">REJOUER</button>`;
    $('hackRetry').addEventListener('click', initHackGame);
    $('hackWords').querySelectorAll('.hack-word').forEach((b) => { b.disabled = true; });
  } else {
    $('hackLog').textContent = `> ${word} : accès refusé (${likeness}/6 lettres à la bonne position).`;
  }
}

/* ===== CARTE RADAR ===== */
function initRadarPins() {
  document.querySelectorAll('.map-pin').forEach((pin) => {
    const selectPin = () => {
      playClick(760, 0.025);
      $('mapSelected').textContent = pin.dataset.city.toUpperCase();
      $('radarInfo').textContent = `${pin.dataset.city} : ${pin.dataset.info}`;
    };
    pin.addEventListener('click', selectPin);
    pin.addEventListener('keydown', (e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        selectPin();
      }
    });
  });
}

/* ===== INITIALISATION ===== */
document.addEventListener('DOMContentLoaded', () => {
  // Restaurer le mode haute lisibilité si activé
  try {
    if (localStorage.getItem('retroHighReadability') === '1') {
      setReadability(true);
    }
  } catch (_) {}

  $('readabilityBtn').addEventListener('click', () => {
    const next = !document.body.classList.contains('high-readability');
    setReadability(next);
    playClick(720, 0.03);
  });

  $('radioBtn').addEventListener('click', toggleRadio);

  document.querySelectorAll('.crt-tab').forEach((btn) => {
    btn.addEventListener('click', () => setTab(btn.dataset.tab));
  });

  document.querySelectorAll('[data-jump]').forEach((btn) => {
    btn.addEventListener('click', () => setTab(btn.dataset.jump));
  });

  document.querySelectorAll('[data-track]').forEach((btn) => {
    btn.addEventListener('click', () => setTrack(btn.dataset.track));
  });

  if ($('invSearch')) {
    $('invSearch').addEventListener('input', () => renderInv());
  }

  $('hackToggleBtn').addEventListener('click', () => {
    const box = $('hackGame');
    const open = box.hidden;
    box.hidden = !open;
    $('hackToggleBtn').textContent = open ? 'MASQUER' : 'LANCER';
    if (open) initHackGame();
    playClick(640, 0.03);
  });

  $('copyEmailBtn').addEventListener('click', async () => {
    const email = 'gilles.dev57@outlook.fr';
    try {
      await navigator.clipboard.writeText(email);
      $('copyEmailBtn').textContent = '> EMAIL COPIÉ : ' + email;
      setTimeout(() => { $('copyEmailBtn').textContent = "> COPIER L'ADRESSE EMAIL"; }, 2200);
    } catch (_) {
      window.location.href = 'mailto:' + email;
    }
    playClick(880, 0.03);
  });

  // Délégation lightbox & modale Burovia
  document.addEventListener('click', (e) => {
    const zoom = e.target.closest('[data-zoom]');
    if (zoom) {
      openLightbox(zoom.dataset.zoom, zoom.dataset.title || '');
      return;
    }
    const det = e.target.closest('[data-details]');
    if (det) {
      openTechModal(det.dataset.details);
    }
  });

  $('lightboxClose').addEventListener('click', closeLightbox);
  $('lightbox').addEventListener('click', (e) => { if (e.target === $('lightbox')) closeLightbox(); });
  $('techModalClose').addEventListener('click', closeTechModal);
  $('techModal').addEventListener('click', (e) => { if (e.target === $('techModal')) closeTechModal(); });

  // Raccourcis clavier (1-4 pour onglets, Escape pour modales)
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') {
      closeLightbox();
      closeTechModal();
      return;
    }
    if (e.target.tagName === 'INPUT' || e.target.tagName === 'TEXTAREA') return;
    const map = { '1': 'stat', '2': 'inv', '3': 'data', '4': 'map' };
    if (map[e.key]) setTab(map[e.key]);
  });

  initRadarPins();
  setTrack('it');
  renderInv();
});

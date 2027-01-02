/* ==========================================================================
   SHINING HUB — LOGIQUE DE L'APPLICATION (V4, « la loupe »)
   --------------------------------------------------------------------------
   Sommaire :
     1. Petits outils (texte, recherche tolérante aux fautes, mémoire, copie)
     2. Mouvement (ressort, suivi du doigt)
     3. Le catalogue, préparé à partir de data.js
     4. Accueil : huit fenêtres, une loupe
     5. Recherche générale
     6. Une famille et ses produits
     7. Kits IPG : la même loupe, sur les marques d'implant
     8. Fiche produit
     9. Dessin de chaque image
    10. Vibration à chaque toucher
    11. Fenêtre d'installation
    12. Démarrage + mode hors connexion

   LANGAGE DU MOUVEMENT
   Un geste : une fenêtre s'ouvre, le produit est déjà derrière.
   Une courbe, une unité (0,4 s), 60 ms d'écart, aucun rebond.
   ========================================================================== */
'use strict';


/* --------------------------------------------------------------------------
   1. PETITS OUTILS
   -------------------------------------------------------------------------- */
const $ = id => document.getElementById(id);
const calme = matchMedia('(prefers-reduced-motion: reduce)').matches;
const borne = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
function el(tag, classe, contenu, attributs = {}) {
  const e = document.createElement(tag);
  if (classe) e.className = classe;
  if (Array.isArray(contenu)) e.append(...contenu.filter(Boolean)); else if (contenu != null) e.textContent = contenu;
  for (const [k, v] of Object.entries(attributs)) e.setAttribute(k, v);
  return e;
}

// Met un texte en minuscules, sans accents ni ponctuation,
// pour comparer « Nobel-Biocare » et « nobel biocare » comme identiques
function normaliser(valeur) {
  return String(valeur ?? '')
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')   // enlève les accents
    .replace(/[^a-z0-9]+/g, ' ')       // remplace la ponctuation par un espace
    .trim();
}

// Nombre de lettres à changer pour passer d'un mot à l'autre
// (distance de Levenshtein). Sert à tolérer les fautes de frappe.
function distance(a, b) {
  let precedente = Array.from({ length: b.length + 1 }, (_, i) => i);

  for (let i = 1; i <= a.length; i++) {
    const courante = [i];
    for (let j = 1; j <= b.length; j++) {
      const cout = a[i - 1] === b[j - 1] ? 0 : 1;
      courante[j] = Math.min(
        courante[j - 1] + 1,          // ajout
        precedente[j] + 1,            // suppression
        precedente[j - 1] + cout      // remplacement
      );
    }
    precedente = courante;
  }

  return precedente[b.length];
}

// Donne un score de correspondance entre un texte et une recherche.
// 0 = ne correspond pas. Plus le score est haut, meilleure est la correspondance.
// Chaque mot cherché doit se retrouver dans le texte, exactement ou avec
// 1 faute (mots de 4 à 6 lettres) ou 2 fautes (mots plus longs).
function score(texte, cherche) {
  const t = normaliser(texte);
  const c = normaliser(cherche);
  if (!c) return 1;
  if (t.startsWith(c)) return 100;
  if (t.includes(c)) return 80;

  const motsDuTexte = t.split(' ');
  let total = 0;

  for (const mot of c.split(' ')) {
    if (motsDuTexte.some(motTexte => motTexte.startsWith(mot))) { total += 60; continue; }
    if (motsDuTexte.some(motTexte => motTexte.includes(mot)))   { total += 45; continue; }

    const fautesPermises = mot.length < 4 ? 0 : mot.length <= 6 ? 1 : 2;
    const meilleure = Math.min(99, ...motsDuTexte.map(motTexte => distance(mot, motTexte)));
    if (meilleure > fautesPermises) return 0;
    total += 30 - meilleure * 8;
  }

  return total;
}

// Vrai si le texte correspond à la recherche
function correspond(texte, cherche) {
  return score(texte, cherche) > 0;
}

// Une référence est « connue » si ce n'est pas « À confirmer », « Pas de ref »…
function referenceConnue(ref) {
  return Boolean(ref) && !/^(à confirmer|pas de ref|selon|voir)/i.test(ref);
}

// Mémoire du téléphone (dernière section ouverte).
// Protégée par try/catch : certains navigateurs privés la refusent.
function lireMemoire(cle) {
  try {
    return localStorage.getItem('s3d-' + cle);
  } catch {
    return null;
  }
}

function ecrireMemoire(cle, valeur) {
  try {
    localStorage.setItem('s3d-' + cle, valeur);
  } catch {
    /* sans effet */
  }
}
let minuteurToast;
async function copier(texte) {
  try {
    await navigator.clipboard.writeText(texte);
  } catch {
    // Méthode de secours pour les anciens navigateurs
    const zone = document.createElement('textarea');
    zone.value = texte;
    zone.setAttribute('readonly', '');
    zone.style.position = 'fixed';
    zone.style.opacity = '0';
    document.body.appendChild(zone);
    zone.select();
    document.execCommand('copy');
    zone.remove();
  }
  const toast = $('toast');
  toast.textContent = texte + ' copiée';
  toast.classList.add('visible');
  clearTimeout(minuteurToast);
  minuteurToast = setTimeout(() => toast.classList.remove('visible'), 1800);
}


/* --------------------------------------------------------------------------
   2. MOUVEMENT
   -------------------------------------------------------------------------- */
// Ressort : part toujours de la valeur à l'écran et garde la vitesse du doigt
class Ressort {
  constructor(x, raideur = 9, amorti = 1) { this.x = this.but = x; this.v = 0; this.r = raideur; this.a = amorti; }
  pas(dt) {
    if (calme) { this.x = this.but; this.v = 0; return this.x; }
    for (let n = 0; n < 4; n++) {
      const d = dt / 4;
      this.v += (-this.r * this.r * (this.x - this.but) - 2 * this.a * this.r * this.v) * d;
      this.x += this.v * d;
    }
    return this.x;
  }
}

// Doigt : suit un glissement et donne sa vitesse au moment de lâcher
function glisser(zone, { debut, bouge, fin, boutons }) {
  let g = null;
  const surMove = e => {
    if (!g || e.pointerId !== g.id) return;
    const dx = e.clientX - g.x0, dy = e.clientY - g.y0;
    if (!g.axe) {
      if (Math.hypot(dx, dy) < 9) return;
      g.axe = Math.abs(dx) > Math.abs(dy) ? 'x' : 'y'; g.x0 = e.clientX; g.y0 = e.clientY;
      g.ok = debut?.(g.axe, g, e) !== false;
      return;
    }
    const dt = Math.max(1, e.timeStamp - g.t);
    g.vx = g.vx * .4 + (e.clientX - g.x) / dt * 600; g.vy = g.vy * .4 + (e.clientY - g.y) / dt * 600;
    g.x = e.clientX; g.y = e.clientY; g.t = e.timeStamp;
    if (g.ok) bouge?.(g.axe, dx, dy, g);
  };
  const surFin = e => {
    if (!g || e.pointerId !== g.id) return;
    removeEventListener('pointermove', surMove); removeEventListener('pointerup', surFin); removeEventListener('pointercancel', surFin);
    const h = g; g = null;
    if (!h.axe) return;
    if (h.ok) { const stop = c => { c.stopPropagation(); c.preventDefault(); }; zone.addEventListener('click', stop, { capture: true, once: true }); setTimeout(() => zone.removeEventListener('click', stop, true), 60); }
    if (e.timeStamp - h.t > 90) h.vx = h.vy = 0;
    if (h.ok) fin?.(h.axe, e.clientX - h.x0, e.clientY - h.y0, h);
  };
  zone.addEventListener('pointerdown', e => {
    if (g || e.button || e.target.closest(boutons ? 'input,a' : 'button,input,a,.defile')) return;
    g = { id: e.pointerId, x0: e.clientX, y0: e.clientY, x: e.clientX, y: e.clientY, t: e.timeStamp, vx: 0, vy: 0 };
    addEventListener('pointermove', surMove); addEventListener('pointerup', surFin); addEventListener('pointercancel', surFin);
  });
}

const COURBE = 'cubic-bezier(.22,1,.36,1)', UNITE = 400, ECART = 60, VIF = 15, POSE = 10.5;
const TONS = [['#0A47C2', '#fff'], ['#BBD5F6'], ['#DDE9F7'], ['#7DB0EE'], ['#CFE0F4'], ['#A3C6F2'], ['#6AA2EA'], ['#E3ECF7']];
const ENCRE = '#0C1B3A', FOND = '#F3F6FA', scene = $('scene');
let W, H;                                // taille de l'écran, voir mesurerEcran()
const lerp = (a, b, t) => a + (b - a) * t;
// Part d'ouverture déjà prise par les fenêtres situées avant i, quand la loupe est en p
const avantMoi = (i, p) => { const k = Math.floor(p), t = p - k; return i <= k ? 0 : i === k + 1 ? 1 - t : 1; };
const ouverture = (i, p) => Math.max(0, 1 - Math.abs(i - p));

// Une ligne de texte qui monte dans son propre cadre
const ligne = (tag, classe, texte) => el(tag, 'masque ' + classe, [el('span', '', texte)]);
function lever(zone) { zone.querySelectorAll('.masque > span').forEach((s, i) => s.animate([{ transform: 'translateY(108%)' }, { transform: 'none' }], { duration: calme ? 1 : UNITE, delay: calme ? 0 : i * ECART, easing: COURBE, fill: 'backwards' })); }
function caler(p, bw, bh) { const k = Math.min(bw / p.w, bh / p.h); return { w: p.w * k, h: p.h * k }; }


/* --------------------------------------------------------------------------
   3. LE CATALOGUE, PRÉPARÉ À PARTIR DE data.js
   -------------------------------------------------------------------------- */
const LIEN_RESINES = 'https://www.shining3ddental.com/fr/materiaux/resines-shining-dent';
const KIT_IPG = { nom: 'Kit IPG', ref: 'Selon la marque', description: 'Kit de scanbodies.', image: 'assets/kit-ipg.png' };
const IPG = COMPATIBILITES_IPG.map(([marque, kit]) => [marque, kit, REFS_KITS[kit] || 'À confirmer', REFS_VIS[kit] || 'À confirmer']);

const FAMILLES = SECTIONS.map(({ nom }) => {
  const produits = nom === 'Résines' ? RESINES : nom === 'Kits IPG' ? [KIT_IPG, ...ACCESSOIRES_IPG] : PRODUITS.filter(p => p.section === nom);
  const mot = nom === 'Kits IPG' ? 'marque' : nom === 'Résines' ? 'résine' : 'produit';
  const nombre = nom === 'Kits IPG' ? IPG.length : produits.length;
  return { nom, produits, compte: nombre + ' ' + mot + (nombre > 1 ? 's' : '') };
});
const IDIPG = FAMILLES.findIndex(f => f.nom === 'Kits IPG');

// Taille réelle de chaque photo, connue une fois chargée (null si la photo manque)
const tailles = new Map();
const mesurer = p => {
  if (!tailles.has(p)) tailles.set(p, new Promise(ok => {
    if (!p.image) return ok(null);
    const i = new Image();
    i.onload = () => ok({ w: i.naturalWidth, h: i.naturalHeight });
    i.onerror = () => { tailles.delete(p); ok(null); };
    i.src = p.image;
  }));
  return tailles.get(p);
};


/* --------------------------------------------------------------------------
   4. ACCUEIL : HUIT FENÊTRES, UNE LOUPE
   -------------------------------------------------------------------------- */
const champ = el('input', '', null, { type: 'search', placeholder: 'Produit, référence ou marque', 'aria-label': 'Rechercher', autocomplete: 'off', enterkeyhint: 'search' });
const accueil = el('div', 'accueil', [el('header', '', [el('img', '', null, { src: 'icons/icon-192.png', alt: '', width: 44, height: 44 }), el('h1', '', 'Shining Hub'), champ])]);
const liste = el('nav', 'liste', null, { 'aria-label': 'Familles' }), trouves = el('div', 'trouves defile', null, { 'aria-live': 'polite' });
accueil.append(liste, trouves); scene.append(accueil);
const HAUT = 138, JEU = 4;
let DISPO, FENTE, GRAND, TOTAL;
function mesurerEcran() {
  W = scene.clientWidth; H = scene.clientHeight;
  DISPO = H - HAUT - Math.max(12, parseFloat(getComputedStyle(scene).paddingBottom));
  FENTE = Math.max(44, Math.min(54, (DISPO - 7 * JEU - 236) / 7));
  GRAND = Math.max(190, DISPO - 7 * (FENTE + JEU));
  TOTAL = 7 * (FENTE + JEU) + GRAND;
}
mesurerEcran();
const loupe = new Ressort(calme ? 0 : 7, 4.2), plan = new Ressort(0, POSE), glisse = new Ressort(0, VIF), fiche = new Ressort(0, POSE), ombre = new Ressort(0, 8);
const couverture = FAMILLES.map(() => 0);
const fenetres = FAMILLES.map((f, i) => {
  const b = el('button', 'fen', [el('img', '', null, { alt: '', draggable: 'false' }), el('b', '', f.nom), el('small', '', f.compte)], { type: 'button' });
  b.style.background = TONS[i][0]; b.style.color = TONS[i][1] || ENCRE;
  b.addEventListener('click', () => { if (Math.round(loupe.but) === i) entrer(i); else viserLoupe(i); });
  b.addEventListener('focus', () => b.matches(':focus-visible') && viserLoupe(i)); liste.append(b); return b;
});
async function habiller(i) {
  const p = FAMILLES[i].produits[couverture[i]], m = fenetres[i].firstChild, vraie = await mesurer(p);
  if (p !== FAMILLES[i].produits[couverture[i]]) return;
  m.hidden = !vraie; if (!vraie) return;
  const t = caler(vraie, W * .44, GRAND - 40); m.src = p.image;
  Object.assign(m.style, { width: t.w + 'px', height: t.h + 'px', marginLeft: -t.w / 2 + 'px', marginTop: -t.h / 2 + 'px' });
}
function viserLoupe(i) { loupe.r = 11; loupe.but = borne(i, 0, 7); }
let tientLoupe = false;
glisser(liste, { boutons: true,
  debut(axe, g) { if (axe !== 'y') return false; tientLoupe = true; g.p0 = loupe.x; loupe.r = VIF; return true; },
  bouge(axe, dx, dy, g) { const avant = Math.round(loupe.x); loupe.x = loupe.but = borne(g.p0 + dy / (DISPO / 9), 0, 7); loupe.v = 0; if (Math.round(loupe.x) !== avant) navigator.vibrate?.(DUREE_VIBRATION); },
  fin(axe, dx, dy, g) { tientLoupe = false; loupe.r = 11; loupe.but = borne(Math.round(loupe.x + g.vy * .12 / (DISPO / 9)), 0, 7); }
});
const hautFen = (i, p) => HAUT + i * (FENTE + JEU) + avantMoi(i, p) * (GRAND - FENTE) - Math.max(0, TOTAL - DISPO) * p / 7;


/* --------------------------------------------------------------------------
   5. RECHERCHE GÉNÉRALE
   -------------------------------------------------------------------------- */
const INDEX = [
  ...FAMILLES.flatMap((f, i) => f.produits.map((p, n) => ({ titre: p.nom, detail: p.teintes ? 'Références par teinte' : p.ref, famille: i, image: p.image, ouvrir: () => entrer(i, n), texte: [p.nom, p.ref, ...Object.values(p.teintes || {}), p.usage, f.nom, p.description].join(' ') }))),
  ...IPG.map((l, n) => ({ titre: l[0], detail: 'Kit ' + l[1] + ', ' + l[2], famille: IDIPG, ouvrir: () => entrer(IDIPG, 0, n), texte: l.join(' ') }))
];
champ.addEventListener('input', () => {
  const q = champ.value.trim();
  accueil.classList.toggle('cherche', !!q); if (!q) return;
  const trouve = INDEX.map(e => ({ ...e, points: score(e.texte, q) && score(e.texte, q) + (normaliser(e.titre).startsWith(normaliser(q)) ? 50 : 0) }))
    .filter(e => e.points > 0).sort((a, b) => b.points - a.points || a.titre.localeCompare(b.titre, 'fr')).slice(0, 30);
  trouves.replaceChildren(...(trouve.length ? trouve.map(e => {
    const b = el('button', 'res', [el('i', '', e.image ? [el('img', '', null, { src: e.image, alt: '' })] : e.titre[0]), el('span', '', [el('b', '', e.titre), el('small', '', e.detail)])], { type: 'button' });
    b.firstChild.style.background = TONS[e.famille][0]; b.firstChild.style.color = TONS[e.famille][1] || ENCRE; b.onclick = e.ouvrir; return b;
  }) : [el('p', '', 'Aucun résultat. Essaie une partie du nom ou de la référence.')]));
  trouves.scrollTop = 0;
});
addEventListener('keydown', e => { if ((e.ctrlKey || e.metaKey) && e.key.toLowerCase() === 'k' && vue.inert) { e.preventDefault(); champ.select(); } });


/* --------------------------------------------------------------------------
   6. UNE FAMILLE : LA FENÊTRE CHOISIE OCCUPE TOUT L’ÉCRAN
   -------------------------------------------------------------------------- */
const vue = el('section', 'plan'), pages = el('div', 'pages'), legende = el('div', 'legende'), feuille = el('div', 'feuille', null, { role: 'dialog', 'aria-label': 'Fiche produit' });
const retour = el('button', 'retour', 'Familles', { type: 'button' }), rang = el('p', 'rang'), filtres = el('div', 'filtres defile');
const regle = el('input', 'regle', null, { type: 'range', min: 0, step: .01, 'aria-label': 'Parcourir les produits' });
vue.append(pages, filtres, legende, regle, retour, rang, feuille); scene.append(vue); vue.inert = feuille.inert = true;
let fam = 0, P = [], idx = 0, cadre, feuilles = [], tient = false, marques = null, depart = null;
const ipg = () => !!marques;              // vrai quand la liste des marques est affichée

function paginer(produits, debut) {
  P = produits; idx = debut; glisse.x = glisse.but = ombre.x = debut; glisse.v = 0;
  const haut = filtres.childElementCount ? 124 : 72, bas = H - legende.offsetTop + 8;
  cadre = { x: W / 2, y: haut + Math.max(120, H - haut - bas) / 2, h: Math.max(120, H - haut - bas) };
  feuilles = P.map((p, i) => {
    const sol = el('i', 'sol'), img = el('img', '', null, { alt: p.nom, draggable: 'false' }), page = el('div', 'page', [el('div', 'halo'), sol, img]), feuille = { page, img, sol }, ici = cadre;
    img.hidden = sol.hidden = true;
    mesurer(p).then(vraie => {
      if (!vraie) { page.append(Object.assign(el('p', 'sans-photo', 'Photo à venir'), { style: 'top:' + (ici.y - 12) + 'px' })); return; }
      const t = caler(vraie, W * .8, ici.h - 26); img.src = p.image; img.hidden = sol.hidden = false;
      Object.assign(img.style, { width: t.w + 'px', height: t.h + 'px', left: ici.x - t.w / 2 + 'px', top: ici.y - t.h / 2 + 'px' });
      Object.assign(sol.style, { width: t.w * .9 + 'px', left: ici.x - t.w * .45 + 'px', top: ici.y + t.h / 2 - 13 + 'px' });
      feuille.t = t; feuille.reduit = caler(vraie, W * .44, GRAND - 40).w / t.w;
    });
    page.firstChild.style.top = cadre.y - W * .6 + 'px';
    page.style.background = i % 2 ? `color-mix(in srgb, ${TONS[fam][0]} 86%, #fff)` : TONS[fam][0];
    return feuille;
  });
  pages.replaceChildren(...feuilles.map(f => f.page)); regle.max = P.length - 1; regle.hidden = P.length < 2 || ipg(); regle.style.setProperty('--n', P.length - 1);
}
function legender() {
  const p = P[idx]; rang.textContent = P.length > 1 ? `${idx + 1} sur ${P.length}` : ''; regle.setAttribute('aria-valuetext', p.nom);
  if (ipg()) return;
  const b = el('button', 'voir', 'Ouvrir la fiche', { type: 'button' }); b.onclick = () => ouvrirFiche(); const plein = document.activeElement?.classList.contains('voir');
  legende.replaceChildren(ligne('h2', '', p.nom), ligne('p', 'desc', p.description), ligne('p', 'numero', p.teintes ? 'Références par teinte dans la fiche' : referenceConnue(p.ref) ? 'Réf. ' + p.ref : 'Référence ' + p.ref.toLowerCase()), b); if (plein) b.focus({ preventScroll: true }); lever(legende);
}
function couvrirBarre(ton) { document.querySelector('meta[name=theme-color]').content = ton; }
// Les filtres du haut : indications des résines, ou parties du kit IPG
function poserFiltres(choix, actif) {
  filtres.replaceChildren(...choix.map(([nom, action], k) => {
    const b = el('button', '', nom, { type: 'button', 'aria-pressed': k === actif });
    b.onclick = () => {
      [...filtres.children].forEach(x => x.setAttribute('aria-pressed', x === b)); action();
      feuilles[0].img.animate([{ clipPath: 'inset(50% 0)' }, { clipPath: 'inset(0)' }], { duration: calme ? 1 : UNITE, easing: COURBE });
    };
    return b;
  }));
}
function montrerMarques(initiale) { vue.classList.add('ipg'); marques = loupeMarques(legende, initiale); paginer([KIT_IPG], 0); rang.textContent = ''; }
function montrerProduits(produits, n) { vue.classList.remove('ipg'); marques = null; P = produits; idx = n; legender(); paginer(produits, n); }
function entrer(i, n = couverture[i], marque) {
  if (!vue.inert) return;
  fam = i; couverture[i] = n; habiller(i); champ.blur();
  if (Math.abs(loupe.x - i) > .5) loupe.x = i;
  loupe.but = i; loupe.v = 0;
  const f = FAMILLES[i], usages = [...new Set(f.produits.map(p => p.usage).filter(Boolean))];
  vue.style.color = TONS[i][1] || ENCRE; vue.style.setProperty('--ton', TONS[i][0]); vue.style.setProperty('--contre', TONS[i][1] ? ENCRE : '#fff'); vue.style.setProperty('--encre', TONS[i][1] || ENCRE);
  if (i === IDIPG) {
    poserFiltres([['Kit par marque', () => montrerMarques()], ...ACCESSOIRES_IPG.map(a => [a.nom, () => montrerProduits([a], 0)])], n);
    n ? montrerProduits([f.produits[n]], 0) : montrerMarques(marque);
  } else {
    poserFiltres(usages.length ? [['Toutes', () => montrerProduits(f.produits, 0)], ...usages.map(u => [u, () => montrerProduits(f.produits.filter(p => p.usage === u), 0)])] : [], 0);
    montrerProduits(f.produits, n);
  }
  filtres.scrollLeft = i === IDIPG && n ? 999 : 0;
  depart = { y: hautFen(i, i), h: GRAND }; vue.inert = false; accueil.inert = true; plan.but = 1; couvrirBarre(TONS[i][0]);
  setTimeout(() => retour.focus({ preventScroll: true }), 60);
}
function sortir() { if (vue.inert || !plan.but) return; couverture[fam] = FAMILLES[fam].produits.indexOf(P[idx]); habiller(fam); if (champ.value) { champ.value = ''; accueil.classList.remove('cherche'); } fiche.but = 0; plan.but = 0; vue.inert = true; accueil.inert = false; couvrirBarre(FOND); fenetres[fam].focus({ preventScroll: true }); }
retour.onclick = sortir;
function ouvrirFiche() {
  const fermer = el('button', 'fermer', 'Fermer', { type: 'button' }); fermer.onclick = fermerFiche;
  feuille.replaceChildren(el('div', 'poignee', [fermer]), el('div', 'corps defile', contenuFiche(P[idx]))); feuille.inert = false; fiche.but = 1; fermer.focus({ preventScroll: true });
}
function fermerFiche() { fiche.but = 0; feuille.inert = true; legende.querySelector('.voir')?.focus({ preventScroll: true }); }
function aller(n) { glisse.but = borne(n, 0, P.length - 1); }
regle.addEventListener('input', () => { glisse.but = +regle.value; tient = true; }); regle.addEventListener('change', () => { tient = false; aller(Math.round(regle.value)); });
regle.addEventListener('keydown', e => { const d = { ArrowRight: 1, ArrowUp: 1, ArrowLeft: -1, ArrowDown: -1 }[e.key]; if (d) { e.preventDefault(); aller(Math.round(glisse.but) + d); } });
glisser(vue, {
  debut(axe, g, e) { if (axe === 'x' && (fiche.but || P.length < 2)) return false; if (axe === 'y' && marques?.zone.contains(e.target)) return false; g.x1 = glisse.x; tient = axe; return true; },
  bouge(axe, dx, dy, g) {
    if (axe === 'x') { let v = g.x1 - dx / W; const m = P.length - 1; if (v < 0) v *= .3; if (v > m) v = m + (v - m) * .3; glisse.x = glisse.but = v; glisse.v = 0; }
    else if (fiche.but) fiche.x = borne(1 - dy / (H * .6), 0, 1); else plan.x = dy > 0 ? 1 - borne(dy / (H * 1.1)) : 1;
  },
  fin(axe, dx, dy, g) {
    tient = false;
    if (axe === 'x') { glisse.v = -g.vx / W; aller(Math.round(borne(glisse.x - g.vx * .22 / W, Math.round(g.x1) - 1, Math.round(g.x1) + 1))); return; }
    const j = dy + g.vy * .2; if (fiche.but) { if (j > H * .2) fermerFiche(); } else if (j > H * .2) sortir(); else if (j < -50 && !ipg()) ouvrirFiche();
  }
});
addEventListener('keydown', e => { if (e.key === 'Escape') fiche.but ? fermerFiche() : sortir(); if (!vue.inert && !fiche.but && !ipg() && !e.target.matches('input')) { const d = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (d) aller(Math.round(glisse.but) + d); } });


/* --------------------------------------------------------------------------
   7. KITS IPG : LA MÊME LOUPE, SUR LES MARQUES D’IMPLANT
   -------------------------------------------------------------------------- */
function loupeMarques(hote, initiale = 0) {
  const B = 46, G = 168, cherche = el('input', '', null, { type: 'search', placeholder: 'Marque d’implant', 'aria-label': 'Marque d’implant', autocomplete: 'off', enterkeyhint: 'search' });
  const zone = el('div', 'marques', null, { role: 'listbox', 'aria-label': 'Marques d’implant', tabindex: '0' }); hote.replaceChildren(cherche, zone);
  const plaque = ref => referenceConnue(ref) ? el('button', '', ref, { type: 'button', 'data-copier': ref, 'aria-label': 'Copier la référence ' + ref }) : ref;
  const pos = new Ressort(initiale, 11), vus = new Map(); let L = IPG, tenu = false;
  if (!calme && !initiale) pos.x = Math.min(6, IPG.length);
  const creer = i => { const [m, k, rk, rv] = L[i], e = el('div', 'marque', [el('b', '', m), el('dl', '', [el('div', '', [el('dt', '', 'Kit ' + k), el('dd', '', [plaque(rk)])]), el('div', '', [el('dt', '', '9 vis détachables'), el('dd', '', [plaque(rv)])])]), el('small', '', 'À vérifier auprès du fabricant.')], { role: 'option' }); e.addEventListener('click', c => { const b = c.target.closest('[data-copier]'); if (b && e.getAttribute('aria-selected') === 'true') copier(b.dataset.copier); else pos.but = i; }); zone.append(e); return e; };
  const vider = () => { vus.forEach(e => e.remove()); vus.clear(); zone.querySelector('p')?.remove(); };
  cherche.addEventListener('input', () => { const q = cherche.value.trim(), note = l => score(l.join(' '), q) && score(l.join(' '), q) + (normaliser(l[0]).startsWith(normaliser(q)) ? 50 : 0); L = q ? IPG.map(l => [note(l), l]).filter(x => x[0] > 0).sort((a, b) => b[0] - a[0]).map(x => x[1]) : IPG; vider(); pos.x = Math.min(2, Math.max(0, L.length - 1)); pos.but = 0; if (!L.length) zone.append(el('p', '', 'Aucune marque trouvée. Essaie les premières lettres.')); });
  zone.addEventListener('keydown', e => { const d = { ArrowDown: 1, ArrowUp: -1 }[e.key]; if (d) { e.preventDefault(); pos.but = borne(Math.round(pos.but) + d, 0, L.length - 1); } });
  zone.addEventListener('wheel', e => { pos.but = borne(pos.but + Math.sign(e.deltaY), 0, L.length - 1); }, { passive: true });
  glisser(zone, { boutons: true, debut(axe, g) { if (axe !== 'y') return false; tenu = true; g.p0 = pos.x; return true; }, bouge(axe, dx, dy, g) { pos.x = pos.but = borne(g.p0 - dy / 62, -.3, L.length - .7); pos.v = 0; }, fin(axe, dx, dy, g) { tenu = false; pos.r = Math.abs(g.vy) > 900 ? 4.5 : 11; pos.v = -g.vy / 62; pos.but = borne(Math.round(pos.x - g.vy * .45 / 62), 0, L.length - 1); } });
  return { zone, image(dt) {
    if (!tenu) pos.pas(dt); const h = zone.clientHeight, p = borne(pos.x, 0, Math.max(0, L.length - 1)), de = Math.max(0, Math.floor(p) - 3), a = Math.min(L.length - 1, Math.ceil(p + h / B));
    vus.forEach((e, i) => { if (i < de || i > a) { e.remove(); vus.delete(i); } });
    for (let i = de; i <= a; i++) { let e = vus.get(i); if (!e) vus.set(i, e = creer(i)); const o = ouverture(i, p); e.style.transform = `translate3d(0,${(i - p) * (B + 3) + avantMoi(i, p) * (G - B) + Math.min(p, 1) * (B + 3)}px,0)`; e.style.height = lerp(B, G, o) + 'px'; e.style.setProperty('--o', o.toFixed(3)); if (e.getAttribute('aria-selected') !== String(o > .5)) { e.setAttribute('aria-selected', o > .5); e.querySelectorAll('button').forEach(b => { b.tabIndex = o > .5 ? 0 : -1; }); } }
  } };
}


/* --------------------------------------------------------------------------
   8. FICHE PRODUIT
   -------------------------------------------------------------------------- */
const MENTION = 'Catalogue indicatif. Vérifiez les références, les résines homologuées et les compatibilités auprès du fabricant.';
function boutonRef(ref, libelle = 'Référence') {
  const b = el('button', 'ref', [el('span', '', libelle), el('b', '', ref)], { type: 'button' });
  if (referenceConnue(ref)) { b.setAttribute('aria-label', 'Copier, ' + libelle + ' ' + ref); b.onclick = () => copier(ref); } else b.disabled = true;
  return b;
}
function contenuFiche(p) {
  const im = FICHES_IMPRIMANTES[p.nom], de = DESCRIPTIFS[p.nom], po = DIMENSIONS_POST[p.nom], resine = RESINES.includes(p);
  const infos = im ? [
    ['Applications', im.applications.join('\n')], ['Dimensions machine', im.dimensions], ['Poids', im.poids], ['Plateau / volume utile', im.plateau], ['Technologie', im.technologie], ['Précision', im.precision],
    ['Épaisseur de couche', im.couches], ['Équipements', im.fonctions], ['Résines', im.resines], ['À savoir', 'Vérifiez le profil machine/résine et le protocole fabricant.']
  ] : resine ? [['Utilisation', p.usage || 'Selon indication'], ['À savoir', 'Valider la compatibilité machine/résine et le post-traitement.']]
    : [['Applications', de?.applications], ['À savoir', de?.aSavoir], ['Dimensions (L × P × H)', po?.dimensions], ['Poids', po?.poids], ['Encombrement', po?.complement]];
  const lien = p.lien || im?.doc || de?.lien || (resine && LIEN_RESINES);
  return [
    el('h2', '', p.nom), el('p', 'desc', im?.description || de?.description || p.description),
    ...(p.teintes ? Object.entries(p.teintes).map(([teinte, ref]) => boutonRef(ref, 'Teinte ' + teinte)) : [boutonRef(p.ref)]),
    ...infos.filter(([, v]) => v).map(([t, v]) => el('section', '', [el('h3', '', t), el('p', '', v)])),
    ...(p.section === 'MetiSmile' ? MODULES_METISMILE.map(m => el('details', '', [el('summary', '', m.titre), el('p', '', m.introduction), el('p', '', m.description), el('ul', '', m.points.map(x => el('li', '', x))), el('p', '', 'Intérêt clinique : ' + m.interet)])) : []),
    lien && el('a', 'lien', 'Site du fabricant', { href: lien, target: '_blank', rel: 'noopener noreferrer' }), el('p', 'mention', MENTION)
  ].filter(Boolean);
}


/* --------------------------------------------------------------------------
   9. DESSIN DE CHAQUE IMAGE
   -------------------------------------------------------------------------- */
let avant = performance.now();
requestAnimationFrame(function image(t) {
  const dt = Math.min(.034, Math.max(0, (t - avant) / 1000)); avant = t; requestAnimationFrame(image); if (!dt) return;
  if (!tientLoupe) loupe.pas(dt); if (tient !== 'y') { plan.pas(dt); fiche.pas(dt); } if (tient !== 'x') glisse.pas(dt); ombre.but = glisse.x; ombre.pas(dt);
  const o = borne(plan.x);
  if (o < .999) fenetres.forEach((b, i) => {
    const a = ouverture(i, loupe.x), h = lerp(FENTE, GRAND, a); b.style.transform = `translate3d(0,${hautFen(i, loupe.x) + (i - fam) * 26 * o}px,0)`; b.style.height = h + 'px';
    const n = b.children[1], s = lerp(18 / 26, W < 350 ? .85 : 1, a); n.style.transform = `translate3d(0,${lerp((FENTE - 32) / 2, GRAND - 78, a)}px,0) scale(${s})`; b.children[2].style.transform = `translate3d(0,${lerp((FENTE - 20) / 2, GRAND - 38, a)}px,0)`; b.children[2].style.opacity = borne(a * 3 - 2);
    b.style.visibility = i === fam && o > .004 ? 'hidden' : 'visible';
  });
  vue.style.visibility = o > .004 ? 'visible' : 'hidden'; if (o <= .004) return;
  vue.style.clipPath = o > .999 ? 'none' : `inset(${depart.y * (1 - o)}px ${10 * (1 - o)}px ${(H - depart.y - depart.h) * (1 - o)}px ${10 * (1 - o)}px round ${lerp(20, 0, o)}px)`;
  const f = borne(fiche.x), proche = borne(Math.round(glisse.x), 0, P.length - 1);
  if (proche !== idx) { idx = proche; legender(); }
  if (tient !== true) regle.value = glisse.x; regle.style.setProperty('--p', P.length > 1 ? borne(glisse.x / (P.length - 1)) : 0);
  feuilles.forEach(({ page, img, sol, t, reduit }, i) => {
    const d = i - glisse.x; page.style.visibility = Math.abs(d) < 1 ? 'inherit' : 'hidden'; if (Math.abs(d) >= 1) return;
    page.style.transform = `translate3d(${d * W}px,0,0)`; if (!t) return;
    // Le produit bouge moins que son cadre : on ouvre une fenêtre sur lui
    const x = lerp(W * .745 - cadre.x, 0, o) - d * W * .5, y = lerp(depart.y + GRAND / 2 - cadre.y, 0, o) - f * (cadre.y - Math.max(110, H * .17)), s = lerp(reduit, 1, o) * (1 - f * .42);
    img.style.transform = `translate3d(${x}px,${y}px,0) scale(${s})`;
    sol.style.transform = `translate3d(${x + (glisse.x - ombre.x) * 46}px,${y - t.h / 2 * (1 - s)}px,0) scale(${s})`; sol.style.opacity = o;
  });
  const v = borne(o * 2 - 1); legende.style.opacity = regle.style.opacity = rang.style.opacity = filtres.style.opacity = v * (1 - f); retour.style.opacity = v * (1 - f);
  legende.style.transform = `translate3d(0,${(1 - o) * 40}px,0)`; feuille.style.transform = `translate3d(0,${(1 - f) * 101}%,0)`; feuille.style.visibility = f > .002 ? 'visible' : 'hidden';
  marques?.image(dt);
});


/* --------------------------------------------------------------------------
   10. VIBRATION À CHAQUE TOUCHER
   -------------------------------------------------------------------------- */
// Durée sur Android, en millisecondes (en dessous de 20, beaucoup de téléphones ne la font pas sentir)
const DUREE_VIBRATION = 20;

// Vrai sur iPhone / iPad : Safari ne connaît pas navigator.vibrate,
// mais son interrupteur natif (<input type="checkbox" switch>) donne un petit retour tactile.
const vibrationIPhone = !navigator.vibrate
  && navigator.maxTouchPoints > 0
  && 'switch' in HTMLInputElement.prototype;

// Un interrupteur invisible par fenêtre : une fenêtre ouverte bloque ce qui est derrière elle
const vibreurs = new Map();
function vibreurDe(element) {
  const parent = element.closest('dialog') || document.body;
  if (!vibreurs.has(parent)) {
    const vibreur = document.createElement('input');
    vibreur.type = 'checkbox';
    vibreur.setAttribute('switch', '');
    vibreur.id = 'vibreur' + vibreurs.size;
    vibreur.className = 'vibreur';
    vibreur.tabIndex = -1;
    vibreur.setAttribute('aria-hidden', 'true');
    vibreur.addEventListener('click', event => event.stopPropagation());   // l'app ne le voit pas
    vibreurs.set(parent, vibreur);
  }
  const vibreur = vibreurs.get(parent);
  if (vibreur.parentNode !== parent) parent.append(vibreur);
  return vibreur;
}

// Couvre un bouton d'une étiquette invisible. Le doigt touche l'étiquette, qui bascule
// l'interrupteur (c'est lui qui vibre), puis le vrai clic du bouton part juste après.
// (Depuis iOS 26.5, seul un vrai appui du doigt fait vibrer, pas un clic lancé par le code.)
function couvrirBouton(bouton) {
  const vibreur = vibreurDe(bouton);
  if (bouton.querySelector(':scope > .zone-vibration')) return;

  const zone = document.createElement('label');
  zone.className = 'zone-vibration';
  zone.htmlFor = vibreur.id;
  zone.setAttribute('aria-hidden', 'true');
  zone.addEventListener('click', event => {
    event.stopPropagation();
    if (bouton.disabled) event.preventDefault();
    else setTimeout(() => bouton.click(), 0);
  });

  if (getComputedStyle(bouton).position === 'static') bouton.classList.add('bouton-vibrant');
  bouton.append(zone);
}

function brancherVibration() {
  // Android : une vibration à chaque clic sur un élément actif
  if (navigator.vibrate) {
    document.addEventListener('click', event => {
      if (event.target.closest('button, a, label')) navigator.vibrate(DUREE_VIBRATION);
    }, true);
    return;
  }
  if (!vibrationIPhone) return;

  // iPhone : tous les boutons, y compris ceux que l'app crée ou modifie ensuite
  const couvrirTout = () => document.querySelectorAll('button').forEach(couvrirBouton);
  couvrirTout();
  new MutationObserver(couvrirTout).observe(document.body, { childList: true, subtree: true });
}


/* --------------------------------------------------------------------------
   11. FENÊTRE D’INSTALLATION (écran d’accueil du smartphone)
   -------------------------------------------------------------------------- */
// Événement fourni par Chrome (Android) pour proposer l'installation directe
let demandeInstallation = null;

// iPhone / iPad ? (les iPad récents se présentent comme un Mac tactile)
function estIOS() {
  return /iphone|ipad|ipod/i.test(navigator.userAgent)
    || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
}

// Téléphone ou tablette ?
function estMobile() {
  return estIOS() || /android|mobile/i.test(navigator.userAgent);
}

// Vrai si l'app est déjà ouverte depuis l'écran d'accueil (mode application)
function dejaInstallee() {
  return window.matchMedia('(display-mode: standalone)').matches
    || navigator.standalone === true;
}

// Affiche la fenêtre si c'est utile
function proposerInstallation() {
  if (!estMobile() || dejaInstallee()) return;
  if (lireMemoire('popup-installation') === 'masquee') return;

  // On montre uniquement les étapes du bon téléphone
  $('etapesIOS').hidden = !estIOS();
  $('etapesAndroid').hidden = estIOS();

  const fenetreInstallation = $('installation');
  if (typeof fenetreInstallation.showModal === 'function') fenetreInstallation.showModal();
  else fenetreInstallation.setAttribute('open', '');
}

// Ferme la fenêtre et retient le choix de la case à cocher
function fermerInstallation() {
  if ($('nePlusAfficher').checked) ecrireMemoire('popup-installation', 'masquee');

  const fenetreInstallation = $('installation');
  if (typeof fenetreInstallation.close === 'function') fenetreInstallation.close();
  else fenetreInstallation.removeAttribute('open');
}

function brancherInstallation() {
  // Chrome (Android) prévient quand l'installation directe est possible
  window.addEventListener('beforeinstallprompt', event => {
    event.preventDefault();               // on garde la demande pour notre bouton
    demandeInstallation = event;
    $('installerMaintenant').hidden = false;
  });

  // Bouton « Installer maintenant » : ouvre la fenêtre d'installation de Chrome
  $('installerMaintenant').addEventListener('click', async () => {
    if (!demandeInstallation) return;
    demandeInstallation.prompt();
    const choix = await demandeInstallation.userChoice;
    demandeInstallation = null;
    $('installerMaintenant').hidden = true;
    if (choix.outcome === 'accepted') {
      ecrireMemoire('popup-installation', 'masquee');
      fermerInstallation();
    }
  });

  // Une fois installée, on ne propose plus la fenêtre
  window.addEventListener('appinstalled', () => ecrireMemoire('popup-installation', 'masquee'));

  // Bouton « J'ai compris », touche Échap, ou toucher le fond autour
  $('fermerInstallation').addEventListener('click', fermerInstallation);
  $('installation').addEventListener('cancel', event => {
    event.preventDefault();
    fermerInstallation();
  });
  $('installation').addEventListener('click', event => {
    if (event.target === $('installation')) fermerInstallation();
  });
}


/* --------------------------------------------------------------------------
   12. DÉMARRAGE + MODE HORS CONNEXION
   -------------------------------------------------------------------------- */
brancherVibration();
brancherInstallation();
FAMILLES.forEach((_, i) => habiller(i));
setTimeout(() => { loupe.but = 0; }, 250);
proposerInstallation();

// Les autres photos sont chargées ensuite : elles sont prêtes, même sans réseau
addEventListener('load', () => setTimeout(() => FAMILLES.forEach(f => f.produits.forEach(mesurer)), 1500));

// Écran tourné ou fenêtre redimensionnée : on recalcule, sans perdre la page ouverte
addEventListener('resize', () => {
  if (scene.clientWidth === W && scene.clientHeight === H) return;
  mesurerEcran(); FAMILLES.forEach((_, i) => habiller(i));
  if (!vue.inert) { depart = { y: hautFen(fam, fam), h: GRAND }; paginer(P, idx); }
});

// Le service worker (sw.js) garde une copie de l'app pour l'ouvrir
// même sans réseau. Il charge toujours la version en ligne en priorité.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => { /* sans effet */ });
  });
}

// Une app laissée ouverte se recharge quand on y revient un autre jour : elle reçoit les nouvelles références
const jourOuverture = new Date().toDateString();
document.addEventListener('visibilitychange', () => {
  if (!document.hidden && new Date().toDateString() !== jourOuverture) location.reload();
});

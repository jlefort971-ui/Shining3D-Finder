'use strict';

/* ==========================================================================
   SHINING HUB — LOGIQUE DE L'APPLICATION (V3)
   --------------------------------------------------------------------------
   Ce fichier lit les données de data.js et construit l'affichage.
   Tous les éléments sont créés avec la fonction creer() : le texte est
   toujours inséré tel quel, sans risque de casser la page.

   Sommaire
     1.  Réglages
     2.  État de l'application (ce qui est sélectionné)
     3.  Petits outils (raccourcis, mémoire, recherche tolérante)
     4.  Icônes SVG
     5.  Rail d'icônes (navigation)
     6.  Morceaux d'affichage réutilisables (référence, photo, carte)
     7.  Affichage des sections
     8.  Fenêtre de fiche technique
     8 bis. Photo en grand
     9.  Copier une référence
     10. Recherche globale (Ctrl + K)
     11. Clics et saisie
     11 bis. Vibration à chaque toucher
     12. Fenêtre d'installation (écran d'accueil du smartphone)
     13. Démarrage + mode hors connexion
   ========================================================================== */


/* --------------------------------------------------------------------------
   1. RÉGLAGES
   -------------------------------------------------------------------------- */

// Libellés courts affichés sous les icônes du rail (place limitée).
// Le nom complet reste visible au survol et dans le titre de la page.
const LIBELLES_COURTS = {
  'Caméras IOS': 'Caméras',
  'Impression 3D': 'Impr. 3D',
  'Scanners labo': 'Labo',
  'Post-traitement': 'Post-trait.'
};

// Écran affiché à l'ouverture : le Catalogue (liste des sections)
const CATALOGUE = null;

// Nombre maximum de résultats dans la recherche globale
const MAX_RESULTATS = 30;


/* --------------------------------------------------------------------------
   2. ÉTAT DE L'APPLICATION
   -------------------------------------------------------------------------- */

// Section affichée (CATALOGUE = l'écran d'accueil qui liste toutes les sections).
// L'app s'ouvre toujours sur le Catalogue.
let sectionActive = CATALOGUE;

// Texte tapé dans la recherche des kits IPG
let recherche = '';

// Indications sélectionnées dans la section Résines
const usagesCoches = new Set();

// Module MetiSmile ouvert (0, 1 ou 2)
let moduleActif = 0;

// Résultats et ligne sélectionnée dans la recherche globale
let resultatsPalette = [];
let indexPalette = 0;


/* --------------------------------------------------------------------------
   3. PETITS OUTILS
   -------------------------------------------------------------------------- */

// Raccourci pour trouver un élément de la page par son id
const $ = id => document.getElementById(id);

/**
 * Crée un élément HTML.
 * Exemple : creer('p', { classe: 'note', texte: 'Bonjour' })
 *   classe   : nom(s) de classe CSS
 *   texte    : texte affiché (inséré tel quel, jamais interprété comme du HTML)
 *   attributs: { nom: valeur }
 *   enfants  : liste d'éléments ou de textes à placer dedans
 */
function creer(balise, options = {}, enfants = []) {
  const element = document.createElement(balise);

  if (options.classe) element.className = options.classe;
  if (options.texte !== undefined) element.textContent = options.texte;

  for (const [nom, valeur] of Object.entries(options.attributs || {})) {
    element.setAttribute(nom, valeur);
  }

  for (const enfant of [].concat(enfants)) {
    if (enfant === null || enfant === undefined || enfant === false) continue;
    element.append(enfant);
  }

  return element;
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

// Retrouve un produit (pour sa photo) quelle que soit sa section
function trouverProduit(nom) {
  return PRODUITS.find(p => p.nom === nom) ||
         RESINES.find(r => r.nom === nom) ||
         ACCESSOIRES_IPG.find(a => a.nom === nom);
}

// Écrit « 1 produit » ou « 12 produits »
function compter(nombre, singulier, pluriel) {
  return nombre + ' ' + (nombre > 1 ? pluriel : singulier);
}



/* --------------------------------------------------------------------------
   4. ICÔNES SVG (tracés simples de 24 × 24, style "ligne")
   -------------------------------------------------------------------------- */
const TRACES_ICONES = {
  menu:   '<path d="M4 6h16M4 12h16M4 18h16"/>',
  loupe:  '<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>',
  fermer: '<path d="M6 6l12 12M18 6 6 18"/>',
  copier: '<rect x="9" y="9" width="12" height="12" rx="2"/><path d="M5 15V5a2 2 0 0 1 2-2h10"/>',
  lien:   '<path d="M14 4h6v6M20 4l-9 9M18 14v5a1 1 0 0 1-1 1H5a1 1 0 0 1-1-1V7a1 1 0 0 1 1-1h5"/>',
  partager: '<path d="M12 3v12M8 7l4-4 4 4"/><path d="M6 11H5a1 1 0 0 0-1 1v8a1 1 0 0 0 1 1h14a1 1 0 0 0 1-1v-8a1 1 0 0 0-1-1h-1"/>',
  ajouter:  '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M12 8v8M8 12h8"/>',
  kit:    '<rect x="3" y="7" width="18" height="13" rx="2"/><path d="M8 7V4h8v3M7 12h.01M12 12h.01M17 12h.01M7 16h.01M12 16h.01M17 16h.01"/>',
  chevron: '<path d="m9 5 7 7-7 7"/>',
  retour:  '<path d="m15 5-7 7 7 7"/>',

  // Une icône par section (voir « icone » dans SECTIONS, data.js)
  'cameras': '<g transform="rotate(42 12 12)"><path d="M9.3 9.5h5.4v9.3a2.7 2.7 0 0 1-5.4 0z"/><path d="M10 9.5l.6-6a1.4 1.4 0 0 1 2.8 0l.6 6M12 13v2"/></g>',
  'kits-ipg': '<rect x="3" y="7.5" width="18" height="12.5" rx="2.5"/><path d="M8.5 7.5V6a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v1.5M9.5 11.5h5M10.3 14h3.4M12 11.5v5"/>',
  'cart': '<rect x="4" y="3" width="16" height="9.5" rx="2"/><path d="M12 12.5v5.5M6.5 18.5v-.500h11v.500"/><circle cx="6.5" cy="20" r="1.3"/><circle cx="17.5" cy="20" r="1.3"/>',
  'impression-3d': '<rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M12 3v3.5M9.5 6.5h5L12 9.3zM7.5 17.5h9M9.3 17.5v-4.5h5.4v4.5"/>',
  'post-traitement': '<rect x="4" y="3" width="16" height="18" rx="2.5"/><path d="M4 12h16M7.5 8c1.5-1.6 3-1.6 4.5 0s3 1.6 4.5 0"/><circle cx="12" cy="16.5" r="1.7"/>',
  'resines': '<path d="M9.5 3h5v3.2l2.6 2.3a3 3 0 0 1 .9 2.2v7.8a2.5 2.5 0 0 1-2.5 2.5h-7A2.5 2.5 0 0 1 6 18.5v-7.8a3 3 0 0 1 .9-2.2l2.6-2.3z"/><path d="M12 11.3c1.4 1.6 2.1 2.7 2.1 3.7a2.1 2.1 0 0 1-4.2 0c0-1 .7-2.1 2.1-3.7z"/>',
  'scanners-labo': '<path d="M20 8V5a1 1 0 0 0-1-1H8a4 4 0 0 0-4 4v8a4 4 0 0 0 4 4h12M20 8h-5V4M10.5 15.5h7M14 15.5V20"/>',
  'metismile': '<path d="M4 8V6a2 2 0 0 1 2-2h2M16 4h2a2 2 0 0 1 2 2v2M20 16v2a2 2 0 0 1-2 2h-2M8 20H6a2 2 0 0 1-2-2v-2M9 9.5v.800M15 9.5v.800M8.3 14a4.6 4.6 0 0 0 7.4 0"/>'
};

// Code SVG d'une icône
function codeIcone(nom) {
  return '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" '
    + 'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
    + (TRACES_ICONES[nom] || '')
    + '</svg>';
}

// Crée un <span class="icone"> contenant l'icône demandée
function icone(nom) {
  const span = creer('span', { classe: 'icone' });
  span.innerHTML = codeIcone(nom);   // contenu fixe, défini ci-dessus
  return span;
}

// Remplit les <span data-icone="..."> écrits dans index.html
function remplirIcones() {
  document.querySelectorAll('[data-icone]').forEach(span => {
    span.innerHTML = codeIcone(span.dataset.icone);
  });
}


/* --------------------------------------------------------------------------
   5. RAIL D'ICÔNES (NAVIGATION)
   Le rail est une barre étroite toujours visible : une icône + un libellé
   court par section. Sur ordinateur il est à gauche, sur téléphone en bas
   (la mise en place est gérée par le CSS).
   -------------------------------------------------------------------------- */

// Vrai si le téléphone demande de réduire les animations
const animationsReduites = () => window.matchMedia('(prefers-reduced-motion: reduce)').matches;

// Crée un onglet du rail
function ongletRail(nom, pastille) {
  const bouton = creer('button', {
    classe: 'rail__bouton',
    attributs: { type: 'button', 'aria-label': nom }   // pas de « title » : la bulle du Dock montre déjà le nom
  }, [
    pastille,
    creer('span', { classe: 'rail__libelle', texte: LIBELLES_COURTS[nom] || nom })
  ]);

  return creer('div', { classe: 'rail__onglet', attributs: { 'data-section': nom } }, [bouton]);
}

// Construit le rail une seule fois : un onglet par section de data.js
function construireMenu() {
  const onglets = SECTIONS.map(section => ongletRail(section.nom,
    creer('span', { classe: 'rail__icone' }, [icone(section.icone)])
  ));

  // La bulle de verre qui glisse sous l'onglet actif
  const bulle = creer('span', { classe: 'rail__bulle', attributs: { 'aria-hidden': 'true' } });
  $('menu').replaceChildren(bulle, ...onglets);

  // La bulle suit l'onglet si la taille du rail change (rotation du téléphone)
  new ResizeObserver(() => placerBulle(false)).observe($('menu'));
}

// Pose la bulle sous l'onglet actif, en glissant ou directement
function placerBulle(glisser) {
  const bulle = $('menu').querySelector('.rail__bulle');
  const actif = $('menu').querySelector('[aria-current="page"]')?.parentElement;
  if (bulle) bulle.classList.toggle('rail__bulle--cachee', !actif);   // Catalogue : aucune section active
  if (!bulle || !actif) return;

  bulle.classList.toggle('rail__bulle--glisse', glisser);

  // Effet goutte d'eau : en changeant d'onglet, la goutte s'étire dans le sens
  // du déplacement, puis elle se reforme en arrivant
  const ancienX = parseFloat(bulle.style.getPropertyValue('--x'));
  const nouveauX = actif.offsetLeft;
  if (glisser && !isNaN(ancienX) && ancienX !== nouveauX && !animationsReduites()) {
    const sens = nouveauX > ancienX ? 'droite' : 'gauche';
    bulle.classList.remove('liquide--droite', 'liquide--gauche');
    void bulle.offsetWidth;                // relance l'animation à chaque changement
    bulle.classList.add('liquide--' + sens);
  }

  // Position et taille de l'onglet actif, lues par le CSS
  bulle.style.setProperty('--x', nouveauX + 'px');
  bulle.style.setProperty('--y', actif.offsetTop + 'px');
  bulle.style.setProperty('--largeur', actif.offsetWidth + 'px');
  bulle.style.setProperty('--hauteur', actif.offsetHeight + 'px');
}

// Met à jour le rail : onglet actif, bulle et défilement
function afficherMenu() {
  const premiereFois = !$('menu').querySelector('.rail__bulle');
  if (premiereFois) construireMenu();

  $('menu').querySelectorAll('.rail__onglet').forEach(onglet => {
    const bouton = onglet.querySelector('.rail__bouton');
    if (onglet.dataset.section === sectionActive) bouton.setAttribute('aria-current', 'page');
    else bouton.removeAttribute('aria-current');
  });

  placerBulle(!premiereFois);

  // Sur téléphone, le rail défile : on ramène l'onglet actif au centre
  const surTelephone = window.matchMedia('(max-width: 700px)').matches;
  const actif = $('menu').querySelector('[aria-current="page"]')?.parentElement;
  if (actif) {
    $('menu').scrollTo({
      left: actif.offsetLeft - ($('menu').clientWidth - actif.offsetWidth) / 2,
      top: surTelephone ? 0 : actif.offsetTop - ($('menu').clientHeight - actif.offsetHeight) / 2,
      behavior: premiereFois || animationsReduites() ? 'auto' : 'smooth'
    });
  }
}

// Retour au toucher : l'icône rebondit (la vibration est gérée en section 11 bis)
function reagirAuToucher(onglet) {
  // On retire puis remet la classe pour relancer l'animation à chaque appui
  const bulle = $('menu').querySelector('.rail__bulle');
  onglet.classList.remove('rail__onglet--touche');
  bulle.classList.remove('rail__bulle--touche');
  void onglet.offsetWidth;
  onglet.classList.add('rail__onglet--touche');
  bulle.classList.add('rail__bulle--touche');
}

// Change de section
function choisirSection(nom) {
  sectionActive = nom;
  recherche = '';

  afficherMenu();
  afficherSection();
  window.scrollTo({ top: 0 });
}


/* --------------------------------------------------------------------------
   5 bis. EFFET « DOCK » DU RAIL
   Le logo sous le doigt (ou la souris) grossit, ses voisins aussi, un peu
   moins, et ils s'écartent. Une bulle affiche le nom de la section.
   Au doigt, on glisse sur la barre puis on lâche : la section s'ouvre.
   -------------------------------------------------------------------------- */
const DOCK_TELEPHONE  = { portee: 90, ampleur: .75 };   // portée de la vague en pixels, grossissement en plus
const DOCK_ORDINATEUR = { portee: 150, ampleur: .3 };
const DOCK_SEUIL = 8;        // en dessous (en pixels), c'est un simple appui
const DOCK_ANNULER = 90;     // doigt relevé plus loin que ça de la barre : rien ne s'ouvre

const borner = (valeur, mini, maxi) => Math.min(maxi, Math.max(mini, valeur));

// Pour un logo à cette distance du doigt : sa part de grossissement (0 à 1) et son décalage.
// Le décalage est l'intégrale du grossissement : le point sous le doigt ne bouge donc jamais.
function vagueDock(distance, portee) {
  const d = Math.min(Math.abs(distance), portee);
  return {
    grossit: Math.cos(Math.PI * d / 2 / portee) ** 2,
    decale: Math.sign(distance) * (d / 2 + portee / 2 / Math.PI * Math.sin(Math.PI * d / portee))
  };
}

function brancherDock() {
  const rail = $('rail');
  const menu = $('menu');
  const bulleNom = creer('span', { classe: 'rail__nom', attributs: { 'aria-hidden': 'true' } });
  rail.append(bulleNom);

  let actif = false;         // un doigt ou la souris est sur la barre
  let glisse = false;        // le doigt a vraiment glissé
  let dehors = false;        // le doigt s'est éloigné de la barre
  let position = 0;          // place du doigt le long de la barre
  let depart = 0;
  let centre = 0;            // la même place, en tenant compte du défilement
  let defilement = 0;
  let force = 0;             // 0 = barre au repos, 1 = effet complet
  let survole = null;        // logo le plus proche du doigt
  let avalerClic = false;
  let image = 0;             // animation en cours
  let instant = 0;
  let mesures;

  // Relevé une fois au début de chaque geste (téléphone : en largeur, ordinateur : en hauteur)
  function mesurer() {
    const enLargeur = window.matchMedia('(max-width: 700px)').matches;
    const onglets = [...menu.querySelectorAll('.rail__onglet')].map(element => ({
      element,
      icone: element.querySelector('.rail__icone'),
      milieu: enLargeur ? element.offsetLeft + element.offsetWidth / 2 : element.offsetTop + element.offsetHeight / 2
    }));
    const taille = enLargeur ? menu.clientWidth : menu.clientHeight;
    const premier = onglets[0].milieu;
    const dernier = onglets[onglets.length - 1].milieu;
    mesures = {
      enLargeur, onglets, premier, dernier, taille,
      axe: enLargeur ? 'scrollLeft' : 'scrollTop',
      reglage: enLargeur ? DOCK_TELEPHONE : DOCK_ORDINATEUR,
      defilementMaxi: Math.max(0, dernier + premier - taille)
    };
    defilement = menu[mesures.axe];
  }

  function lirePosition(event) {
    const cadre = menu.getBoundingClientRect();
    const bord = rail.getBoundingClientRect();
    position = mesures.enLargeur ? event.clientX - cadre.left : event.clientY - cadre.top;
    dehors = mesures.enLargeur ? event.clientY < bord.top - DOCK_ANNULER : event.clientX > bord.right + DOCK_ANNULER;
  }

  function ongletProche() {
    centre = borner(position + menu[mesures.axe], mesures.premier, mesures.dernier);
    return mesures.onglets.reduce((a, b) => Math.abs(b.milieu - centre) < Math.abs(a.milieu - centre) ? b : a);
  }

  function dessiner(maintenant) {
    const { enLargeur, onglets, axe, reglage, premier, taille, dernier, defilementMaxi } = mesures;
    const calme = animationsReduites();
    const duree = Math.min(50, maintenant - instant);
    const pas = lenteur => calme ? 1 : 1 - Math.exp(-duree / lenteur);
    const montre = actif && !dehors;
    instant = maintenant;

    // Fenêtre trop basse pour les 8 logos (barre verticale) : elle défile avec le doigt
    if (actif && glisse) {
      const but = borner((position - premier) / (taille - 2 * premier), 0, 1) * defilementMaxi;
      defilement += (but - defilement) * pas(60);
      menu[axe] = defilement;
    }

    if (actif) {
      const proche = ongletProche();
      if (proche !== survole) {
        if (survole && glisse && montre) navigator.vibrate?.(DUREE_VIBRATION);
        survole = proche;
        bulleNom.textContent = proche.element.dataset.section;
      }
    }

    force += ((montre ? 1 : 0) - force) * pas(70);
    if (!montre && force < .003) force = 0;

    const ampleur = calme ? 0 : reglage.ampleur * force;
    const ecart = milieu => vagueDock(milieu - centre, reglage.portee).decale * ampleur;

    // Téléphone : la barre garde sa largeur, donc les logos loin du doigt se serrent un peu
    const debut = premier + ecart(premier);
    const serre = enLargeur ? (dernier - premier) / (dernier + ecart(dernier) - debut) : 1;

    onglets.forEach(onglet => {
      const vague = vagueDock(onglet.milieu - centre, reglage.portee);
      const decalage = enLargeur
        ? premier + (onglet.milieu + ecart(onglet.milieu) - debut) * serre - onglet.milieu
        : ecart(onglet.milieu);
      onglet.element.style.translate = force ? (enLargeur ? decalage + 'px' : '0 ' + decalage + 'px') : '';
      onglet.icone.style.scale = force ? (1 + vague.grossit * ampleur) * serre : '';

      if (onglet !== survole) return;
      const place = onglet.milieu + decalage - menu[axe] + (enLargeur ? menu.offsetLeft : menu.offsetTop);
      const demi = bulleNom.offsetWidth / 2;
      bulleNom.style.translate = enLargeur
        ? borner(place, demi, rail.clientWidth - demi) - demi + 'px'
        : '0 ' + (place - bulleNom.offsetHeight / 2) + 'px';
    });
    bulleNom.style.opacity = force;

    if (actif || force) image = requestAnimationFrame(dessiner);
    else { image = 0; survole = null; }
  }

  function animer() {
    if (image) return;
    instant = performance.now();
    image = requestAnimationFrame(dessiner);
  }

  rail.addEventListener('pointerdown', event => {
    avalerClic = false;
    if (event.pointerType === 'mouse' || !event.isPrimary || event.target.closest('.rail__logo')) return;
    mesurer();
    lirePosition(event);
    depart = position;
    actif = true;
    glisse = false;
    animer();
  });

  rail.addEventListener('pointermove', event => {
    if (event.pointerType === 'mouse') {
      if (!actif) mesurer();
      lirePosition(event);
      actif = position >= 0;            // au-dessus : le logo S3D, sans effet
      glisse = false;
      if (actif) animer();
      return;
    }
    if (!actif || !event.isPrimary) return;
    lirePosition(event);
    if (Math.abs(position - depart) > DOCK_SEUIL) glisse = true;
  });

  // Doigt levé : après un glissement on ouvre la section ; un simple appui suit le clic normal
  rail.addEventListener('pointerup', event => {
    if (event.pointerType === 'mouse' || !actif || !event.isPrimary) return;
    actif = false;
    if (!glisse && !dehors) return;
    avalerClic = true;                  // le navigateur peut encore envoyer un clic
    setTimeout(() => { avalerClic = false; }, 400);
    if (!dehors) choisirSection(ongletProche().element.dataset.section);
  });

  const relacher = () => { actif = false; };
  rail.addEventListener('pointercancel', relacher);
  rail.addEventListener('pointerleave', relacher);

  rail.addEventListener('click', event => {
    if (!avalerClic) return;
    event.preventDefault();
    event.stopPropagation();
  }, true);
}


/* --------------------------------------------------------------------------
   6. MORCEAUX D'AFFICHAGE RÉUTILISABLES
   -------------------------------------------------------------------------- */

// La plaque de référence. Si la référence est connue, c'est un bouton
// qui la copie ; sinon, un simple cadre en pointillés.
function plaqueReference(ref, options = {}) {
  const libelle = options.libelle || 'Réf. fabricant';
  const petite = options.petite ? ' ref--petite' : '';

  const textes = creer('span', {}, [
    creer('span', { classe: 'ref__libelle', texte: libelle }),
    creer('span', { classe: 'ref__code', texte: ref || 'Non renseignée' })
  ]);

  if (!referenceConnue(ref)) {
    return creer('div', { classe: 'ref ref--inconnue' + petite }, [textes]);
  }

  const bouton = creer('button', {
    classe: 'ref' + petite,
    attributs: { type: 'button', 'data-copier': ref, 'aria-label': 'Copier la référence ' + ref }
  }, [textes]);

  // Le mot « Copier » n'apparaît que sur les grandes plaques
  if (!options.petite) {
    bouton.append(creer('span', { classe: 'ref__copier' }, [icone('copier'), 'Copier']));
  }

  return bouton;
}

// La photo d'une carte. Elle s'agrandit au toucher (voir la section 8 bis).
function photoCarte(produit) {
  if (!produit.image) {
    return creer('div', { classe: 'carte__photo' }, [
      creer('span', { classe: 'carte__sans-photo', texte: 'Photo à venir' })
    ]);
  }

  const image = creer('img', {
    attributs: { src: produit.image, alt: produit.nom, loading: 'lazy' }
  });

  const cadre = creer('button', {
    classe: 'carte__photo',
    attributs: { type: 'button', 'data-zoom': produit.nom, 'aria-label': 'Agrandir la photo de ' + produit.nom }
  }, [image]);

  // Si la photo ne se charge pas, on affiche un texte à la place
  image.addEventListener('error', () => {
    cadre.replaceWith(creer('div', { classe: 'carte__photo' }, [
      creer('span', { classe: 'carte__sans-photo', texte: 'Photo indisponible' })
    ]));
  }, { once: true });

  return cadre;
}

// Page du produit sur le site du fabricant
const LIEN_RESINES = 'https://www.shining3ddental.com/fr/materiaux/resines-shining-dent';

function lienFabricant(produit) {
  return produit.lien
    || FICHES_IMPRIMANTES[produit.nom]?.doc
    || DESCRIPTIFS[produit.nom]?.lien
    || (RESINES.includes(produit) ? LIEN_RESINES : null);
}

// Une carte produit complète
function carteProduit(produit) {
  // Y a-t-il une fiche détaillée pour ce produit ?
  const estImprimante = Boolean(FICHES_IMPRIMANTES[produit.nom]);
  const aUneFiche = estImprimante
    || Boolean(DESCRIPTIFS[produit.nom])
    || RESINES.some(r => r.nom === produit.nom);

  const boutonFiche = aUneFiche
    ? creer('button', {
        classe: 'bouton-fiche',
        texte: estImprimante ? 'Voir la fiche technique' : 'Voir le descriptif',
        attributs: { type: 'button', 'data-fiche': produit.nom }
      })
    : null;

  const lien = lienFabricant(produit);
  const boutonSite = lien
    ? creer('a', {
        classe: 'bouton-fiche',
        texte: 'Site du fabricant',
        attributs: { href: lien, target: '_blank', rel: 'noopener noreferrer' }
      })
    : null;

  return creer('article', { classe: 'carte glass', attributs: { 'data-produit': produit.nom } }, [
    photoCarte(produit),
    creer('div', { classe: 'carte__corps' }, [
      creer('h2', { classe: 'carte__nom', texte: produit.nom }),
      produit.usage ? creer('p', { classe: 'carte__usage', texte: produit.usage }) : null,
      creer('p', { classe: 'carte__texte', texte: produit.description }),
      creer('div', { classe: 'carte__bas' }, [plaqueReference(produit.ref), boutonFiche, boutonSite])
    ])
  ]);
}

// Une grille de cartes
function grilleProduits(produits) {
  return creer('div', { classe: 'grille' }, produits.map(carteProduit));
}


/* --------------------------------------------------------------------------
   7. AFFICHAGE DES SECTIONS
   -------------------------------------------------------------------------- */

// Point d'entrée : affiche la section active
function afficherSection() {
  // Bouton « ‹ Catalogue » : visible seulement dans une section
  $('retourCatalogue').hidden = sectionActive === CATALOGUE;
  if (sectionActive === CATALOGUE) return afficherCatalogue();

  const section = SECTIONS.find(s => s.nom === sectionActive);
  $('titre').textContent = section.nom;
  $('intro').textContent = section.intro;

  if (sectionActive === 'Kits IPG') afficherKitsIPG();
  else if (sectionActive === 'Résines') afficherResines();
  else afficherProduits();
}

/* --------------------------------------------------------------------------
   7 bis. MENU EN ORBITE (accueil)
   Les sections tournent sur un cercle vu de face : celle du centre est grande,
   ses voisines passent derrière. On glisse, on touche une voisine
   pour l'amener au centre, ou on touche celle du centre pour l'ouvrir.
   -------------------------------------------------------------------------- */
let positionOrbite = 0;                    // retenue quand on revient à l'accueil

function creerOrbite() {
  const total = SECTIONS.length;
  const cartes = SECTIONS.map(section => creer('button', {
    classe: 'orbite__carte',
    attributs: { type: 'button', 'data-ouvrir': section.nom }
  }, [
    creer('span', { classe: 'orbite__icone' }, [icone(section.icone)]),
    creer('span', { classe: 'orbite__nom', texte: section.nom }),
    creer('span', { classe: 'orbite__detail', texte: detailSection(section.nom) })
  ]));
  const scene = creer('div', { classe: 'orbite__scene' }, cartes);
  const phrase = creer('p', { classe: 'orbite__phrase', attributs: { 'aria-live': 'off' } });
  const points = creer('div', { classe: 'orbite__points', attributs: { 'aria-hidden': 'true' } }, SECTIONS.map(() => creer('span')));
  const fleche = (sens, nom) => {
    const bouton = creer('button', { classe: 'orbite__fleche', attributs: { type: 'button', 'aria-label': nom } }, [icone(sens < 0 ? 'retour' : 'chevron')]);
    bouton.addEventListener('click', () => aller(Math.round(but) + sens));
    return bouton;
  };

  let but = positionOrbite;                // section visée (peut dépasser 8 : on tourne en rond)
  let vitesse = 0;                         // en sections par seconde
  let raideur = 8;                         // force du ressort : plus bas = plus lent et plus doux
  let image = 0;
  let instant = 0;
  let centre = -1;
  let geste = null;
  let aGlisse = false;

  // Défilement tout seul, comme une vitrine, jusqu'au premier geste
  let minuterie = animationsReduites() ? 0 : setInterval(() => {
    if (!scene.isConnected) return arreter();
    if (!document.hidden) aller(Math.round(but) + 1, 4.5);
  }, 3600);
  function arreter() {
    clearInterval(minuterie);
    minuterie = 0;
    phrase.setAttribute('aria-live', 'polite');
  }

  const ecart = index => {                 // distance au centre, entre -4 et 4
    const d = (((index - positionOrbite) % total) + total) % total;
    return d > total / 2 ? d - total : d;
  };

  function dessiner() {
    cartes.forEach((carte, index) => {
      const d = ecart(index);
      const angle = d * 2 * Math.PI / total;
      const devant = Math.cos(angle);      // 1 devant, 0 sur le côté, -1 derrière
      carte.style.transform = `translate3d(calc(${Math.sin(angle).toFixed(4)} * var(--tour)), 0, 0) scale(${(.64 + .36 * Math.max(0, devant)).toFixed(4)})`;
      carte.style.zIndex = Math.round(devant * 100) + 100;
      carte.style.opacity = Math.min(1, Math.max(0, devant * 4 + 1)).toFixed(3);
      // Tout au bord, le nom serait coupé : il s'efface
      const lisible = Math.min(1, Math.max(0, 2 - Math.abs(d))).toFixed(3);
      carte.children[1].style.opacity = carte.children[2].style.opacity = lisible;
      carte.style.visibility = devant < -.2 ? 'hidden' : '';
    });
    const proche = ((Math.round(positionOrbite) % total) + total) % total;
    if (proche === centre) return;
    if (centre >= 0 && !minuterie) navigator.vibrate?.(DUREE_VIBRATION);
    centre = proche;
    cartes.forEach((carte, index) => {
      carte.classList.toggle('orbite__carte--centre', index === centre);
      points.children[index].classList.toggle('actif', index === centre);
    });
    phrase.textContent = SECTIONS[centre].intro;
  }

  // Ressort sans rebond : il part en douceur, garde l'élan du doigt et se pose sans à-coup
  function avancer(maintenant) {
    const duree = Math.min(50, maintenant - instant) / 1000;
    instant = maintenant;
    if (aGlisse && geste || animationsReduites()) {
      positionOrbite = but;
      vitesse = 0;
    } else {
      const reste = positionOrbite - but;
      const force = vitesse + raideur * reste;
      const frein = Math.exp(-raideur * duree);
      positionOrbite = but + (reste + force * duree) * frein;
      vitesse = (vitesse - raideur * force * duree) * frein;
    }
    const fini = !geste && Math.abs(but - positionOrbite) < .001 && Math.abs(vitesse) < .01;
    if (fini) { positionOrbite = but; vitesse = 0; }
    dessiner();
    image = fini || !scene.isConnected ? 0 : requestAnimationFrame(avancer);
  }

  function aller(valeur, force = 8) {
    but = valeur;
    raideur = force;
    if (image) return;
    instant = performance.now();
    image = requestAnimationFrame(avancer);
  }

  scene.addEventListener('pointerdown', event => {
    if (!event.isPrimary || event.button) return;
    geste = { x: event.clientX, but: positionOrbite, dernier: event.clientX, temps: event.timeStamp, vitesse: 0 };
    aGlisse = false;
    // Suivi sur toute la fenêtre : le doigt peut sortir du carrousel
    window.addEventListener('pointermove', bouger);
    window.addEventListener('pointerup', lacher);
    window.addEventListener('pointercancel', lacher);
  });
  const bouger = event => {
    if (!geste || !event.isPrimary) return;
    if (!aGlisse && Math.abs(event.clientX - geste.x) > 6) {
      aGlisse = true;                      // on repart de la position exacte : pas de saut
      geste.x = event.clientX;
      geste.but = positionOrbite;
    }
    const duree = event.timeStamp - geste.temps;
    if (duree > 0) geste.vitesse = geste.vitesse * .4 + (event.clientX - geste.dernier) / duree * .6;
    geste.dernier = event.clientX;
    geste.temps = event.timeStamp;
    if (aGlisse) aller(geste.but - (event.clientX - geste.x) / 105);
  };
  const lacher = event => {
    if (!geste || !event.isPrimary) return;
    if (event.timeStamp - geste.temps > 80) geste.vitesse = 0;   // doigt arrêté avant de lâcher
    const elan = Math.max(-1.2, Math.min(1.2, geste.vitesse * 1.1));
    const lancer = Math.max(-9, Math.min(9, -geste.vitesse * 1000 / 105));
    const arrivee = Math.round(but - (aGlisse ? elan : 0));
    geste = null;
    window.removeEventListener('pointermove', bouger);
    window.removeEventListener('pointerup', lacher);
    window.removeEventListener('pointercancel', lacher);
    if (!aGlisse) return;
    vitesse = lancer;
    aller(arrivee);
  };

  // Une voisine vient au centre ; seule la carte du centre s'ouvre
  scene.addEventListener('click', event => {
    const carte = event.target.closest('.orbite__carte');
    const index = cartes.indexOf(carte);
    if (aGlisse || (carte && index !== centre)) {
      event.preventDefault();
      event.stopPropagation();
      if (!aGlisse) aller(Math.round(but + ecart(index) - (but - positionOrbite)));
    }
    aGlisse = false;
  }, true);

  const bloc = creer('div', { classe: 'orbite', attributs: { role: 'group', 'aria-label': 'Sections du catalogue' } }, [
    scene,
    creer('div', { classe: 'orbite__commandes' }, [fleche(-1, 'Section précédente'), points, fleche(1, 'Section suivante')]),
    phrase
  ]);
  bloc.addEventListener('keydown', event => {
    if (event.key !== 'ArrowLeft' && event.key !== 'ArrowRight') return;
    event.preventDefault();
    aller(Math.round(but) + (event.key === 'ArrowRight' ? 1 : -1));
  });
  for (const type of ['pointerdown', 'keydown', 'focusin']) bloc.addEventListener(type, arreter);
  dessiner();
  return bloc;
}


// --- 7·0. Le Catalogue : l'écran d'accueil, les sections en orbite ---
function afficherCatalogue() {
  // Bandeau de verre : l'icône de l'app, son nom et sa description
  $('titre').replaceChildren(creer('span', { classe: 'enseigne' }, [
    creer('img', { classe: 'enseigne__icone', attributs: { src: 'icons/icon-192.png', alt: '', width: 46, height: 46 } }),
    creer('span', { classe: 'enseigne__nom', texte: 'Shining Hub' }),
    creer('span', { classe: 'enseigne__detail', texte: 'Catalogue dentaire' })
  ]));
  $('intro').textContent = '';


  $('contenu').replaceChildren(
    creer('h2', { classe: 'groupe__titre', texte: 'Catalogue' }),
    creerOrbite()
  );
}

// Petite ligne sous le nom de chaque section : combien de produits elle contient
function detailSection(nom) {
  if (nom === 'Kits IPG') return compter(COMPATIBILITES_IPG.length, 'marque', 'marques');
  if (nom === 'Résines') return compter(RESINES.length, 'résine', 'résines');
  const nombre = PRODUITS.filter(p => p.section === nom).length;
  return compter(nombre, 'produit', 'produits');
}

// --- 7a. Sections « classiques » (caméras, imprimantes, chariots…) ---
function afficherProduits() {
  const produits = PRODUITS.filter(p => p.section === sectionActive);

  const contenu = [
    creer('p', { classe: 'compteur', texte: compter(produits.length, 'produit', 'produits') }),
    grilleProduits(produits)
  ];

  // La section MetiSmile a en plus ses trois modules en dessous
  if (sectionActive === 'MetiSmile') {
    contenu.push(creer('section', { attributs: { id: 'modules' } }));
  }

  $('contenu').replaceChildren(...contenu);

  if (sectionActive === 'MetiSmile') afficherModulesMetiSmile();
}

// --- 7b. Résines, avec filtres par indication ---
function afficherResines() {
  // Liste des indications, sans doublon, sans valeur vide
  const usages = [...new Set(RESINES.map(r => r.usage).filter(Boolean))];

  const filtres = usages.map(usage => creer('button', {
    classe: 'puce',
    texte: usage,
    attributs: { type: 'button', 'data-usage': usage, 'aria-pressed': String(usagesCoches.has(usage)) }
  }));

  $('contenu').replaceChildren(
    creer('div', { classe: 'filtres', attributs: { role: 'group', 'aria-label': 'Filtrer par indication' } }, filtres),
    creer('p', { classe: 'compteur', attributs: { id: 'compteur' } }),
    creer('div', { attributs: { id: 'grilleResines' } })
  );

  afficherListeResines();
}

// Ne redessine que la grille (les filtres restent en place)
function afficherListeResines() {
  const resines = RESINES.filter(r => usagesCoches.size === 0 || usagesCoches.has(r.usage));

  $('compteur').textContent = compter(resines.length, 'résine', 'résines');
  $('grilleResines').replaceChildren(grilleProduits(resines));

  // Met à jour l'apparence des puces
  document.querySelectorAll('[data-usage]').forEach(puce => {
    puce.setAttribute('aria-pressed', String(usagesCoches.has(puce.dataset.usage)));
  });
}

// --- 7c. Kits IPG : recherche par marque, tableau des kits, accessoires ---
function afficherKitsIPG() {
  // Champ de recherche
  const champ = creer('input', {
    classe: 'recherche__champ',
    attributs: {
      id: 'recherche',
      type: 'search',
      placeholder: "Marque d'implant, kit ou référence",
      'aria-label': "Rechercher une marque d'implant, un kit ou une référence",
      autocomplete: 'off',
      autocapitalize: 'off',
      spellcheck: 'false'
    }
  });
  champ.value = recherche;

  // Tableau de tous les kits
  const lignes = Object.keys(REFS_KITS).map(code => creer('tr', {}, [
    creer('td', { texte: code }),
    creer('td', {}, [plaqueReference(REFS_KITS[code], { libelle: 'Kit', petite: true })]),
    creer('td', {}, [plaqueReference(REFS_VIS[code], { libelle: 'Vis ×9', petite: true })])
  ]));

  const tableau = creer('table', { classe: 'tableau-kits' }, [
    creer('thead', {}, [
      creer('tr', {}, [
        creer('th', { texte: 'Kit', attributs: { scope: 'col' } }),
        creer('th', { texte: 'Réf. kit', attributs: { scope: 'col' } }),
        creer('th', { texte: 'Réf. vis (lot de 9)', attributs: { scope: 'col' } })
      ])
    ]),
    creer('tbody', {}, lignes)
  ]);

  $('contenu').replaceChildren(
    creer('div', { classe: 'recherche glass' }, [icone('loupe'), champ]),
    creer('p', { classe: 'compteur', attributs: { id: 'compteur' } }),
    creer('div', { attributs: { id: 'resultatsIPG' } }),
    creer('h2', { classe: 'sous-titre', texte: 'Tous les kits' }),
    creer('div', { classe: 'tableau-conteneur glass' }, [tableau]),
    creer('h2', { classe: 'sous-titre', texte: 'Accessoires' }),
    grilleProduits(ACCESSOIRES_IPG)
  );

  afficherResultatsIPG();
}

// Ne redessine que la liste des résultats (le champ garde le clavier ouvert)
function afficherResultatsIPG() {
  const resultats = COMPATIBILITES_IPG.filter(([marque, kit]) =>
    correspond([marque, kit, REFS_KITS[kit], REFS_VIS[kit]].join(' '), recherche)
  );

  $('compteur').textContent = recherche
    ? compter(resultats.length, 'correspondance trouvée', 'correspondances trouvées')
    : compter(resultats.length, 'correspondance', 'correspondances');

  if (resultats.length === 0) {
    $('resultatsIPG').replaceChildren(creer('p', {
      classe: 'vide',
      texte: 'Aucune marque ne correspond à « ' + recherche + ' ». Essayez avec le seul nom de la marque, sans la gamme.'
    }));
    return;
  }

  const lignes = resultats.map(([marque, kit]) => {
    // « Alphabio (Classic MUA) » → marque « Alphabio », variante « Classic MUA »
    const morceaux = marque.match(/^(.*?)\s*\((.*)\)$/);
    const nom = morceaux ? morceaux[1] : marque;
    const variante = morceaux ? creer('span', { classe: 'compat__variante', texte: morceaux[2] }) : null;

    return creer('li', { classe: 'compat__ligne glass' }, [
      creer('span', { classe: 'compat__marque' }, [nom, variante]),
      creer('span', { classe: 'compat__kit', texte: kit }),
      plaqueReference(REFS_KITS[kit], { libelle: 'Kit', petite: true }),
      plaqueReference(REFS_VIS[kit], { libelle: 'Vis ×9', petite: true })
    ]);
  });

  $('resultatsIPG').replaceChildren(creer('ul', { classe: 'compat' }, lignes));
}

// --- 7d. Les trois modules MetiSmile ---
function afficherModulesMetiSmile() {
  const onglets = MODULES_METISMILE.map((m, index) => creer('button', {
    classe: 'modules__onglet',
    texte: m.titre,
    attributs: { type: 'button', role: 'tab', 'data-module': String(index), 'aria-selected': String(index === moduleActif) }
  }));

  $('modules').replaceChildren(
    creer('h2', { classe: 'sous-titre', texte: 'Ce que fait MetiSmile' }),
    creer('div', { classe: 'modules__onglets', attributs: { role: 'tablist', 'aria-label': 'Fonctions MetiSmile' } }, onglets),
    creer('div', { classe: 'modules__panneau glass', attributs: { role: 'tabpanel' } }, contenuModule())
  );
}

// Contenu du panneau pour le module choisi
function contenuModule() {
  const module = MODULES_METISMILE[moduleActif];
  return [
    creer('h3', { texte: module.titre }),
    creer('p', {}, [creer('strong', { texte: module.introduction })]),
    creer('p', { texte: module.description }),
    creer('h4', { texte: 'Fonctionnalités' }),
    creer('ul', {}, module.points.map(point => creer('li', { texte: point }))),
    creer('div', { classe: 'interet' }, [
      creer('strong', { texte: 'Intérêt clinique' }),
      creer('br'),
      module.interet
    ])
  ];
}

// Changement d'onglet : on ne reconstruit pas le bloc (ce qui faisait clignoter
// le verre sur iPhone) ; on change seulement l'onglet choisi et le texte du panneau
function choisirModule(index) {
  moduleActif = index;
  const zone = $('modules');
  const panneau = zone.querySelector('.modules__panneau');
  if (!panneau) return afficherModulesMetiSmile();
  zone.querySelectorAll('.modules__onglet').forEach(onglet => {
    onglet.setAttribute('aria-selected', String(Number(onglet.dataset.module) === index));
  });
  panneau.replaceChildren(...contenuModule());
}


/* --------------------------------------------------------------------------
   8. FENÊTRE DE FICHE TECHNIQUE
   -------------------------------------------------------------------------- */
const fenetre = $('fiche');

// Ouvre la fenêtre avec les éléments donnés
function ouvrirFenetre(elements) {
  const boutonFermer = creer('button', {
    classe: 'fiche__fermer',
    attributs: { type: 'button', 'data-fermer': '', 'aria-label': 'Fermer' }
  }, [icone('fermer')]);

  fenetre.replaceChildren(
    creer('div', { classe: 'fiche__defilement' }, [
      creer('div', { classe: 'fiche__haut' }, [
        creer('span', { classe: 'fiche__poignee', attributs: { 'aria-hidden': 'true' } }),
        boutonFermer
      ]),
      ...elements
    ])
  );

  if (!fenetre.open) bloquerPage();
  if (typeof fenetre.showModal === 'function') fenetre.showModal();
  else fenetre.setAttribute('open', '');

  // Sinon l'iPhone sélectionne la croix et l'entoure de bleu dès l'ouverture
  fenetre.tabIndex = -1;
  fenetre.focus();
}

// Ferme la fiche : elle glisse vers le bas (téléphone) ou s'efface (ordinateur)
function fermerFenetre() {
  if (!fenetre.open || fenetre.classList.contains('fiche--sortie')) return;

  if (animationsReduites()) {
    fermerSansAnimation();
    return;
  }

  const surTelephone = window.matchMedia('(max-width: 700px)').matches;
  fenetre.classList.add('fiche--sortie');
  fenetre.style.transition = 'transform .28s cubic-bezier(.4, 0, 1, 1), opacity .28s';
  fenetre.style.transform = surTelephone ? 'translateY(105%)' : 'translateY(16px) scale(.97)';
  if (!surTelephone) fenetre.style.opacity = '0';
  setTimeout(fermerSansAnimation, 280);
}

function fermerSansAnimation() {
  if (typeof fenetre.close === 'function') fenetre.close();
  else {
    fenetre.removeAttribute('open');
    remettreFiche();
  }
}

// Après la fermeture : on efface les réglages du glissement et on rend la page
function remettreFiche() {
  fenetre.classList.remove('fiche--sortie');
  fenetre.style.transition = '';
  fenetre.style.transform = '';
  fenetre.style.opacity = '';
  fenetre.style.removeProperty('--tirage');
  debloquerPage();
}

// Bloque la page derrière la fiche : elle ne bouge plus quand on fait
// défiler la fiche. On garde la position pour y revenir à la fermeture.
let positionPage = 0;

function bloquerPage() {
  positionPage = window.scrollY;
  document.body.style.top = -positionPage + 'px';
  document.body.classList.add('page-bloquee');
}

function debloquerPage() {
  if (!document.body.classList.contains('page-bloquee')) return;
  document.body.classList.remove('page-bloquee');
  document.body.style.top = '';
  window.scrollTo({ top: positionPage, behavior: 'instant' });
}

// Fermer la fiche d'un glissement du doigt vers le bas.
// Le glissement ne démarre que si la fiche est déjà tout en haut ;
// sinon le doigt fait simplement défiler son contenu.
function brancherGlissementFiche() {
  let geste = null;

  fenetre.addEventListener('touchstart', event => {
    if (event.touches.length !== 1 || fenetre.classList.contains('fiche--sortie')) return;
    const zone = fenetre.querySelector('.fiche__defilement');
    geste = {
      departY: event.touches[0].clientY,
      enHaut: !zone || zone.scrollTop <= 0,
      ecart: 0,
      tire: false,
      points: []                         // dernières positions, pour la vitesse
    };
  }, { passive: true });

  fenetre.addEventListener('touchmove', event => {
    if (!geste || !geste.enHaut) return;
    const ecart = event.touches[0].clientY - geste.departY;

    if (!geste.tire) {
      if (ecart < -6) geste = null;      // vers le haut : défilement normal
      if (ecart < 8) return;
      geste.tire = true;
      fenetre.style.transition = 'none';
    }

    event.preventDefault();              // la page et la fiche ne défilent pas
    geste.ecart = Math.max(0, ecart - 8);
    geste.points.push({ y: geste.ecart, t: event.timeStamp });
    if (geste.points.length > 5) geste.points.shift();

    fenetre.style.transform = `translateY(${geste.ecart}px)`;
    fenetre.style.setProperty('--tirage', Math.min(1, geste.ecart / fenetre.offsetHeight).toFixed(3));
  }, { passive: false });

  const finirGeste = () => {
    if (!geste || !geste.tire) {
      geste = null;
      return;
    }

    // Vitesse du doigt sur les derniers instants (pixels par milliseconde)
    const [premier, dernier] = [geste.points[0], geste.points[geste.points.length - 1]];
    const vitesse = premier && dernier && dernier.t > premier.t ? (dernier.y - premier.y) / (dernier.t - premier.t) : 0;

    if (geste.ecart > Math.min(140, fenetre.offsetHeight * .25) || vitesse > .5) {
      fermerFenetre();
    } else {
      // Pas assez loin : la fiche remonte avec un petit rebond
      fenetre.style.transition = 'transform .38s cubic-bezier(.3, 1.3, .5, 1)';
      fenetre.style.transform = '';
      fenetre.style.removeProperty('--tirage');
    }
    geste = null;
  };

  fenetre.addEventListener('touchend', finirGeste);
  fenetre.addEventListener('touchcancel', finirGeste);
}

// Photo en haut de la fiche. Elle s'agrandit au toucher (voir la section 8 bis).
function photoFiche(nom) {
  const produit = trouverProduit(nom);
  if (!produit || !produit.image) return null;
  return creer('button', {
    classe: 'fiche__photo',
    attributs: { type: 'button', 'data-zoom': nom, 'aria-label': 'Agrandir la photo de ' + nom }
  }, [
    creer('img', { attributs: { src: produit.image, alt: '' } })
  ]);
}

// Bouton vers le site du fabricant
function lienDoc(url) {
  return creer('a', {
    classe: 'bouton bouton--principal',
    attributs: { href: url, target: '_blank', rel: 'noopener noreferrer' }
  }, [icone('lien'), 'Voir sur le site du fabricant']);
}

// Liste « libellé : valeur »
function listeSpecs(lignes) {
  return creer('dl', { classe: 'specs' }, lignes.flatMap(([libelle, valeur]) => [
    creer('dt', { texte: libelle }),
    creer('dd', { texte: valeur })
  ]));
}

// Choisit le bon modèle de fiche selon le produit
function ouvrirFiche(nom) {
  const imprimante = FICHES_IMPRIMANTES[nom];
  const resine = RESINES.find(r => r.nom === nom);
  const descriptif = DESCRIPTIFS[nom];
  const titre = creer('h2', { texte: nom, attributs: { id: 'fiche-titre' } });

  // --- Fiche d'une imprimante 3D ---
  if (imprimante) {
    ouvrirFenetre([
      photoFiche(nom),
      creer('div', { classe: 'fiche__corps' }, [
        titre,
        creer('p', { texte: imprimante.description }),
        creer('h3', { texte: 'Caractéristiques techniques' }),
        listeSpecs([
          ['Dimensions machine', imprimante.dimensions],
          ['Poids', imprimante.poids],
          ['Plateau / volume utile', imprimante.plateau],
          ['Technologie', imprimante.technologie],
          ['Précision', imprimante.precision],
          ['Épaisseur de couche', imprimante.couches],
          ['Équipements', imprimante.fonctions]
        ]),
        creer('h3', { texte: 'Applications' }),
        creer('ul', {}, imprimante.applications.map(a => creer('li', { texte: a }))),
        creer('h3', { texte: 'Résines' }),
        creer('p', { texte: imprimante.resines }),
        creer('p', { classe: 'note', texte: 'Vérifiez le profil machine/résine et le protocole fabricant.' }),
        lienDoc(imprimante.doc)
      ])
    ].filter(Boolean));
    return;
  }

  // --- Fiche d'une résine ---
  if (resine) {
    ouvrirFenetre([
      photoFiche(nom),
      creer('div', { classe: 'fiche__corps' }, [
        titre,
        creer('p', { texte: resine.description }),
        creer('h3', { texte: 'Utilisation' }),
        creer('p', { texte: resine.usage || 'Selon indication' }),
        creer('h3', { texte: 'À savoir' }),
        creer('p', { texte: 'Valider la compatibilité machine/résine et le post-traitement.' }),
        ...(resine.teintes
          ? [
              creer('h3', { texte: 'Références par teinte' }),
              creer('div', { classe: 'teintes' }, Object.entries(resine.teintes).map(([teinte, ref]) =>
                plaqueReference(ref, { libelle: 'Teinte ' + teinte, petite: true })))
            ]
          : [plaqueReference(resine.ref)]),
        creer('p'),
        lienDoc(lienFabricant(resine))
      ])
    ].filter(Boolean));
    return;
  }

  // --- Fiche des autres produits ---
  if (descriptif) {
    const machine = DIMENSIONS_POST[nom];
    const dimensions = machine
      ? [
          creer('h3', { texte: 'Dimensions et encombrement' }),
          listeSpecs([
            ['Dimensions (L × P × H)', machine.dimensions],
            ['Poids', machine.poids]
          ]),
          creer('p', { classe: 'note', texte: machine.complement })
        ]
      : [];

    ouvrirFenetre([
      photoFiche(nom),
      creer('div', { classe: 'fiche__corps' }, [
        titre,
        creer('p', { texte: descriptif.description }),
        ...dimensions,
        creer('h3', { texte: 'Applications' }),
        creer('p', { texte: descriptif.applications }),
        creer('h3', { texte: 'À savoir' }),
        creer('p', { texte: descriptif.aSavoir }),
        lienDoc(descriptif.lien)
      ])
    ].filter(Boolean));
  }
}


/* --------------------------------------------------------------------------
   8 bis. PHOTO EN GRAND
   Toucher une photo (carte ou fiche) l'affiche en grand, nette.
   Elle s'envole de sa vignette, et y retourne quand on la referme
   (toucher la photo, l'écran, la croix ou la touche Échap).
   -------------------------------------------------------------------------- */
const visionneuse = creer('dialog', { classe: 'visionneuse' });
document.body.append(visionneuse);

const PHOTO_EN_PLACE = 'translate(0px, 0px) scale(1)';
let vignetteTouchee = null;               // la photo touchée dans la page
let photoSeFerme = false;

// Position de la vignette, vue depuis la place finale de la grande photo
function positionVignette(image) {
  const cadre = vignetteTouchee && vignetteTouchee.getBoundingClientRect();
  const visible = cadre && cadre.width && cadre.bottom > 0 && cadre.top < window.innerHeight;
  if (!visible || !image.offsetWidth) return null;

  const x = cadre.left + cadre.width / 2 - (image.offsetLeft + image.offsetWidth / 2);
  const y = cadre.top + cadre.height / 2 - (image.offsetTop + image.offsetHeight / 2);
  const echelle = Math.min(cadre.width / image.offsetWidth, cadre.height / image.offsetHeight);
  return `translate(${x}px, ${y}px) scale(${echelle})`;
}

// Fait apparaître (0 vers 1) ou disparaître (1 vers 0) le fond, le nom et la croix
function animerFondPhoto(debut, fin, duree) {
  const reglages = { duration: duree, easing: 'ease-out', fill: 'both' };
  const etat = force => ({
    backgroundColor: `rgba(242, 242, 247, ${force * .94})`,
    backdropFilter: `blur(${force * 24}px) saturate(${100 + force * 60}%)`,
    webkitBackdropFilter: `blur(${force * 24}px) saturate(${100 + force * 60}%)`
  });
  visionneuse.animate([etat(debut), etat(fin)], reglages);
  visionneuse.querySelectorAll('.visionneuse__nom, .visionneuse__fermer')
    .forEach(element => element.animate({ opacity: [debut, fin] }, reglages));
}

// La photo quitte sa vignette et grandit jusqu'au centre
function envolerPhoto(image) {
  if (!visionneuse.open || photoSeFerme) return;
  image.style.opacity = '';

  const depart = animationsReduites() ? null : positionVignette(image);
  if (!depart) {
    image.animate({ opacity: [0, 1] }, { duration: 200 });
    return;
  }
  vignetteTouchee.style.visibility = 'hidden';
  image.animate({ transform: [depart, PHOTO_EN_PLACE] }, { duration: 560, easing: 'cubic-bezier(.22, 1, .36, 1)' });
}

// La photo retourne dans sa vignette, depuis l'endroit où elle se trouve
function fermerPhoto() {
  if (!visionneuse.open || photoSeFerme) return;
  photoSeFerme = true;

  const image = visionneuse.querySelector('.visionneuse__photo');
  const arrivee = animationsReduites() ? null : positionVignette(image);
  const position = getComputedStyle(image).transform;
  image.getAnimations().forEach(animation => animation.cancel());
  animerFondPhoto(1, 0, arrivee ? 320 : 180);

  const retour = arrivee
    ? image.animate(
        { transform: [position === 'none' ? PHOTO_EN_PLACE : position, arrivee] },
        { duration: 320, easing: 'cubic-bezier(.4, 0, .2, 1)', fill: 'both' })
    : image.animate({ opacity: [1, 0] }, { duration: 180, fill: 'both' });
  retour.onfinish = () => visionneuse.close();
}

// Une fois fermée : la vignette réapparaît, tout est remis à zéro
function rangerPhoto() {
  if (vignetteTouchee) vignetteTouchee.style.visibility = '';
  vignetteTouchee = null;
  photoSeFerme = false;
  visionneuse.getAnimations().forEach(animation => animation.cancel());
  visionneuse.replaceChildren();
}

function afficherPhoto(nom, vignette) {
  const produit = trouverProduit(nom);
  if (!produit || !produit.image || visionneuse.open) return;

  const image = creer('img', { classe: 'visionneuse__photo', attributs: { alt: nom } });

  // La photo n'est jamais étirée au-delà de ce que le fichier permet
  image.addEventListener('load', () => {
    const nettete = 1.4 / (window.devicePixelRatio || 1);
    image.style.width = Math.round(image.naturalWidth * nettete) + 'px';
    requestAnimationFrame(() => envolerPhoto(image));
  });
  image.addEventListener('error', () => { image.style.opacity = ''; });
  image.style.opacity = 0;                // cachée jusqu'à son envol
  image.src = produit.image;
  vignetteTouchee = vignette;

  visionneuse.setAttribute('aria-label', 'Photo de ' + nom);
  visionneuse.replaceChildren(
    image,
    creer('p', { classe: 'visionneuse__nom', texte: nom }),
    creer('button', {
      classe: 'visionneuse__fermer',
      attributs: { type: 'button', 'aria-label': 'Fermer la photo' }
    }, [icone('fermer')])
  );
  visionneuse.showModal();
  animerFondPhoto(0, 1, 260);
}


/* --------------------------------------------------------------------------
   9. COPIER UNE RÉFÉRENCE
   -------------------------------------------------------------------------- */
let minuteurToast;

function afficherToast(message) {
  const toast = $('toast');
  toast.textContent = message;
  toast.classList.add('visible');
  clearTimeout(minuteurToast);
  minuteurToast = setTimeout(() => toast.classList.remove('visible'), 1800);
}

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
  afficherToast(texte + ' copiée');
}


/* --------------------------------------------------------------------------
   10. RECHERCHE GLOBALE (Ctrl + K)
   Cherche dans tous les produits, toutes les résines et toutes les
   marques d'implants, avec tolérance aux fautes de frappe.
   -------------------------------------------------------------------------- */

// Construit la liste de tout ce qu'on peut trouver
function construireIndex() {
  const index = [];

  PRODUITS.forEach(p => index.push({
    type: 'produit',
    titre: p.nom,
    detail: p.section + ' · ' + p.ref,
    texte: [p.nom, p.ref, p.section, p.description].join(' '),
    image: p.image,
    section: p.section
  }));

  RESINES.forEach(r => index.push({
    type: 'produit',
    titre: r.nom,
    detail: 'Résine · ' + (r.usage || 'Selon indication') + ' · ' + r.ref,
    texte: [r.nom, r.ref, ...Object.values(r.teintes || {}), r.usage, r.description, 'résine'].join(' '),
    image: r.image,
    section: 'Résines'
  }));

  COMPATIBILITES_IPG.forEach(([marque, kit]) => index.push({
    type: 'marque',
    titre: marque,
    detail: 'Kit IPG ' + kit + ' · ' + REFS_KITS[kit] + ' · vis ' + REFS_VIS[kit],
    texte: [marque, kit, REFS_KITS[kit], REFS_VIS[kit]].join(' '),
    image: null,
    section: 'Kits IPG'
  }));

  return index;
}

const INDEX_RECHERCHE = construireIndex();

function ouvrirPalette() {
  if (!$('palette').open) $('palette').showModal();
  $('paletteChamp').select();
  afficherPalette();
}

function fermerPalette() {
  $('palette').close();
}

function afficherPalette() {
  const cherche = $('paletteChamp').value.trim();

  // Sans recherche : raccourcis vers les sections
  if (!cherche) {
    resultatsPalette = SECTIONS.map(section => ({
      type: 'section',
      titre: section.nom,
      detail: section.intro,
      icone: section.icone,
      section: section.nom
    }));
    $('paletteEtat').textContent = 'Tapez un nom, une référence ou une marque · ↑ ↓ pour naviguer · Entrée pour ouvrir';
  } else {
    resultatsPalette = INDEX_RECHERCHE
      .map(entree => ({ ...entree, points: score(entree.texte, cherche) + (normaliser(entree.titre).startsWith(normaliser(cherche)) ? 50 : 0) }))
      .filter(entree => entree.points > 0)
      .sort((a, b) => b.points - a.points || a.titre.localeCompare(b.titre, 'fr'))
      .slice(0, MAX_RESULTATS);

    $('paletteEtat').textContent = resultatsPalette.length
      ? compter(resultatsPalette.length, 'résultat', 'résultats') + ' · fautes de frappe tolérées'
      : 'Aucun résultat. Essayez un terme plus court.';
  }

  indexPalette = Math.min(indexPalette, Math.max(0, resultatsPalette.length - 1));

  $('paletteResultats').replaceChildren(...resultatsPalette.map((resultat, index) => {
    const vignette = creer('span', { classe: 'palette__vignette' });
    if (resultat.image) vignette.append(creer('img', { attributs: { src: resultat.image, alt: '' } }));
    else vignette.append(icone(resultat.icone || 'kit'));

    return creer('li', {
      classe: index === indexPalette ? 'selection' : '',
      attributs: { role: 'option', 'aria-selected': String(index === indexPalette) }
    }, [
      creer('button', { attributs: { type: 'button', 'data-index': String(index) } }, [
        vignette,
        creer('span', { classe: 'palette__texte' }, [
          creer('span', { classe: 'palette__titre', texte: resultat.titre }),
          creer('span', { classe: 'palette__detail', texte: resultat.detail })
        ])
      ])
    ]);
  }));
}

// Déplace la ligne sélectionnée avec les flèches
function deplacerSelection(pas) {
  if (!resultatsPalette.length) return;
  indexPalette = (indexPalette + pas + resultatsPalette.length) % resultatsPalette.length;
  afficherPalette();
  document.querySelector('#paletteResultats li.selection')?.scrollIntoView({ block: 'nearest' });
}

// Ouvre le résultat choisi
function choisirResultat(index) {
  const resultat = resultatsPalette[index];
  if (!resultat) return;
  fermerPalette();

  // Une marque d'implant : on ouvre Kits IPG avec la recherche remplie
  if (resultat.type === 'marque') {
    choisirSection('Kits IPG');
    recherche = resultat.titre;
    afficherKitsIPG();
    return;
  }

  // Une section ou un produit : on ouvre la section
  if (resultat.section !== sectionActive) choisirSection(resultat.section);
  if (resultat.type !== 'produit') return;

  // Résines : on enlève les filtres pour être sûr de voir la carte
  if (resultat.section === 'Résines' && usagesCoches.size) {
    usagesCoches.clear();
    afficherListeResines();
  }

  // On fait défiler jusqu'à la carte et on la met en évidence
  requestAnimationFrame(() => {
    const carte = document.querySelector('[data-produit="' + CSS.escape(resultat.titre) + '"]');
    if (!carte) return;
    carte.scrollIntoView({ behavior: 'smooth', block: 'center' });
    carte.classList.remove('flash');
    void carte.offsetWidth;     // relance l'animation
    carte.classList.add('flash');
  });
}


/* --------------------------------------------------------------------------
   11. CLICS ET SAISIE
   Un seul « écouteur » par zone, qui regarde sur quoi on a cliqué.
   -------------------------------------------------------------------------- */
function brancherEvenements() {
  // Rail d'icônes
  brancherDock();

  $('menu').addEventListener('click', event => {
    const onglet = event.target.closest('[data-section]');
    if (!onglet) return;
    reagirAuToucher(onglet);
    choisirSection(onglet.dataset.section);
  });


  // Clic dans le contenu : copier, ouvrir une fiche, filtre, module
  $('contenu').addEventListener('click', event => {
    const ouvrir = event.target.closest('[data-ouvrir]');
    if (ouvrir) return choisirSection(ouvrir.dataset.ouvrir);

    const cible = event.target.closest('[data-copier], [data-fiche], [data-module], [data-usage]');
    if (!cible) return;

    if (cible.dataset.copier) {
      copier(cible.dataset.copier);
    } else if (cible.dataset.fiche) {
      ouvrirFiche(cible.dataset.fiche);
    } else if (cible.dataset.usage) {
      const usage = cible.dataset.usage;
      usagesCoches.has(usage) ? usagesCoches.delete(usage) : usagesCoches.add(usage);
      afficherListeResines();
    } else if (cible.dataset.module !== undefined) {
      choisirModule(Number(cible.dataset.module));
    }
  });

  // Saisie dans la recherche IPG
  $('contenu').addEventListener('input', event => {
    if (event.target.id !== 'recherche') return;
    recherche = event.target.value;
    afficherResultatsIPG();
  });

  // Photos : toucher pour afficher en grand, toucher pour refermer
  document.addEventListener('click', event => {
    const cadre = event.target.closest('[data-zoom]');
    if (cadre) afficherPhoto(cadre.dataset.zoom, cadre.querySelector('img'));
  });
  visionneuse.addEventListener('click', fermerPhoto);
  visionneuse.addEventListener('close', rangerPhoto);
  visionneuse.addEventListener('cancel', event => {      // touche Échap ou bouton retour
    event.preventDefault();
    fermerPhoto();
  });

  // Fiche : la page est rendue à la fermeture (aussi avec la touche Échap)
  fenetre.addEventListener('close', remettreFiche);
  fenetre.addEventListener('cancel', event => {
    event.preventDefault();
    fermerFenetre();
  });
  brancherGlissementFiche();

  // Fenêtre de fiche : bouton Fermer, référence copiable, ou fond sombre autour
  fenetre.addEventListener('click', event => {
    if (event.target === fenetre || event.target.closest('[data-fermer]')) {
      fermerFenetre();
      return;
    }
    const plaque = event.target.closest('[data-copier]');
    if (plaque) copier(plaque.dataset.copier);
  });

  // Recherche globale
  $('boutonRecherche').addEventListener('click', ouvrirPalette);

  // Retour au Catalogue : bouton « ‹ Catalogue » et logo du menu
  $('retourCatalogue').addEventListener('click', () => choisirSection(CATALOGUE));
  document.querySelector('.rail__logo').addEventListener('click', () => choisirSection(CATALOGUE));
  $('paletteChamp').addEventListener('input', () => {
    indexPalette = 0;
    afficherPalette();
  });
  $('paletteResultats').addEventListener('click', event => {
    const bouton = event.target.closest('[data-index]');
    if (bouton) choisirResultat(Number(bouton.dataset.index));
  });
  $('palette').addEventListener('keydown', event => {
    if (event.key === 'ArrowDown') { event.preventDefault(); deplacerSelection(1); }
    if (event.key === 'ArrowUp') { event.preventDefault(); deplacerSelection(-1); }
    if (event.key === 'Enter') { event.preventDefault(); choisirResultat(indexPalette); }
  });
  $('palette').addEventListener('click', event => {
    if (event.target === $('palette')) fermerPalette();
  });

  // Raccourcis clavier : Ctrl/Cmd + K ou « / » ouvrent la recherche
  document.addEventListener('keydown', event => {
    const enTrainDeTaper = /^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement?.tagName);

    if ((event.ctrlKey || event.metaKey) && event.key.toLowerCase() === 'k') {
      event.preventDefault();
      ouvrirPalette();
    } else if (event.key === '/' && !enTrainDeTaper) {
      event.preventDefault();
      ouvrirPalette();
    }
  });
}


/* --------------------------------------------------------------------------
   11 bis. VIBRATION À CHAQUE TOUCHER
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
  // Photo en grand : la zone passe derrière la croix, qui a la sienne
  if (bouton === visionneuse) bouton.prepend(zone);
  else bouton.append(zone);
}

function brancherVibration() {
  // Android : une vibration à chaque clic sur un élément actif
  if (navigator.vibrate) {
    document.addEventListener('click', event => {
      if (event.target.closest('button, a, label, .visionneuse')) navigator.vibrate(DUREE_VIBRATION);
    }, true);
    return;
  }
  if (!vibrationIPhone) return;

  // iPhone : tous les boutons, y compris ceux que l'app crée ou modifie ensuite
  const couvrirTout = () => document.querySelectorAll('button, .visionneuse').forEach(couvrirBouton);
  couvrirTout();
  new MutationObserver(couvrirTout).observe(document.body, { childList: true, subtree: true });
}


/* --------------------------------------------------------------------------
   12. FENÊTRE D'INSTALLATION (écran d'accueil du smartphone)
   S'affiche à chaque ouverture sur téléphone, sauf si :
     - l'application est déjà installée (ouverte depuis l'écran d'accueil) ;
     - l'utilisateur a coché « Ne plus afficher cette fenêtre ».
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
   13. DÉMARRAGE + MODE HORS CONNEXION
   -------------------------------------------------------------------------- */
remplirIcones();
brancherEvenements();
brancherVibration();
brancherInstallation();
afficherMenu();
afficherSection();
proposerInstallation();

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

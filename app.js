'use strict';

/* ==========================================================================
   SHINING 3D FINDER — LOGIQUE DE L'APPLICATION
   --------------------------------------------------------------------------
   Ce fichier lit les données de data.js et construit l'affichage.

   Sommaire
     1. État de l'application (ce qui est sélectionné)
     2. Petits outils (raccourcis, sécurité du texte, recherche tolérante)
     3. Morceaux d'affichage réutilisables (plaque de référence, carte)
     4. Le menu des sections
     5. Affichage de chaque type de section
     6. La fenêtre de fiche technique
     7. Copier une référence
     8. Les clics et la saisie (gestion des événements)
     9. Démarrage + mode hors connexion
   ========================================================================== */


/* --------------------------------------------------------------------------
   1. ÉTAT DE L'APPLICATION
   -------------------------------------------------------------------------- */

// Section affichée. On reprend la dernière ouverte si elle existe.
let sectionActive = lireMemoire('section') || 'Kits IPG';
if (!SECTIONS.some(s => s.nom === sectionActive)) sectionActive = 'Kits IPG';

// Texte tapé dans la recherche des kits IPG
let recherche = '';

// Indications cochées dans la section Résines
const usagesCoches = new Set();

// Module MetiSmile ouvert (0, 1 ou 2)
let moduleActif = 0;


/* --------------------------------------------------------------------------
   2. PETITS OUTILS
   -------------------------------------------------------------------------- */

// Raccourci pour trouver un élément de la page par son id
const $ = id => document.getElementById(id);

// Protège le texte avant de l'insérer dans la page (évite les caractères
// spéciaux comme < ou & qui casseraient l'affichage)
function echapper(valeur) {
  return String(valeur ?? '').replace(/[&<>"']/g, caractere => ({
    '&': '&amp;',
    '<': '&lt;',
    '>': '&gt;',
    '"': '&quot;',
    "'": '&#39;'
  }[caractere]));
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
      courante[j] = Math.min(
        courante[j - 1] + 1,                                   // ajout
        precedente[j] + 1,                                     // suppression
        precedente[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1)    // remplacement
      );
    }
    precedente = courante;
  }
  return precedente[b.length];
}

// Vrai si le texte correspond à la recherche.
// Chaque mot cherché doit se retrouver dans le texte, exactement ou avec
// jusqu'à 2 fautes pour les mots de 4 lettres ou plus.
function correspond(texte, cherche) {
  const t = normaliser(texte);
  const c = normaliser(cherche);
  if (!c || t.includes(c)) return true;

  const motsDuTexte = t.split(' ');
  return c.split(' ').every(mot =>
    motsDuTexte.some(motTexte =>
      motTexte.includes(mot) ||
      (mot.length >= 4 && distance(mot, motTexte) <= 2)
    )
  );
}

// Une référence est « connue » si ce n'est pas « À confirmer », « Pas de ref »…
function referenceConnue(ref) {
  return Boolean(ref) && !/^(à confirmer|pas de ref|selon)/i.test(ref);
}

// Mémoire du téléphone (pour retrouver la dernière section ouverte).
// Protégé par try/catch : certains navigateurs privés la refusent.
function lireMemoire(cle) {
  try { return localStorage.getItem('s3d-' + cle); } catch { return null; }
}

function ecrireMemoire(cle, valeur) {
  try { localStorage.setItem('s3d-' + cle, valeur); } catch { /* sans effet */ }
}

// Retrouve la fiche d'un produit (pour sa photo) quelle que soit sa section
function trouverProduit(nom) {
  return PRODUITS.find(p => p.nom === nom) ||
         RESINES.find(r => r.nom === nom) ||
         ACCESSOIRES_IPG.find(a => a.nom === nom);
}


/* --------------------------------------------------------------------------
   3. MORCEAUX D'AFFICHAGE RÉUTILISABLES
   -------------------------------------------------------------------------- */

// La plaque de référence. Si la référence est connue, c'est un bouton
// qui la copie ; sinon, un simple cadre en pointillés.
function plaqueReference(ref, options = {}) {
  const libelle = options.libelle || 'Réf. fabricant';
  const petite  = options.petite ? ' ref--petite' : '';

  if (!referenceConnue(ref)) {
    return `
      <div class="ref ref--inconnue${petite}">
        <span>
          <span class="ref__libelle">${echapper(libelle)}</span>
          <span class="ref__code">${echapper(ref || 'Non renseignée')}</span>
        </span>
      </div>`;
  }

  return `
    <button type="button" class="ref${petite}" data-copier="${echapper(ref)}"
            aria-label="Copier la référence ${echapper(ref)}">
      <span>
        <span class="ref__libelle">${echapper(libelle)}</span>
        <span class="ref__code">${echapper(ref)}</span>
      </span>
      <span class="ref__copier">Copier</span>
    </button>`;
}

// La photo d'une carte. Sur les chariots, elle s'agrandit au toucher.
function photoCarte(produit, agrandissable) {
  if (!produit.image) {
    return `<div class="carte__photo"><span class="carte__sans-photo">Photo à venir</span></div>`;
  }
  const img = `<img src="${echapper(produit.image)}" alt="${echapper(produit.nom)}" loading="lazy">`;

  if (agrandissable) {
    return `
      <button type="button" class="carte__photo" data-zoom="${echapper(produit.nom)}"
              aria-label="Agrandir la photo de ${echapper(produit.nom)}">${img}</button>`;
  }
  return `<div class="carte__photo">${img}</div>`;
}

// Une carte produit complète
function carteProduit(produit) {
  // Y a-t-il une fiche détaillée pour ce produit ?
  const estImprimante = Boolean(FICHES_IMPRIMANTES[produit.nom]);
  const aUneFiche = estImprimante ||
                    Boolean(DESCRIPTIFS[produit.nom]) ||
                    RESINES.some(r => r.nom === produit.nom);

  const bouton = aUneFiche
    ? `<button type="button" class="bouton-fiche" data-fiche="${echapper(produit.nom)}">
         ${estImprimante ? 'Voir la fiche technique' : 'Voir le descriptif'}
       </button>`
    : '';

  const usage = produit.usage
    ? `<p class="carte__usage">${echapper(produit.usage)}</p>`
    : '';

  return `
    <article class="carte">
      ${photoCarte(produit, sectionActive === 'Cart')}
      <div class="carte__corps">
        <h2 class="carte__nom">${echapper(produit.nom)}</h2>
        ${usage}
        <p class="carte__texte">${echapper(produit.description)}</p>
        <div class="carte__bas">
          ${plaqueReference(produit.ref)}
          ${bouton}
        </div>
      </div>
    </article>`;
}

// Écrit « 1 fiche » ou « 12 fiches »
function compter(nombre, singulier, pluriel) {
  return `${nombre} ${nombre > 1 ? pluriel : singulier}`;
}


/* --------------------------------------------------------------------------
   4. LE MENU DES SECTIONS
   -------------------------------------------------------------------------- */
function afficherMenu() {
  $('menu').innerHTML = SECTIONS.map(section => `
    <button type="button" class="menu__bouton" data-section="${echapper(section.nom)}"
            ${section.nom === sectionActive ? 'aria-current="page"' : ''}>
      <span class="menu__icone"><img src="${echapper(section.icone)}" alt=""></span>
      ${echapper(section.nom)}
    </button>`).join('');
}


/* --------------------------------------------------------------------------
   5. AFFICHAGE DE CHAQUE TYPE DE SECTION
   -------------------------------------------------------------------------- */

// Point d'entrée : affiche la section active
function afficherSection() {
  const section = SECTIONS.find(s => s.nom === sectionActive);
  $('titre').textContent = section.nom;
  $('intro').textContent = section.intro;

  if (sectionActive === 'Kits IPG')      afficherKitsIPG();
  else if (sectionActive === 'Résines')  afficherResines();
  else                                   afficherProduits();
}

// --- 5a. Sections « classiques » (caméras, imprimantes, chariots…) ---
function afficherProduits() {
  const produits = PRODUITS.filter(p => p.section === sectionActive);

  let html = `
    <p class="compteur">${compter(produits.length, 'produit', 'produits')}</p>
    <div class="grille">${produits.map(carteProduit).join('')}</div>`;

  // La section MetiSmile a en plus ses trois modules en dessous
  if (sectionActive === 'MetiSmile') {
    html += `<section class="modules" id="modules"></section>`;
  }

  $('contenu').innerHTML = html;
  if (sectionActive === 'MetiSmile') afficherModulesMetiSmile();
  surveillerPhotos();
}

// --- 5b. Résines, avec filtres par indication ---
function afficherResines() {
  // Liste des indications, sans doublon, sans valeur vide
  const usages = [...new Set(RESINES.map(r => r.usage).filter(Boolean))];

  const filtres = usages.map(usage => `
    <label class="filtre">
      <input type="checkbox" data-usage="${echapper(usage)}" ${usagesCoches.has(usage) ? 'checked' : ''}>
      <span>${echapper(usage)}</span>
    </label>`).join('');

  $('contenu').innerHTML = `
    <div class="filtres" role="group" aria-label="Filtrer par indication">${filtres}</div>
    <p class="compteur" id="compteur"></p>
    <div class="grille" id="grille-resines"></div>`;

  afficherListeResines();
}

// Ne redessine que la grille (les filtres restent en place)
function afficherListeResines() {
  const resines = RESINES.filter(r =>
    usagesCoches.size === 0 || usagesCoches.has(r.usage)
  );
  $('compteur').textContent = compter(resines.length, 'résine', 'résines');
  $('grille-resines').innerHTML = resines.map(carteProduit).join('');
  surveillerPhotos();
}

// --- 5c. Kits IPG : recherche par marque, tableau des kits, accessoires ---
function afficherKitsIPG() {
  // Tableau de tous les kits, construit à partir des références
  const lignesKits = Object.keys(REFS_KITS).map(code => `
    <tr>
      <td>${echapper(code)}</td>
      <td>${echapper(REFS_KITS[code])}</td>
      <td>${echapper(REFS_VIS[code])}</td>
    </tr>`).join('');

  $('contenu').innerHTML = `
    <div class="recherche">
      <input id="recherche" class="recherche__champ" type="search"
             placeholder="Marque d'implant, kit ou référence"
             aria-label="Rechercher une marque d'implant, un kit ou une référence"
             autocomplete="off" autocapitalize="off" spellcheck="false"
             value="${echapper(recherche)}">
    </div>
    <p class="compteur" id="compteur"></p>
    <div id="resultats-ipg"></div>

    <h2 class="sous-titre">Tous les kits</h2>
    <table class="tableau-kits">
      <thead>
        <tr><th scope="col">Kit</th><th scope="col">Réf. kit</th><th scope="col">Réf. vis (lot de 9)</th></tr>
      </thead>
      <tbody>${lignesKits}</tbody>
    </table>

    <h2 class="sous-titre">Accessoires</h2>
    <div class="grille">${ACCESSOIRES_IPG.map(carteProduit).join('')}</div>`;

  afficherResultatsIPG();
  surveillerPhotos();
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
    $('resultats-ipg').innerHTML = `
      <p class="vide">Aucune marque ne correspond à « ${echapper(recherche)} ».
      Essayez avec le seul nom de la marque, sans la gamme.</p>`;
    return;
  }

  $('resultats-ipg').innerHTML = `
    <ul class="compat">
      ${resultats.map(([marque, kit]) => {
        // « Alphabio (Classic MUA) » -> marque « Alphabio », variante « Classic MUA »
        const morceaux = marque.match(/^(.*?)\s*\((.*)\)$/);
        const nom      = morceaux ? morceaux[1] : marque;
        const variante = morceaux ? `<span class="compat__variante">${echapper(morceaux[2])}</span>` : '';

        return `
          <li class="compat__ligne">
            <span class="compat__marque">${echapper(nom)}${variante}</span>
            <span class="compat__kit">${echapper(kit)}</span>
            ${plaqueReference(REFS_KITS[kit], { libelle: 'Kit', petite: true })}
            ${plaqueReference(REFS_VIS[kit],  { libelle: 'Vis ×9', petite: true })}
          </li>`;
      }).join('')}
    </ul>`;
}

// --- 5d. Les trois modules MetiSmile ---
function afficherModulesMetiSmile() {
  const module = MODULES_METISMILE[moduleActif];

  const onglets = MODULES_METISMILE.map((m, index) => `
    <button type="button" class="modules__onglet" role="tab" data-module="${index}"
            aria-selected="${index === moduleActif}">
      ${echapper(m.titre)}
    </button>`).join('');

  $('modules').innerHTML = `
    <h2 class="sous-titre">Ce que fait MetiSmile</h2>
    <div class="modules__onglets" role="tablist" aria-label="Fonctions MetiSmile">${onglets}</div>
    <div class="modules__panneau" role="tabpanel">
      <h3>${echapper(module.titre)}</h3>
      <p><strong>${echapper(module.introduction)}</strong></p>
      <p>${echapper(module.description)}</p>
      <h4>Fonctionnalités</h4>
      <ul>${module.points.map(point => `<li>${echapper(point)}</li>`).join('')}</ul>
      <div class="interet"><strong>Intérêt clinique</strong><br>${echapper(module.interet)}</div>
    </div>`;
}

// Si une photo ne se charge pas, on affiche un texte à la place
function surveillerPhotos() {
  $('contenu').querySelectorAll('.carte__photo img').forEach(img => {
    img.addEventListener('error', () => {
      const texte = document.createElement('span');
      texte.className = 'carte__sans-photo';
      texte.textContent = 'Photo indisponible';
      img.replaceWith(texte);
    }, { once: true });
  });
}


/* --------------------------------------------------------------------------
   6. LA FENÊTRE DE FICHE TECHNIQUE
   -------------------------------------------------------------------------- */
const fenetre = $('fiche');

// Ouvre la fenêtre avec le contenu donné
function ouvrirFenetre(contenu) {
  fenetre.innerHTML = `
    <div class="fiche__defilement">
      <div class="fiche__haut">
        <button type="button" class="fiche__fermer" data-fermer>Fermer</button>
      </div>
      ${contenu}
    </div>`;
  if (typeof fenetre.showModal === 'function') fenetre.showModal();
  else fenetre.setAttribute('open', '');
}

function fermerFenetre() {
  if (typeof fenetre.close === 'function') fenetre.close();
  else fenetre.removeAttribute('open');
}

// Photo en haut de la fiche
function photoFiche(nom) {
  const produit = trouverProduit(nom);
  return produit && produit.image
    ? `<div class="fiche__photo"><img src="${echapper(produit.image)}" alt=""></div>`
    : '';
}

// Lien vers la documentation du fabricant
function lienDoc(url) {
  return `<a href="${echapper(url)}" target="_blank" rel="noopener noreferrer">Ouvrir la documentation fabricant</a>`;
}

// Choisit le bon modèle de fiche selon le produit
function ouvrirFiche(nom) {
  const imprimante = FICHES_IMPRIMANTES[nom];
  const resine     = RESINES.find(r => r.nom === nom);
  const descriptif = DESCRIPTIFS[nom];

  // --- Fiche d'une imprimante 3D ---
  if (imprimante) {
    const specs = [
      ['Dimensions machine',     imprimante.dimensions],
      ['Poids',                  imprimante.poids],
      ['Plateau / volume utile', imprimante.plateau],
      ['Technologie',            imprimante.technologie],
      ['Précision',              imprimante.precision],
      ['Épaisseur de couche',    imprimante.couches],
      ['Équipements',            imprimante.fonctions]
    ];
    ouvrirFenetre(`
      ${photoFiche(nom)}
      <div class="fiche__corps">
        <h2 id="fiche-titre">${echapper(nom)}</h2>
        <p>${echapper(imprimante.description)}</p>

        <h3>Caractéristiques techniques</h3>
        <dl class="specs">
          ${specs.map(([libelle, valeur]) => `<dt>${echapper(libelle)}</dt><dd>${echapper(valeur)}</dd>`).join('')}
        </dl>

        <h3>Applications</h3>
        <ul>${imprimante.applications.map(a => `<li>${echapper(a)}</li>`).join('')}</ul>

        <h3>Résines</h3>
        <p>${echapper(imprimante.resines)}</p>
        <p class="note">Vérifiez le profil machine/résine et le protocole fabricant.</p>

        ${lienDoc(imprimante.doc)}
      </div>`);
    return;
  }

  // --- Fiche d'une résine ---
  if (resine) {
    ouvrirFenetre(`
      ${photoFiche(nom)}
      <div class="fiche__corps">
        <h2 id="fiche-titre">${echapper(nom)}</h2>
        <p>${echapper(resine.description)}</p>
        <h3>Utilisation</h3>
        <p>${echapper(resine.usage || 'Selon indication')}</p>
        <h3>À savoir</h3>
        <p>Valider la compatibilité machine/résine et le post-traitement.</p>
        ${lienDoc('https://support.shining3ddental.com/en/support/solutions')}
      </div>`);
    return;
  }

  // --- Fiche des autres produits ---
  if (descriptif) {
    const machine = DIMENSIONS_POST[nom];
    const dimensions = machine ? `
      <h3>Dimensions et encombrement</h3>
      <dl class="specs">
        <dt>Dimensions (L × P × H)</dt><dd>${echapper(machine.dimensions)}</dd>
        <dt>Poids</dt><dd>${echapper(machine.poids)}</dd>
      </dl>
      <p class="note" style="margin-top:10px">${echapper(machine.complement)}</p>` : '';

    ouvrirFenetre(`
      ${photoFiche(nom)}
      <div class="fiche__corps">
        <h2 id="fiche-titre">${echapper(nom)}</h2>
        <p>${echapper(descriptif.description)}</p>
        ${dimensions}
        <h3>Applications</h3>
        <p>${echapper(descriptif.applications)}</p>
        <h3>À savoir</h3>
        <p>${echapper(descriptif.aSavoir)}</p>
        ${lienDoc(descriptif.lien)}
      </div>`);
  }
}

// Photo agrandie (chariots e-Motion)
function agrandirPhoto(nom) {
  const produit = trouverProduit(nom);
  if (!produit) return;
  ouvrirFenetre(`
    <div class="fiche__photo fiche__photo--grande">
      <img src="${echapper(produit.image)}" alt="${echapper(nom)}">
    </div>
    <div class="fiche__corps"><h2 id="fiche-titre">${echapper(nom)}</h2></div>`);
}


/* --------------------------------------------------------------------------
   7. COPIER UNE RÉFÉRENCE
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
  afficherToast(`${texte} copiée`);
}


/* --------------------------------------------------------------------------
   8. LES CLICS ET LA SAISIE
   Un seul « écouteur » par zone, qui regarde sur quoi on a cliqué.
   -------------------------------------------------------------------------- */

// Clic dans le menu : changer de section
$('menu').addEventListener('click', event => {
  const bouton = event.target.closest('[data-section]');
  if (!bouton) return;

  sectionActive = bouton.dataset.section;
  recherche = '';
  ecrireMemoire('section', sectionActive);

  afficherMenu();
  afficherSection();
  window.scrollTo({ top: 0 });
});

// Clic dans le contenu : copier, ouvrir une fiche, agrandir, changer de module
$('contenu').addEventListener('click', event => {
  const cible = event.target.closest('[data-copier], [data-fiche], [data-zoom], [data-module]');
  if (!cible) return;

  if (cible.dataset.copier) copier(cible.dataset.copier);
  else if (cible.dataset.fiche) ouvrirFiche(cible.dataset.fiche);
  else if (cible.dataset.zoom) agrandirPhoto(cible.dataset.zoom);
  else if (cible.dataset.module !== undefined) {
    moduleActif = Number(cible.dataset.module);
    afficherModulesMetiSmile();
  }
});

// Saisie dans la recherche IPG
$('contenu').addEventListener('input', event => {
  if (event.target.id !== 'recherche') return;
  recherche = event.target.value;
  afficherResultatsIPG();
});

// Case cochée dans les filtres de résines
$('contenu').addEventListener('change', event => {
  const caseACocher = event.target.closest('[data-usage]');
  if (!caseACocher) return;

  if (caseACocher.checked) usagesCoches.add(caseACocher.dataset.usage);
  else usagesCoches.delete(caseACocher.dataset.usage);
  afficherListeResines();
});

// Fenêtre : bouton Fermer, ou toucher le fond sombre autour
fenetre.addEventListener('click', event => {
  if (event.target === fenetre || event.target.closest('[data-fermer]')) fermerFenetre();
});


/* --------------------------------------------------------------------------
   9. DÉMARRAGE + MODE HORS CONNEXION
   -------------------------------------------------------------------------- */
afficherMenu();
afficherSection();

// Le service worker (sw.js) garde une copie de l'app pour l'ouvrir
// même sans réseau. Il charge toujours la version en ligne en priorité.
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('sw.js').catch(() => { /* sans effet */ });
  });
}

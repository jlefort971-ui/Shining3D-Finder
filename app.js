// ======================================================
// SHINING3D FINDER
// CATALOGUE PRODUITS
// ======================================================


// ======================================================
// 1. MENU PRINCIPAL : 8 SECTIONS
// ======================================================

const tabs = [
  ['Caméras IOS', '🦷'],
  ['Kits IPG', '◈'],
  ['Impression 3D', '🖨️'],
  ['MetiSmile', '◉'],
  ['Cart', '🖥️'],
  ['Scanners labo', '🔬'],
  ['Post-traitement', '✨'],
  ['Résines', '🧪']
];


// ======================================================
// 2. FONCTION POUR AJOUTER UN PRODUIT
// ======================================================

const items = [];

function add(
  section,
  name,
  ref,
  desc,
  image = '',
  usage = ''
) {
  items.push({
    section,
    name,
    ref,
    desc,
    image,
    usage
  });
}


// ======================================================
// 3. CAMÉRAS INTRAORALES
// ======================================================

// AORALSCAN ELITE

add(
  'Caméras IOS',
  'Aoralscan Elite filaire',
  'À confirmer',
  'Scanner intraoral avec photogrammétrie IPG intégrée.',
  'assets/ELITE FILAIRE .png'
);


// AORALSCAN ELITE WIRELESS

add(
  'Caméras IOS',
  'Aoralscan Elite Wireless',
  'À confirmer',
  'Scanner intraoral sans fil avec technologie IPG.',
  'assets/shining elite ipg.jpg'
);


// AORALSCAN 3

add(
  'Caméras IOS',
  'Aoralscan 3 filaire',
  'C3143',
  'Scanner intraoral filaire.',
  'assets/aoral 3.png'
);


// AORALSCAN 3 WIRELESS

add(
  'Caméras IOS',
  'Aoralscan 3 Wireless',
  'C6267',
  'Scanner intraoral sans fil.',
  'assets/aoral 3.png'
);


// AORALSCAN ELF

add(
  'Caméras IOS',
  'Aoralscan Elf',
  'C001801',
  'Scanner intraoral.',
  'assets/elf.png'
);


// AORALSCAN ELITE WIRELESS NEO

add(
  'Caméras IOS',
  'Aoralscan Elite Wireless Neo',
  'C011695',
  'Scanner intraoral sans fil. Configuration IPG à vérifier.',
  'assets/neo.png'
);


// ======================================================
// 4. KITS IPG
// ======================================================

const descriptionIPG =
  'Kit de scanbodies codés IPG. Compatibilité implantaire à vérifier.';


// KIT A

add(
  'Kits IPG',
  'Kit IPG A',
  'ZA00300',
  descriptionIPG,
  'assets/kit-ipg.png'
);


// KIT B

add(
  'Kits IPG',
  'Kit IPG B',
  'ZA00299',
  descriptionIPG,
  'assets/kit-ipg.png'
);


// KIT C

add(
  'Kits IPG',
  'Kit IPG C',
  'ZA00298',
  descriptionIPG,
  'assets/kit-ipg.png'
);


// KIT D

add(
  'Kits IPG',
  'Kit IPG D',
  'ZA00297',
  descriptionIPG,
  'assets/kit-ipg.png'
);


// KIT E

add(
  'Kits IPG',
  'Kit IPG E',
  'ZA00296',
  descriptionIPG,
  'assets/kit-ipg.png'
);


// KIT F

add(
  'Kits IPG',
  'Kit IPG F',
  'ZA00295',
  descriptionIPG,
  'assets/kit-ipg.png'
);


// KIT G

add(
  'Kits IPG',
  'Kit IPG G',
  'ZA00294',
  descriptionIPG,
  'assets/kit-ipg.png'
);


// KIT H

add(
  'Kits IPG',
  'Kit IPG H',
  'ZA00293',
  descriptionIPG,
  'assets/kit-ipg.png'
);


// KIT I

add(
  'Kits IPG',
  'Kit IPG I',
  'ZA00309',
  descriptionIPG,
  'assets/kit-ipg.png'
);


// KIT J

add(
  'Kits IPG',
  'Kit IPG J',
  'ZA00310',
  descriptionIPG,
  'assets/kit-ipg.png'
);


// KIT K

add(
  'Kits IPG',
  'Kit IPG K',
  'ZA00343',
  descriptionIPG,
  'assets/kit-ipg.png'
);


// KIT L

add(
  'Kits IPG',
  'Kit IPG L',
  'ZA00342',
  descriptionIPG,
  'assets/kit-ipg.png'
);


// KIT D43-A

add(
  'Kits IPG',
  'Kit IPG D43-A',
  'ZA00352',
  descriptionIPG,
  'assets/kit-ipg.png'
);


// KIT D35-A

add(
  'Kits IPG',
  'Kit IPG D35-A',
  'ZA00355',
  descriptionIPG,
  'assets/kit-ipg.png'
);


// KIT D35-B

add(
  'Kits IPG',
  'Kit IPG D35-B',
  'ZA00351',
  descriptionIPG,
  'assets/kit-ipg.png'
);


// KIT M2-A

add(
  'Kits IPG',
  'Kit IPG M2-A',
  'ZA00350',
  descriptionIPG,
  'assets/kit-ipg.png'
);


// KIT D43-B

add(
  'Kits IPG',
  'Kit IPG D43-B',
  'ZA00439',
  descriptionIPG,
  'assets/kit-ipg.png'
);


// KIT D40-A

add(
  'Kits IPG',
  'Kit IPG D40-A',
  'ZA00398',
  descriptionIPG,
  'assets/kit-ipg.png'
);


// KIT D38M2-A

add(
  'Kits IPG',
  'Kit IPG D38M2-A',
  'ZA00441',
  descriptionIPG,
  'assets/kit-ipg.png'
);


// ======================================================
// 5. ACCESSOIRES IPG
// ======================================================

// SCANFLAGS

add(
  'Kits IPG',
  'Scanflags / Cap Scanbody',
  'Selon le set',
  'Cap Scanbody pour photogrammétrie IPG.',
  'assets/scanflag.png'
);


// VIS DÉTACHABLES

add(
  'Kits IPG',
  'Vis détachables',
  'Selon le set',
  'Vis pour scanbodies codés IPG.',
  'assets/vis-detachables.png'
);


// ======================================================
// 6. IMPRIMANTES 3D
// ======================================================

// ACCUFAB ARIS

add(
  'Impression 3D',
  'AccuFab-Aris',
  'C011740',
  'Imprimante 3D dentaire.',
  'assets/accufab aris.jpg'
);


// ACCUFAB F1

add(
  'Impression 3D',
  'AccuFab-F1',
  'C010350',
  'Imprimante 3D dentaire.',
  'assets/accufab-f1.png'
);


// ACCUFAB CEL

add(
  'Impression 3D',
  'AccuFab-CEL',
  'C8910',
  'Imprimante 3D dentaire.',
  'assets/accufab cell.jpg'
);


// CERAMIX NANO

add(
  'Impression 3D',
  'Ceramix Nano',
  'Pas de ref',
  'Équipement chaireside.',
  'assets/ceramix nano.jpg'
);


// ======================================================
// 7. METISMILE
// ======================================================

// METISMILE

add(
  'MetiSmile',
  'MetiSmile',
  'C6927',
  'Scanner facial 3D.',
  'assets/metismile .png'
);


// METISMILE MR

add(
  'MetiSmile',
  'MetiSmile-MR',
  'C010483',
  'Scanner facial avec suivi des mouvements mandibulaires.',
  'assets/metismile MR.jpg'
);


// ======================================================
// 8. CART E-MOTION
// ======================================================

// E-MOTION HP ELITE

add(
  'Cart',
  'e-Motion HP Elite',
  'SS2.10.00.0017',
  'Chariot tout-en-un pour Aoralscan Elite.',
  'assets/emotion.jpg'
);


// E-MOTION MAC ELITE

add(
  'Cart',
  'e-Motion Mac Elite',
  'SS2.10.00.0005',
  'Chariot tout-en-un avec Mac mini pour Aoralscan Elite.',
  'assets/emotion.jpg'
);


// ======================================================
// 9. SCANNERS LABORATOIRE
// ======================================================

// AUTOSCAN DS-EX PRO H

add(
  'Scanners labo',
  'AutoScan DS-EX Pro (H)',
  'C9385',
  'Scanner de laboratoire dentaire.',
  'assets/autoscan ds ex pro(H).png'
);


// AUTOSCAN DS-EX PRO C

add(
  'Scanners labo',
  'AutoScan DS-EX Pro (C)',
  'C9210',
  'Scanner de laboratoire dentaire.',
  'assets/autoscan ds ex pro(c).png'
);


// ======================================================
// 10. POST-TRAITEMENT
// ======================================================

// FABWASH

add(
  'Post-traitement',
  'FabWash',
  'C7126',
  'Station de lavage des impressions résine.',
  'assets/fabwash.jpg'
);


// FABCURE 2

add(
  'Post-traitement',
  'FabCure 2',
  'C5107',
  'Station de post-polymérisation.',
  'assets/fab cure 2.jpg'
);


// FABCURE N2

add(
  'Post-traitement',
  'FabCure N2',
  'C010443',
  'Station de post-polymérisation sous azote.',
  'assets/fab cure 2N.jpg'
);


// ======================================================
// 11. RÉSINES
// ======================================================

const resins = [];

function addResin(
  name,
  ref,
  usage,
  image
) {
  resins.push([name, usage]);

  add(
    'Résines',
    name,
    ref,
    'Résine SHINING 3D.',
    image,
    usage
  );
}


// ------------------------------------------------------
// RÉSINES POUR MODÈLES
// ------------------------------------------------------

addResin(
  'DM12',
  'M00002049',
  'Modèles',
  'assets/DM12.jpg'
);

addResin(
  'DM03',
  'M00003009',
  'Modèles',
  'assets/DM03.jpg'
);

addResin(
  'DM01',
  'M00004602',
  'Modèles',
  'assets/DM01.jpg'
);

addResin(
  'RM11',
  'M00005047',
  'Modèles',
  'assets/RM11.jpg'
);


// ------------------------------------------------------
// RÉSINE POUR COULÉE ET ARMATURES
// ------------------------------------------------------

addResin(
  'DC12',
  'M00002467',
  'Coulée et armatures',
  'assets/DC12.jpg'
);


// ------------------------------------------------------
// RÉSINE ORTHODONTIQUE
// ------------------------------------------------------

addResin(
  'OD02',
  'M00002465',
  'Modèles orthodontiques',
  'assets/OD02.jpg'
);


// ------------------------------------------------------
// RÉSINE POUR GUIDES CHIRURGICAUX
// ------------------------------------------------------

addResin(
  'SG01',
  'M00002406',
  'Guides chirurgicaux',
  'assets/SG01.jpg'
);


// ------------------------------------------------------
// RÉSINES POUR PROVISOIRES ET RESTAURATIONS
// ------------------------------------------------------

addResin(
  'TN11',
  'Selon teinte',
  'Provisoires et restaurations',
  'assets/TR01.jpg'
);

addResin(
  'Saremco Crowntec',
  'A1, A2, A3, A3.5, B1, Snow White',
  'inlay,Onlay Définitif et Couronne Provisoires',
  'assets/caremco crowntec.jpg'
);

addResin(
  'CB12',
  'Selon teinte',
  'Provisoires et restaurations',
  'assets/CB12.jpg'
);


// ------------------------------------------------------
// RÉSINES POUR PROTHÈSES AMOVIBLES
// ------------------------------------------------------

addResin(
  'DT02-LRP',
  'M00004722',
  'Prothèses amovibles',
  'assets/DT02.jpg'
);

addResin(
  'DT02-LT',
  'M00004723',
  'Prothèses amovibles',
  'assets/DT02.jpg'
);

addResin(
  'DT02-OR',
  'M00004724',
  'Prothèses amovibles',
  'assets/DT02.jpg'
);


// ======================================================
// 12. MARQUES D'IMPLANTS
// ======================================================

const brands = [
  'Straumann',
  'Nobel Biocare',
  'Neodent',
  'Dentsply Sirona',
  'Astra Tech',
  'Anthogyr',
  'BioHorizons',
  'Zimmer Biomet',
  'Camlog',
  'MegaGen',
  'Osstem',
  'Dentium',
  'Biotech Dental',
  'MIS',
  'Implant Direct',
  'Thommen',
  'Southern Implants',
  'Medentika'
];


// ======================================================
// 13. VARIABLES DE L'APPLICATION
// ======================================================

let section = 'Kits IPG';

let query = '';

let uses = new Set();

const $ = id => document.getElementById(id);


// ======================================================
// 14. NORMALISATION DES MOTS
// ======================================================

function norm(text) {
  return String(text)
    .toLowerCase()
    .normalize('NFD')
    .replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9]+/g, ' ')
    .trim();
}


// ======================================================
// 15. CALCUL DES ERREURS D'ORTHOGRAPHE
// ======================================================

function distance(a, b) {

  let previous = Array.from(
    { length: b.length + 1 },
    (_, i) => i
  );

  for (let i = 1; i <= a.length; i++) {

    let current = [i];

    for (let j = 1; j <= b.length; j++) {

      current[j] = Math.min(
        current[j - 1] + 1,
        previous[j] + 1,
        previous[j - 1] + (
          a[i - 1] === b[j - 1] ? 0 : 1
        )
      );

    }

    previous = current;
  }

  return previous[b.length];
}


// ======================================================
// 16. RECHERCHE INTELLIGENTE
// ======================================================

function match(text, search) {

  search = norm(search);
  text = norm(text);

  if (!search) {
    return true;
  }

  if (text.includes(search)) {
    return true;
  }

  return search.split(' ').every(word =>

    text.split(' ').some(value =>

      value.includes(word) ||

      (
        word.length >= 4 &&
        distance(word, value) <= 2
      )

    )

  );
}


// ======================================================
// 17. SÉCURISATION DU TEXTE HTML
// ======================================================

function esc(value) {

  return String(value).replace(
    /[&<>"']/g,
    character => ({
      '&': '&amp;',
      '<': '&lt;',
      '>': '&gt;',
      '"': '&quot;',
      "'": '&#39;'
    }[character])
  );

}


// ======================================================
// 18. AFFICHAGE DE L'APPLICATION
// ======================================================

function render() {

  // ----------------------------------------------------
  // AFFICHAGE DES 8 ONGLETS
  // ----------------------------------------------------

  $('tabs').innerHTML = tabs.map(([name, icon]) => `

    <button
      type="button"
      data-tab="${name}"
      class="${section === name ? 'active' : ''}"
      aria-pressed="${section === name}"
    >

      <span class="ico">${icon}</span>

      ${name}

    </button>

  `).join('');


  // ----------------------------------------------------
  // CHANGEMENT DE SECTION
  // ----------------------------------------------------

  $('tabs').querySelectorAll('button').forEach(button => {

    button.onclick = () => {

      section = button.dataset.tab;

      query = '';

      $('search').value = '';

      render();

    };

  });


  // ----------------------------------------------------
  // TITRE DE LA SECTION
  // ----------------------------------------------------

  $('title').textContent = section;


  // ----------------------------------------------------
  // OPTIONS ET FILTRES
  // ----------------------------------------------------

  let options = '';


  // FILTRES RÉSINES

  if (section === 'Résines') {

    const usages = [
      ...new Set(resins.map(resin => resin[1]))
    ];

    options = `

      <div class="notice">

        Choisissez une utilisation pour filtrer les résines.
        Vérifiez la compatibilité machine/résine auprès
        du fabricant.

      </div>

      <div class="check">

        ${usages.map(usage => `

          <label>

            <input
              type="checkbox"
              data-use="${usage}"
              ${uses.has(usage) ? 'checked' : ''}
            >

            ${usage}

          </label>

        `).join('')}

      </div>

    `;

  }


  // INFORMATION KITS IPG

  if (section === 'Kits IPG') {

    options = `

      <div class="notice">

        Recherche par marque d'implant disponible.

        Les correspondances entre les marques,
        les plateformes et les kits IPG doivent
        être vérifiées dans la documentation fabricant.

      </div>

    `;

  }


  $('options').innerHTML = options;


  // ----------------------------------------------------
  // GESTION DES CASES À COCHER
  // ----------------------------------------------------

  $('options')
    .querySelectorAll('[data-use]')
    .forEach(checkbox => {

      checkbox.onchange = () => {

        if (checkbox.checked) {

          uses.add(checkbox.dataset.use);

        } else {

          uses.delete(checkbox.dataset.use);

        }

        render();

      };

    });


  // ----------------------------------------------------
  // FILTRAGE DES PRODUITS
  // ----------------------------------------------------

  let found = items.filter(product => {

    const goodSection =
      product.section === section;

    const goodSearch = match(
      [
        product.name,
        product.ref,
        product.desc,
        product.usage
      ].join(' '),
      query
    );

    const goodUsage =
      section !== 'Résines' ||
      uses.size === 0 ||
      uses.has(product.usage);

    return (
      goodSection &&
      goodSearch &&
      goodUsage
    );

  });


  // ----------------------------------------------------
  // RECHERCHE PAR MARQUE D'IMPLANT
  // ----------------------------------------------------

  if (section === 'Kits IPG' && query.trim()) {

    const matchedBrands = brands.filter(brand =>
      match(brand, query)
    );

    const brandResults = matchedBrands.map(brand => ({

      section: 'Kits IPG',

      name: brand + ' : recherche par marque',

      ref: 'Correspondance non vérifiée',

      desc:
        'Choisir la plateforme implantaire puis vérifier ' +
        'le kit IPG exact dans la documentation SHINING 3D.',

      image: 'assets/kit-ipg.png'

    }));

    found = [
      ...brandResults,
      ...found
    ];

  }


  // ----------------------------------------------------
  // NOMBRE DE RÉSULTATS
  // ----------------------------------------------------

  $('summary').textContent =
    found.length + ' fiche(s)';


  // ----------------------------------------------------
  // CRÉATION DES FICHES PRODUITS
  // ----------------------------------------------------

  $('cards').innerHTML = found.map(product => `

    <article class="card">

      <div class="visual">

        ${
          product.image

            ? `

              <img
                src="${esc(product.image)}"
                alt="${esc(product.name)}"
                loading="lazy"
                onerror="this.replaceWith(
                  document.createTextNode('Photo indisponible')
                )"
              >

            `

            : `

              <div class="fallback">

                📷

                <br>

                Photo exacte à intégrer

              </div>

            `
        }

      </div>


      <div class="body">

        <h3>

          ${esc(product.name)}

        </h3>


        <p>

          ${esc(product.desc)}

        </p>


        ${
          product.usage

            ? `

              <p>

                <b>Utilisation :</b>

                ${esc(product.usage)}

              </p>

            `

            : ''
        }


        <div class="ref">

          <b>Réf. fabricant :</b>

          ${esc(product.ref)}

        </div>

      </div>

    </article>

  `).join('') || '<p>Aucun résultat.</p>';

}


// ======================================================
// 19. BARRE DE RECHERCHE
// ======================================================

$('search').addEventListener('input', event => {

  const position = event.target.selectionStart;

  query = event.target.value;

  render();

  $('search').focus();

  try {

    $('search').setSelectionRange(
      position,
      position
    );

  } catch (error) {

    // Certains navigateurs ne prennent pas
    // en charge le repositionnement du curseur.

  }

});


// ======================================================
// 20. DÉMARRAGE DE L'APPLICATION
// ======================================================

render();


// ======================================================
// 21. SERVICE WORKER PWA
// ======================================================

if ('serviceWorker' in navigator) {

  navigator.serviceWorker
    .register('./sw.js')
    .catch(error => {

      console.warn(
        'Service Worker non disponible :',
        error
      );

    });

}

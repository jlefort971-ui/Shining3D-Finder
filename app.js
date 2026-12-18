'use strict';
// SHINING3D FINDER - catalogue corrige, sans encadres jaunes.
const tabs = [
  ['Caméras IOS', 'assets/Logo-elite.png'],
  ['Kits IPG', 'assets/Logo-kit.png'],
  ['Impression 3D', 'assets/logo-print.png'],
  ['MetiSmile', 'assets/Logo-meti.png'],
  ['Cart', 'assets/logo-emotion.png'],
  ['Scanners labo', 'assets/Logo-Autoscan.png'],
  ['Post-traitement', 'assets/Logo-poste-traitement.png'],
  ['Résines', 'assets/Logo-resines.png']
];

const items = [];
const resins = [];
function add(section, name, ref, desc, image = '', usage = '') {
  items.push({section, name, ref, desc, image, usage});
}
function addResin(name, ref, usage, image) {
  resins.push([name, usage]);
  add('Résines', name, ref, 'Résine SHINING 3D.', image, usage);
}

// Produits : section | nom | reference | description | photo
const productRows = `
Caméras IOS|Aoralscan Elite Wireless|À confirmer|Scanner intraoral sans fil avec technologie IPG.|assets/shining elite ipg.jpg
Caméras IOS|Aoralscan Elf|C001801|Scanner intraoral.|assets/elf.png
Caméras IOS|Aoralscan Elite filaire|À confirmer|Scanner intraoral avec photogrammétrie IPG intégrée.|assets/ELITE FILAIRE .png
Caméras IOS|Aoralscan Elite Wireless Neo|C011695|Scanner intraoral sans fil. Configuration IPG à vérifier.|assets/neo.png
Caméras IOS|Aoralscan 3 filaire|C3143|Scanner intraoral filaire.|assets/aoral 3.png
Caméras IOS|Aoralscan 3 Wireless|C6267|Scanner intraoral sans fil.|assets/aoral 3.png
Impression 3D|AccuFab-Aris|C011740|Imprimante 3D dentaire.|assets/accufab aris.png
Impression 3D|AccuFab-F1|C010350|Imprimante 3D dentaire.|assets/accufab-f1.png
Impression 3D|AccuFab-CEL|C8910|Imprimante 3D dentaire.|assets/accufab cell.jpg
Impression 3D|Ceramix Nano|Pas de ref|Équipement chaireside.|assets/ceramix nano.jpg
MetiSmile|MetiSmile|C6927|Scanner facial 3D.|assets/metismile .png
MetiSmile|MetiSmile-MR|C010483|Scanner facial avec suivi des mouvements mandibulaires.|assets/metismile MR.jpg
Cart|e-Motion HP Elite|SS2.10.00.0017|Chariot tout-en-un pour Aoralscan Elite.|assets/emotion.jpg
Cart|e-Motion Mac Elite|SS2.10.00.0005|Chariot tout-en-un avec Mac mini pour Aoralscan Elite.|assets/emotion.jpg
Scanners labo|AutoScan DS-EX Pro (H)|C9385|Scanner de laboratoire dentaire.|assets/autoscan ds ex pro(H).png
Scanners labo|AutoScan DS-EX Pro (C)|C9210|Scanner de laboratoire dentaire.|assets/autoscan ds ex pro(c).png
Post-traitement|FabWash|C7126|Station de lavage des impressions résine.|assets/fabwash.jpg
Post-traitement|FabCure 2|C5107|Station de post-polymérisation.|assets/fab cure 2.jpg
Post-traitement|FabCure N2|C010443|Station de post-polymérisation sous azote.|assets/fab cure 2N.jpg`;
for (const row of productRows.trim().split('\n')) add(...row.split('|'));

const kitCodes = `A ZA00300 B ZA00299 C ZA00298 D ZA00297 E ZA00296 F ZA00295 G ZA00294 H ZA00293 I ZA00309 J ZA00310 K ZA00343 L ZA00342 D43-A ZA00352 D35-A ZA00355 D35-B ZA00351 M2-A ZA00350 D43-B ZA00439 D40-A ZA00398 D38M2-A ZA00441`;
const kitParts = kitCodes.split(' ');
for (let i = 0; i < kitParts.length; i += 2) {
  add('Kits IPG', 'Kit IPG ' + kitParts[i], kitParts[i + 1],
    'Kit de scanbodies codés IPG. Compatibilité implantaire à vérifier.', 'assets/kit-ipg.png');
}
add('Kits IPG', 'Scanflags / Cap Scanbody', 'Selon le set', 'Cap Scanbody pour photogrammétrie IPG.', 'assets/scanflag only.png');
add('Kits IPG', 'Vis détachables', 'Selon le set', 'Vis pour scanbodies codés IPG.', 'assets/vis-detachables.png');

const resinRows = `DM12|M00002049|Modèles|assets/DM12.jpg
DM03|M00003009|Modèles|assets/DM03.jpg
DM01|M00004602|Modèles|assets/DM01.jpg
RM11|M00005047|Modèles|assets/RM11.jpg
DC12|M00002467|Coulée et armatures|assets/DC12.jpg
OD02|M00002465|Modèles orthodontiques|assets/OD02.jpg
SG01|M00002406|Guides chirurgicaux|assets/SG01.jpg
TN11|Selon teinte|Provisoires et restaurations|assets/TR01.jpg
Saremco Crowntec|A1, A2, A3, A3.5, B1, Snow White|inlay,Onlay Définitif et Couronne Provisoires|assets/caremco crowntec.jpg
CB12|A1/A2/A3/A3.5/B1/B2/B3|Provisoires et restaurations|assets/CB12.png
DT02-LRP|M00004722|Prothèses amovibles|assets/DT02.jpg
DT02-LT|M00004723|Prothèses amovibles|assets/DT02.jpg
DT02-OR|M00004724|Prothèses amovibles|assets/DT02.jpg`;
for (const row of resinRows.split('\n')) addResin(...row.split('|'));

// References kits et vis detachables, conservees du catalogue fourni.
const kitRefs = {
  'D48-A':'ZA00300','D48-B':'ZA00299','D48-C':'ZA00298','D48-D':'ZA00297',
  'D48-E':'ZA00296','D48-F':'ZA00295','D48-G':'ZA00294','D48-H':'ZA00293',
  'D48-I':'ZA00309','D48-J':'ZA00310','D48-K':'ZA00343','D48-L':'ZA00342',
  'D43-A':'ZA00352','D35-A':'ZA00355','D35-B':'ZA00351','D48M2-A':'ZA00350',
  'D43-B':'ZA00439','D40-A':'ZA00398','D38M2-A':'ZA00441','D40-B':'À confirmer'
};
const screwRefs = {
  'D48-A':'ZA01028','D48-B':'ZA01029','D48-C':'ZA01030','D48-D':'ZA01031',
  'D48-E':'ZA01032','D48-F':'ZA01034','D48-G':'ZA01033','D48-H':'ZA01035',
  'D48-I':'ZA01036','D48-J':'ZA01037','D48-K':'ZA01070','D48-L':'ZA01069',
  'D43-A':'ZA01179','D35-A':'ZA01180','D35-B':'ZA01181','D48M2-A':'ZA01182',
  'D43-B':'ZA01230','D40-A':'ZA01231','D38M2-A':'ZA01232','D40-B':'À confirmer'
};

// Correspondances marque | kit : une ligne par correspondance du code original.
const ipgRows = `
A2 Implant|D43-A
AB Dent|D48-A
Abutments4Life|D48-C
ACH Medical|D48-A
ADIN|D48-A
AISER SA|D48-A
Alpha Dent|D48-A
Alphabio|D48-A
Alphabio (Classic MUA)|D48-I
Alphabio (MUA 3,5 mm)|D35-A
Ankylos (Balance Base Abutment C)|D43-A
Anthogyr|D48-A
Anthogyr (Axiom Multi-Unit MU N)|D40-B
Argon|D48-A
ARUM Dentistry|D48-C
ASTEM|D48-A
Astra-EV|D48-A
Astra-EV|D48-D
Avinent|D48-A
Avinent|D48-D
Avinent (SLIM 3.6 Uniblock)|D35-B
B&B|D48-A
B&B|D48-D
B&B (Monoblock M16)|D48-G
BEGO|D48-F
BHS30 (Slim MU Paltop Series)|D40-A
Bilimplant|D48-D
Bio3|D43-B
Bioconcept|D48-A
BioHorizon|D48-A
Bioinfinity|D48-A
Bioinfinity|D48-D
Biomax|D48-A
Bioner|D48-A
Bioner (MUA 3,5 mm)|D35-A
BIOSTI|D48-A
BIOSTI|D48-D
Biotech Dental|D48-A
Bredent (copySKY uni.cone)|D48-H
BTI|D48-A
BTI|D48-D
BTI (certaines références MULTI-IM Ø3,5)|D35-A
BTK|D48-A
C-TECH|D48-A
C-TECH (OMNI)|D48-C
Camlog|D48-A
Camlog (CON ELOG bar abutment 4,3 mm)|D43-B
Cortex|D48-A
Cowellmedi|D48-C
CRS|D48-D
Cybermed|D48-G
Dentis|D48-A
Dentium|D48-C
DESS|D48-A
DIO|D48-E
Ditron|D48-A
Ditron (tissue level)|D48-K
DTI|D48-A
DTI|D48-D
ETK / Lyra|D48-A
Evoss Inplant|D48-G
EXAKTUS|D48-A
Forever|D48-A
Galimplant|D48-A
Galimplant (MUSR transepithelial Ø4,8 ROTA)|D48M2-A
Global D (conique 4,3 mm, version standard)|D48-I
Global D (conique 4,7 mm)|D48-B
GMI|D48-A
HIOSSEN|D48-A
i-LiNQ|D48-A
IBODONTIT|D48-A
ICX|D48-A
IDI (IDUnit M1.6)|D48-G
iml|D48-A
iml (+)|D48-G
Implance-Aggressor|D48-G
Implant Direct (screw-indirect implant)|D48-K
ImplantDirect|D48-A
Implantswiss|D48-G
Inserta (PROFILO MUA)|D38M2-A
IPD|D48-A
IZEN|D48-A
JDentalCare|D48-A
Kinetical|D48-G
LASAK|D48-A
Macross|D48-G
Mech & Human|D48-A
Medentika|D48-A
Megagen (AXA)|D48-L
Megagen (N-type)|D48-A
Megagen (S-type)|D48-B
Meisinger|D48-A
Meisinger|D48-D
Microdent|D48-A
Microdent|D48-D
MIS|D48-G
ML (Mini Pilar Plat 4.0)|D48M2-A
MODE|D48-A
MPI|D48-A
MPI|D48-D
MSDI|D48-G
Neo Biotech|D48-A
Neodent|D48-A
Neodent (GM Micro)|D35-A
Neokings|D48-A
Neokings (Micro MUA)|D35-A
Neoss|D48M2-A
New Ancorvis|D48-A
Nobel Biocare|D48-A
Noris|D48-A
NOTCH|D48-A
NTA|D48-A
Nucleoss|D48-G
Osstem|D48-A
Paltop|D48-C
Prodent Italia|D48-A
Rex Implant|D48-G
Ritter (vis 1.4)|D48-A
Ritter (vis 1.6)|D48-G
SGS Dental|D48-A
SIC (barre et bridge)|D48-J
SIN|D48-A
SIN (Conical Strong SW, hexagone interne)|D48-B
SIS|D48-A
Southern Implants|D48-A
Straumann (SRA Ø4,6, ancien et nouveau design)|D48-D
Surcam (PRO.GRIP)|D48-C
Surcam (PRO.SEAL)|D48-A
Sweden & Martina|D48-A
Thommen Medical|D48-A
Ticare|D48-A
Trausim|D48-A
Tree-Oss|D48-A
TRI (matrix P37/P45)|D48-A
TRI (Performance line)|D48-C
TRINITY|D48-A
VITRONEX|D48-A
VP Innovato Holdings (iBASE)|D48-G
Warantec (IU et IT, InEx MUA 5.0)|D48M2-A
Wego|D48-G
XGATE|D48-A
XIVE|D48-G
ZimVie|D48-A
Zirkonzahn|D48-G`;
const ipgCompatibilities = ipgRows.trim().split('\n').map(row => {
  const [marque, kit] = row.split('|');
  return {marque, kit, referenceKit:kitRefs[kit], referenceVis:screwRefs[kit]};
});
for (const c of ipgCompatibilities) {
  add('Kits IPG', c.marque + ' | Kit ' + c.kit, c.referenceKit,
    'Kit : ' + c.kit + ' | Vis détachables : ' + c.referenceVis + ' (lot de 9).',
    'assets/kit-ipg.png');
}

// Fiches techniques des imprimantes (donnees du code fourni).
const printerSpecs = {
  'AccuFab-Aris': {
    description:'Imprimante LCD 4K compacte pour les travaux dentaires au cabinet.',
    dimensions:'257 × 236 × 364 mm', poids:'8,5 kg', plateau:'Surface : 130 × 80 mm (hauteur utile à vérifier)',
    technologie:'LCD 4K, 405 nm', precision:'Pixel 34 µm', couches:'50 à 100 µm',
    fonctions:'Plateau chauffant à 30 °C, nivellement automatique, USB / Wi-Fi / Ethernet.',
    applications:['Modèles dentaires et orthodontiques','Guides chirurgicaux','Gouttières et attelles','Restaurations et prothèses selon profils validés'],
    resines:'Modèles, guides chirurgicaux, gouttières, provisoires et prothèses. Vérifier chaque profil dans AccuWare / SHINING Flow.',
    doc:'https://www.shining3ddental.com/fr/imprimante-3d-dentaire/accufab-aris'
  },
  'AccuFab-F1': {
    description:'Imprimante DLP haute précision pour restaurations et résines chargées.',
    dimensions:'330 × 350 × 575 mm', poids:'23 kg', plateau:'144 × 81 × 75 mm',
    technologie:'DLP, 405 nm', precision:'±25 µm', couches:'50 à 100 µm',
    fonctions:'Double chauffage, USB / Wi-Fi / Ethernet.',
    applications:['Couronnes et bridges','Restaurations définitives et provisoires','Guides chirurgicaux','Gouttières et attelles','Prothèses All-on-X'],
    resines:'Résines permanentes chargées en céramique, provisoires, guides, gouttières et modèles avec profil validé.',
    doc:'https://www.shining3ddental.com/fr/imprimante-3d-dentaire/accufab-f1'
  },
  'AccuFab-CEL': {
    description:'Imprimante LCD polyvalente pour cabinet et laboratoire.',
    dimensions:'360 × 360 × 530 mm', poids:'22 kg', plateau:'Petit : 70 × 70 × 180 mm ; grand : 192 × 120 × 180 mm',
    technologie:'LCD / CPL, 405 nm', precision:'35 µm', couches:'50 à 100 µm',
    fonctions:'Contrôle température et humidité, USB / Wi-Fi / Ethernet.',
    applications:['Modèles et orthodontie','Guides chirurgicaux','Couronnes et bridges','Gouttières','Prothèses amovibles'],
    resines:'Gamme SHINING Dent et partenaires selon profils validés.',
    doc:'https://www.shining3ddental.com/fr/imprimante-3d-dentaire/accufab-cel'
  },
  'Ceramix Nano': {
    description:'Micro-imprimante à capsules pour restaurations au fauteuil.',
    dimensions:'87 × 131 × 275,5 mm', poids:'2 kg', plateau:'Jusqu’à 3 couronnes par capsule ; bridge jusqu’à 38 mm selon indication.',
    technologie:'APS, 405 nm', precision:'Selon protocole et matériau', couches:'50 à 100 µm',
    fonctions:'Capsules pré-dosées, polymérisation intégrée.',
    applications:['Couronnes provisoires','Facettes définitives','Inlays / onlays définitifs','Bridges courts selon indication'],
    resines:'Capsules LumiCera et SAREMCO CROWNTEC selon indication et disponibilité ; flacons classiques non interchangeables.',
    doc:'https://www.shining3ddental.com/fr/imprimante-3d-dentaire/ceramix-nano'
  }
};

// Chaque fiche comporte quatre champs : description, applications, conseils, lien.
const detailData = {
  'Aoralscan Elite filaire': [
    'Scanner intraoral filaire avec photogrammétrie IPG.',
    'Empreintes dentaires et flux implantaires All-on-X.',
    'Contrôler les kits IPG et la configuration logicielle.',
    'https://www.shining3ddental.com/fr/scanner-intra-oral'
  ],
  'Aoralscan Elite Wireless': [
    'Scanner intraoral sans fil avec IPG.',
    'Empreintes et implants All-on-X.',
    'Vérifier les kits IPG selon le pilier MUA.',
    'https://www.shining3ddental.com/fr/scanner-intra-oral/aoralscan-elite-wireless'
  ],
  'Aoralscan 3 filaire': [
    'Scanner intraoral filaire.',
    'Couronnes, bridges, implants et orthodontie.',
    'Pas de fonction IPG annoncée.',
    'https://www.shining3ddental.com/fr/scanner-intra-oral'
  ],
  'Aoralscan 3 Wireless': [
    'Scanner intraoral sans fil.',
    'Restaurations, implantologie et orthodontie.',
    'Vérifier les spécifications fabricant.',
    'https://www.shining3ddental.com/fr/scanner-intra-oral/aoralscan-3-wireless'
  ],
  'Aoralscan Elf': [
    'Scanner intraoral compact USB-C.',
    'Empreintes et occlusion.',
    'Vérifier les embouts compatibles.',
    'https://www.shining3ddental.com/fr/scanner-intra-oral/aoralscan-elf'
  ],
  'Aoralscan Elite Wireless Neo': [
    'Scanner intraoral sans fil de la gamme Elite.',
    'Empreintes dentaires.',
    'Fonctionnalités IPG selon configuration à confirmer.',
    'https://support.shining3ddental.com/en/support/solutions'
  ],
  'AutoScan DS-EX Pro (H)': [
    'Scanner de laboratoire.',
    'Numérisation de modèles et dies.',
    `Caractéristiques techniques :

• Deux caméras 5MP
• Précision annoncée de 8 µm
• Scan des faux-moignons (Post & Core)
• Mode HDR pour les matériaux translucides
• Adapté aux travaux implantaires exigeants`,
    'https://support.shining3ddental.com/en/support/solutions'
  ],
  'AutoScan DS-EX Pro (C)': [
    'Scanner de laboratoire.',
    'Numérisation de modèles dentaires.',
   `Caractéristiques techniques :

• Deux caméras 2.4 MP
• Précision annoncée de 10 µm
• Scan des modèles, dies et empreintes
• Scan des textures couleur
• Scan d'articulateurs statique et dynamique
• Ne prend pas en charge le workflow Post & Core`,
    'https://support.shining3ddental.com/en/support/solutions'
  ],
  'FabWash': [
    'Station automatisée de lavage des impressions 3D dentaires.',
    'Nettoyage des pièces imprimées afin d’éliminer la résine non polymérisée avant la post-polymérisation.',
    'Utiliser les solvants compatibles et respecter les durées de lavage recommandées pour chaque résine.',
    'https://support.shining3ddental.com/en/support/solutions'
  ],
  'FabCure 2': [
    'Station de post-polymérisation UV pour les impressions 3D dentaires.',
    'Post-polymérisation des modèles, guides chirurgicaux, gouttières et autres pièces selon les matériaux compatibles.',
    'Finaliser la polymérisation après lavage et séchage. Respecter les programmes validés pour chaque résine.',
    'https://support.shining3ddental.com/en/support/solutions'
  ],
  'FabCure N2': [
    'Station de post-polymérisation sous atmosphère d’azote.',
    'Post-polymérisation des restaurations dentaires et autres résines compatibles.',
    'L’azote contribue à limiter l’inhibition de polymérisation par l’oxygène en surface. Respecter les programmes validés.',
    'https://support.shining3ddental.com/en/support/solutions'
  ]
};

// Dimensions constructeur des equipements de post-traitement.
// Format : largeur x profondeur x hauteur.
const postTreatmentDimensions = {
  'FabWash': {
    dimensions: '340 × 303 × 450 mm',
    poids: '15 kg',
    complement: 'Hauteur avec couvercle ouvert : 750 mm. Taille maximale des pièces : 199 × 124 × 180 mm.'
  },
  'FabCure 2': {
    dimensions: '290 × 290 × 367,5 mm',
    poids: '10,5 kg',
    complement: 'Volume de polymérisation : diamètre 210 mm × hauteur 180 mm.'
  },
  'FabCure N2': {
    dimensions: '346 × 307 × 308 mm',
    poids: '15,5 kg',
    complement: 'Plateau tournant : diamètre 150 mm. Hauteur maximale des pièces : 72 mm.'
  }
};

const resinDetails = {
  DM12:'Résine pour modèles dentaires.',
  DM03:'Résine pour modèles dentaires.',
  DM01:'Résine pour modèles dentaires.',
  RM11:'Résine pour modèles.',
  DC12:'Résine pour coulée et armatures.',
  OD02:'Résine pour modèles orthodontiques.',
  SG01:'Résine pour guides chirurgicaux.',
  TN11:'Résine pour provisoires et restaurations.',
  'Saremco Crowntec':'Matériau de restauration selon indications SAREMCO.',
  CB12:'Résine pour provisoires et restaurations.',
  'DT02-LRP':'Résine pour prothèses amovibles, variante LRP.',
  'DT02-LT':'Résine pour prothèses amovibles, variante LT.',
  'DT02-OR':'Résine pour prothèses amovibles, variante OR.'
};
for (const [name, desc] of Object.entries(resinDetails)) {
  const product = items.find(p => p.section === 'Résines' && p.name === name);
  detailData[name] = [
    desc,
    'Utilisation : ' + (product ? product.usage : 'Selon indication'),
    'Valider la compatibilité machine/résine et le post-traitement.',
    'https://support.shining3ddental.com/en/support/solutions'
  ];
}

// Trois modules MetiSmile, affiches sous les cartes produits.
const metismileModules = [
  {
    titre:'Suivi des mouvements mandibulaires',
    introduction:'Enregistrement en 3D des mouvements réels de la mandibule du patient.',
    description:'Le praticien place les marqueurs sur le patient et enregistre les déplacements mandibulaires.',
    points:['Ouverture et fermeture de la bouche','Propulsion mandibulaire','Latéralité droite','Latéralité gauche','Mouvements en occlusion'],
    interet:'Obtenir une représentation numérique du fonctionnement mandibulaire plutôt que de travailler uniquement avec une empreinte statique.'
  },
  {
    titre:'Analyse des trajectoires mandibulaires',
    introduction:'Analyse et visualisation détaillée des mouvements mandibulaires.',
    description:'Le logiciel permet d’étudier les trajectoires et les déplacements dans différents plans anatomiques.',
    points:['Étude des trajectoires des condyles','Observation des déplacements des incisives','Analyse des mouvements dans les différents plans anatomiques','Étude de la symétrie des mouvements','Superposition des données CBCT pour enrichir l’analyse anatomique'],
    interet:'Aider le praticien à étudier les troubles de l’ATM, les déséquilibres fonctionnels et les problématiques occlusales complexes, notamment en réhabilitation occlusale.'
  },
  {
    titre:'Relation intermaxillaire optimale',
    introduction:'Détermination d’une relation intermaxillaire adaptée au patient pour préparer une restauration prothétique.',
    description:'Deux grandes applications selon la situation clinique :',
    points:['Patient denté : aider à déterminer une relation intermaxillaire pour les gouttières et les réhabilitations occlusales','Patient édenté : faciliter la détermination de la relation entre les arcades pour les prothèses complètes'],
    interet:'Faciliter le transfert des informations vers le laboratoire et les logiciels de conception.'
  }
];

// Etat et fonctions utilitaires.
let section = 'Kits IPG';
let query = '';
let uses = new Set();
let activeMetismileModule = 0;
const $ = id => document.getElementById(id);
const esc = value => String(value ?? '').replace(/[&<>"']/g, char => ({
  '&':'&amp;', '<':'&lt;', '>':'&gt;', '"':'&quot;', "'":'&#39;'
}[char]));
const norm = value => String(value ?? '').toLowerCase().normalize('NFD')
  .replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]+/g, ' ').trim();
function distance(a, b) {
  let previous = Array.from({length:b.length + 1}, (_, i) => i);
  for (let i = 1; i <= a.length; i++) {
    const current = [i];
    for (let j = 1; j <= b.length; j++) {
      current[j] = Math.min(current[j - 1] + 1, previous[j] + 1,
        previous[j - 1] + (a[i - 1] === b[j - 1] ? 0 : 1));
    }
    previous = current;
  }
  return previous[b.length];
}
function match(text, search) {
  const a = norm(text);
  const b = norm(search);
  return !b || a.includes(b) || b.split(' ').every(word =>
    a.split(' ').some(value => value.includes(word) ||
      (word.length >= 4 && distance(word, value) <= 2)));
}

// Styles des fenetres et des sous-onglets. Aucun encadre jaune.
const style = document.createElement('style');const multilineStyle = document.createElement('style');

multilineStyle.textContent = `
  .finder-dialog p {
    white-space: pre-line;
  }
`;

document.head.appendChild(multilineStyle);
style.textContent = `
  .menu-logo { width:38px; height:38px; object-fit:contain; }
  .finder-more { margin-top:12px; background:#008CDE; color:#fff; border:0; border-radius:9px; padding:10px 14px; cursor:pointer; font-weight:600; }
  .finder-dialog { border:0; border-radius:15px; max-width:min(720px,94vw); width:100%; max-height:90vh; padding:0; background:#fff; color:#202b38; }
  .finder-dialog::backdrop { background:#101b2dcc; }
  .finder-dialog>div { padding:20px; max-height:85vh; overflow:auto; }
  .finder-dialog p { line-height:1.5; }
  .finder-dialog a { color:#075da8; overflow-wrap:anywhere; }
  .finder-dialog img { max-width:100%; max-height:70vh; object-fit:contain; }
  .finder-close { float:right; padding:8px 12px; border-radius:8px; border:1px solid #999; background:white; cursor:pointer; }
  .finder-zoom { cursor:zoom-in; border:0; background:transparent; padding:0; display:block; width:100%; }
  .metismile-modules { margin:22px 0 24px; }
  .metismile-tabs { display:grid; grid-template-columns:repeat(3,minmax(0,1fr)); gap:10px; margin-bottom:14px; }
  .metismile-tab { padding:14px 10px; background:#fff; color:#006BB3; border:1px solid #B8DDF5; border-radius:12px; font:inherit; font-weight:600; cursor:pointer; }
  .metismile-tab.active { background:#008CDE; color:#fff; border-color:#008CDE; }
  .metismile-panel { background:white; border:1px solid #D5E8F5; border-radius:15px; padding:22px; box-shadow:0 3px 12px #173f5d0b; }
  .metismile-panel h3 { color:#006BB3; margin-top:0; }
  .metismile-panel li { margin-bottom:9px; line-height:1.5; }
  .metismile-benefit { background:#E3F3FF; border-left:4px solid #008CDE; padding:14px; border-radius:8px; margin-top:18px; line-height:1.5; }
  @media(max-width:640px) { .metismile-tabs { grid-template-columns:1fr; } .metismile-tab { text-align:left; } .metismile-panel { padding:16px; } }
`;
document.head.appendChild(style);

const dialog = document.createElement('dialog');
dialog.className = 'finder-dialog';
document.body.appendChild(dialog);
function closeDialog() {
  if (typeof dialog.close === 'function') dialog.close();
  else dialog.removeAttribute('open');
}
function show(content) {
  dialog.innerHTML = `<div><button type="button" class="finder-close">✕ Fermer</button>${content}</div>`;
  dialog.querySelector('.finder-close').addEventListener('click', closeDialog);
  if (typeof dialog.showModal === 'function') dialog.showModal();
  else dialog.setAttribute('open', '');
}
dialog.addEventListener('click', event => {
  if (event.target === dialog) closeDialog();
});
function openDetails(name) {
  const p = printerSpecs[name];
  if (p) {
    const specs = [
      ['Dimensions machine',p.dimensions], ['Poids',p.poids],
      ['Plateau / volume utile',p.plateau], ['Technologie',p.technologie],
      ['Précision',p.precision], ['Épaisseur de couche',p.couches], ['Équipements',p.fonctions]
    ];
    show(`<h2>${esc(name)}</h2><p>${esc(p.description)}</p>
      <h3>Caractéristiques techniques</h3><dl>
      ${specs.map(([label,value]) => `<dt><b>${esc(label)}</b></dt><dd>${esc(value)}</dd>`).join('')}
      </dl><h3>Applications</h3><ul>
      ${p.applications.map(value => `<li>${esc(value)}</li>`).join('')}
      </ul><h3>Résines</h3><p>${esc(p.resines)}</p>
      <p>Vérifier le profil machine/résine et le protocole fabricant.</p>
      <a href="${esc(p.doc)}" target="_blank" rel="noopener noreferrer">Documentation fabricant ↗</a>`);
    return;
  }
  const d = detailData[name];
  if (d) {
    const machine = postTreatmentDimensions[name];
    const dimensionsHTML = machine ? `
      <h3>Dimensions et encombrement</h3>
      <p><strong>Dimensions (L × P × H) :</strong> ${esc(machine.dimensions)}</p>
      <p><strong>Poids :</strong> ${esc(machine.poids)}</p>
      <p>${esc(machine.complement)}</p>` : '';
    show(`<h2>${esc(name)}</h2><p>${esc(d[0])}</p>
      ${dimensionsHTML}
      <h3>Applications</h3><p>${esc(d[1])}</p>
      <h3>À savoir</h3><p>${esc(d[2])}</p>
      <a href="${esc(d[3])}" target="_blank" rel="noopener noreferrer">Documentation fabricant ↗</a>`);
  }
}

function renderMetismileModules() {
  // Retirer le panneau precedent quand on change de section.
  document.querySelectorAll('.metismile-modules').forEach(el => el.remove());
  if (section !== 'MetiSmile') return;

  const container = document.createElement('div');
  container.className = 'metismile-modules';
  // Les sous-onglets sont en BAS, apres les deux fiches produits.
  $('cards').after(container);

  function displayModule() {
    const module = metismileModules[activeMetismileModule];
    container.innerHTML = `
      <div class="metismile-tabs" role="tablist" aria-label="Fonctions MetiSmile">
        ${metismileModules.map((item, index) => `
          <button type="button" role="tab" class="metismile-tab ${index === activeMetismileModule ? 'active' : ''}"
            aria-selected="${index === activeMetismileModule}" data-module="${index}">
            ${esc(item.titre)}
          </button>`).join('')}
      </div>
      <div class="metismile-panel" role="tabpanel">
        <h3>${esc(module.titre)}</h3>
        <p><strong>${esc(module.introduction)}</strong></p>
        <p>${esc(module.description)}</p>
        <h4>Fonctionnalités</h4>
        <ul>${module.points.map(point => `<li>${esc(point)}</li>`).join('')}</ul>
        <div class="metismile-benefit"><strong>Intérêt clinique :</strong><br>${esc(module.interet)}</div>
      </div>`;
    container.querySelectorAll('[data-module]').forEach(button => {
      button.addEventListener('click', () => {
        activeMetismileModule = Number(button.dataset.module);
        displayModule();
      });
    });
  }
  displayModule();
}

function render() {  // Afficher la recherche uniquement dans Kits IPG
  const searchBar = document.getElementById('search');

  if (section === 'Kits IPG') {
    searchBar.style.display = 'block';
  } else {
    searchBar.style.display = 'none';
  }
  // Menu principal.
  $('tabs').innerHTML = tabs.map(([name, icon]) => `
    <button type="button" data-tab="${esc(name)}" class="${section === name ? 'active' : ''}"
      aria-pressed="${section === name}">
      <span class="ico"><img src="${esc(icon)}" alt="" class="menu-logo"></span>
      ${esc(name)}
    </button>`).join('');
  $('tabs').querySelectorAll('button').forEach(button => {
    button.addEventListener('click', () => {
      section = button.dataset.tab;
      query = '';
      $('search').value = '';
      render();
    });
  });
  $('title').textContent = section;

  // Filtres des resines sans texte ni encadre jaune.
  $('options').innerHTML = '';
  if (section === 'Résines') {
    const usages = [...new Set(resins.map(resin => resin[1]))];
    $('options').innerHTML = `<div class="check">
      ${usages.map(usage => `<label>
        <input type="checkbox" data-use="${esc(usage)}" ${uses.has(usage) ? 'checked' : ''}>
        ${esc(usage)}
      </label>`).join('')}
    </div>`;
    $('options').querySelectorAll('[data-use]').forEach(checkbox => {
      checkbox.addEventListener('change', () => {
        if (checkbox.checked) uses.add(checkbox.dataset.use);
        else uses.delete(checkbox.dataset.use);
        render();
      });
    });
  }

  // Recherche dans les produits.
  const found = items.filter(product =>
    product.section === section &&
    match([product.name, product.ref, product.desc, product.usage].join(' '), query) &&
    (section !== 'Résines' || uses.size === 0 || uses.has(product.usage))
  );
  $('summary').textContent = found.length + ' fiche(s)';
  $('cards').innerHTML = found.map(product => `
    <article class="card">
      <div class="visual">
        ${product.image
          ? `<img src="${esc(product.image)}" alt="${esc(product.name)}" loading="lazy">`
          : '<div class="fallback">Photo exacte à intégrer</div>'}
      </div>
      <div class="body">
        <h3>${esc(product.name)}</h3>
        <p>${esc(product.desc)}</p>
        ${product.usage ? `<p><b>Utilisation :</b> ${esc(product.usage)}</p>` : ''}
        <div class="ref"><b>Réf. fabricant :</b> ${esc(product.ref)}</div>
        ${printerSpecs[product.name] || detailData[product.name]
          ? `<button type="button" class="finder-more" data-detail="${esc(product.name)}">
              ${printerSpecs[product.name] ? 'Voir la fiche technique' : 'Voir le descriptif'}
             </button>`
          : ''}
      </div>
    </article>`).join('') || '<p>Aucun résultat.</p>';

  // Images manquantes.
  $('cards').querySelectorAll('.visual img').forEach(img => {
    img.addEventListener('error', () => {
      img.replaceWith(document.createTextNode('Photo indisponible'));
    }, {once:true});
  });
  // Boutons de descriptif.
  $('cards').querySelectorAll('[data-detail]').forEach(button => {
    button.addEventListener('click', () => openDetails(button.dataset.detail));
  });
  // Zoom sur les photos des chariots.
  if (section === 'Cart') {
    $('cards').querySelectorAll('.card').forEach(card => {
      const img = card.querySelector('.visual img');
      if (!img) return;
      const title = card.querySelector('h3').textContent;
      const button = document.createElement('button');
      button.type = 'button';
      button.className = 'finder-zoom';
      button.setAttribute('aria-label', 'Agrandir ' + title);
      img.replaceWith(button);
      button.appendChild(img);
      button.addEventListener('click', () => show(`<h2>${esc(title)}</h2>
        <img src="${esc(img.getAttribute('src'))}" alt="${esc(title)}">`));
    });
  }
  renderMetismileModules();
}

$('search').addEventListener('input', event => {
  query = event.target.value;
  render();
});
render();
// Pas de nouvel enregistrement de Service Worker pendant le diagnostic iPhone.

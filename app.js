// ======================================================
// SHINING3D FINDER
// CATALOGUE PRODUITS
// ======================================================


// ======================================================
// 1. MENU PRINCIPAL : 8 SECTIONS
// ======================================================

// ======================================================
// LOGOS PERSONNALISÉS DES 8 SECTIONS
// ======================================================

const tabs = [

  ['Caméras IOS', 'assets/Logo-elite.png'],

  ['Kits IPG', 'assets/Logo-kit.png'],

  ['Impression 3D', 'assets/logo-imprimante.'],

  ['MetiSmile', 'assets/Logo-meti.png'],

  ['Cart', 'assets/logo-ordinateur.'],

  ['Scanners labo', 'assets/Logo-Autoscan.png'],

  ['Post-traitement', 'assets/Logo-poste-traitement.png'],

  ['Résines', 'assets/Logo-resines.png']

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
  'assets/scanflag only.png'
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
// CORRESPONDANCES IPG PAR MARQUE ET PAR INTERFACE MUA
// Source : Guide des Kits IPG par marque.pdf, pages 1 a 5
// Ne pas selectionner un kit sur la marque seule.
// ======================================================

const ipgCompatibilities = [
  {"marque": "A2 Implant", "kit": "D43-A", "referenceKit": "ZA00352", "referenceVis": "ZA01179"},
  {"marque": "AB Dent", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Abutments4Life", "kit": "D48-C", "referenceKit": "ZA00298", "referenceVis": "ZA01030"},
  {"marque": "ACH Medical", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "ADIN", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "AISER SA", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Alpha Dent", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Alphabio", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Alphabio (Classic MUA)", "kit": "D48-I", "referenceKit": "ZA00309", "referenceVis": "ZA01036"},
  {"marque": "Alphabio (MUA 3,5 mm)", "kit": "D35-A", "referenceKit": "ZA00355", "referenceVis": "ZA01180"},
  {"marque": "Ankylos (Balance Base Abutment C)", "kit": "D43-A", "referenceKit": "ZA00352", "referenceVis": "ZA01179"},
  {"marque": "Anthogyr", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Anthogyr (Axiom Multi-Unit MU N)", "kit": "D40-B", "referenceKit": "À confirmer", "referenceVis": "À confirmer"},
  {"marque": "Argon", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "ARUM Dentistry", "kit": "D48-C", "referenceKit": "ZA00298", "referenceVis": "ZA01030"},
  {"marque": "ASTEM", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Astra-EV", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Astra-EV", "kit": "D48-D", "referenceKit": "ZA00297", "referenceVis": "ZA01031"},
  {"marque": "Avinent", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Avinent", "kit": "D48-D", "referenceKit": "ZA00297", "referenceVis": "ZA01031"},
  {"marque": "Avinent (SLIM 3.6 Uniblock)", "kit": "D35-B", "referenceKit": "ZA00351", "referenceVis": "ZA01181"},
  {"marque": "B&B", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "B&B", "kit": "D48-D", "referenceKit": "ZA00297", "referenceVis": "ZA01031"},
  {"marque": "B&B (Monoblock M16)", "kit": "D48-G", "referenceKit": "ZA00294", "referenceVis": "ZA01033"},
  {"marque": "BEGO", "kit": "D48-F", "referenceKit": "ZA00295", "referenceVis": "ZA01034"},
  {"marque": "BHS30 (Slim MU Paltop Series)", "kit": "D40-A", "referenceKit": "ZA00398", "referenceVis": "ZA01231"},
  {"marque": "Bilimplant", "kit": "D48-D", "referenceKit": "ZA00297", "referenceVis": "ZA01031"},
  {"marque": "Bio3", "kit": "D43-B", "referenceKit": "ZA00439", "referenceVis": "ZA01230"},
  {"marque": "Bioconcept", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "BioHorizon", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Bioinfinity", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Bioinfinity", "kit": "D48-D", "referenceKit": "ZA00297", "referenceVis": "ZA01031"},
  {"marque": "Biomax", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Bioner", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Bioner (MUA 3,5 mm)", "kit": "D35-A", "referenceKit": "ZA00355", "referenceVis": "ZA01180"},
  {"marque": "BIOSTI", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "BIOSTI", "kit": "D48-D", "referenceKit": "ZA00297", "referenceVis": "ZA01031"},
  {"marque": "Biotech Dental", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Bredent (copySKY uni.cone)", "kit": "D48-H", "referenceKit": "ZA00293", "referenceVis": "ZA01035"},
  {"marque": "BTI", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "BTI", "kit": "D48-D", "referenceKit": "ZA00297", "referenceVis": "ZA01031"},
  {"marque": "BTI (certaines références MULTI-IM Ø3,5)", "kit": "D35-A", "referenceKit": "ZA00355", "referenceVis": "ZA01180"},
  {"marque": "BTK", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "C-TECH", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "C-TECH (OMNI)", "kit": "D48-C", "referenceKit": "ZA00298", "referenceVis": "ZA01030"},
  {"marque": "Camlog", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Camlog (CON ELOG bar abutment 4,3 mm)", "kit": "D43-B", "referenceKit": "ZA00439", "referenceVis": "ZA01230"},
  {"marque": "Cortex", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Cowellmedi", "kit": "D48-C", "referenceKit": "ZA00298", "referenceVis": "ZA01030"},
  {"marque": "CRS", "kit": "D48-D", "referenceKit": "ZA00297", "referenceVis": "ZA01031"},
  {"marque": "Cybermed", "kit": "D48-G", "referenceKit": "ZA00294", "referenceVis": "ZA01033"},
  {"marque": "Dentis", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Dentium", "kit": "D48-C", "referenceKit": "ZA00298", "referenceVis": "ZA01030"},
  {"marque": "DESS", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "DIO", "kit": "D48-E", "referenceKit": "ZA00296", "referenceVis": "ZA01032"},
  {"marque": "Ditron", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Ditron (tissue level)", "kit": "D48-K", "referenceKit": "ZA00343", "referenceVis": "ZA01070"},
  {"marque": "DTI", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "DTI", "kit": "D48-D", "referenceKit": "ZA00297", "referenceVis": "ZA01031"},
  {"marque": "ETK / Lyra", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Evoss Inplant", "kit": "D48-G", "referenceKit": "ZA00294", "referenceVis": "ZA01033"},
  {"marque": "EXAKTUS", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Forever", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Galimplant", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Galimplant (MUSR transepithelial Ø4,8 ROTA)", "kit": "D48M2-A", "referenceKit": "ZA00350", "referenceVis": "ZA01182"},
  {"marque": "Global D (conique 4,3 mm, version standard)", "kit": "D48-I", "referenceKit": "ZA00309", "referenceVis": "ZA01036"},
  {"marque": "Global D (conique 4,7 mm)", "kit": "D48-B", "referenceKit": "ZA00299", "referenceVis": "ZA01029"},
  {"marque": "GMI", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "HIOSSEN", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "i-LiNQ", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "IBODONTIT", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "ICX", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "IDI (IDUnit M1.6)", "kit": "D48-G", "referenceKit": "ZA00294", "referenceVis": "ZA01033"},
  {"marque": "iml", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "iml (+)", "kit": "D48-G", "referenceKit": "ZA00294", "referenceVis": "ZA01033"},
  {"marque": "Implance-Aggressor", "kit": "D48-G", "referenceKit": "ZA00294", "referenceVis": "ZA01033"},
  {"marque": "Implant Direct (screw-indirect implant)", "kit": "D48-K", "referenceKit": "ZA00343", "referenceVis": "ZA01070"},
  {"marque": "ImplantDirect", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Implantswiss", "kit": "D48-G", "referenceKit": "ZA00294", "referenceVis": "ZA01033"},
  {"marque": "Inserta (PROFILO MUA)", "kit": "D38M2-A", "referenceKit": "ZA00441", "referenceVis": "ZA01232"},
  {"marque": "IPD", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "IZEN", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "JDentalCare", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Kinetical", "kit": "D48-G", "referenceKit": "ZA00294", "referenceVis": "ZA01033"},
  {"marque": "LASAK", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Macross", "kit": "D48-G", "referenceKit": "ZA00294", "referenceVis": "ZA01033"},
  {"marque": "Mech & Human", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Medentika", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Megagen (AXA)", "kit": "D48-L", "referenceKit": "ZA00342", "referenceVis": "ZA01069"},
  {"marque": "Megagen (N-type)", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Megagen (S-type)", "kit": "D48-B", "referenceKit": "ZA00299", "referenceVis": "ZA01029"},
  {"marque": "Meisinger", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Meisinger", "kit": "D48-D", "referenceKit": "ZA00297", "referenceVis": "ZA01031"},
  {"marque": "Microdent", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Microdent", "kit": "D48-D", "referenceKit": "ZA00297", "referenceVis": "ZA01031"},
  {"marque": "MIS", "kit": "D48-G", "referenceKit": "ZA00294", "referenceVis": "ZA01033"},
  {"marque": "ML (Mini Pilar Plat 4.0)", "kit": "D48M2-A", "referenceKit": "ZA00350", "referenceVis": "ZA01182"},
  {"marque": "MODE", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "MPI", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "MPI", "kit": "D48-D", "referenceKit": "ZA00297", "referenceVis": "ZA01031"},
  {"marque": "MSDI", "kit": "D48-G", "referenceKit": "ZA00294", "referenceVis": "ZA01033"},
  {"marque": "Neo Biotech", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Neodent", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Neodent (GM Micro)", "kit": "D35-A", "referenceKit": "ZA00355", "referenceVis": "ZA01180"},
  {"marque": "Neokings", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Neokings (Micro MUA)", "kit": "D35-A", "referenceKit": "ZA00355", "referenceVis": "ZA01180"},
  {"marque": "Neoss", "kit": "D48M2-A", "referenceKit": "ZA00350", "referenceVis": "ZA01182"},
  {"marque": "New Ancorvis", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Nobel Biocare", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Noris", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "NOTCH", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "NTA", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Nucleoss", "kit": "D48-G", "referenceKit": "ZA00294", "referenceVis": "ZA01033"},
  {"marque": "Osstem", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Paltop", "kit": "D48-C", "referenceKit": "ZA00298", "referenceVis": "ZA01030"},
  {"marque": "Prodent Italia", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Rex Implant", "kit": "D48-G", "referenceKit": "ZA00294", "referenceVis": "ZA01033"},
  {"marque": "Ritter (vis 1.4)", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Ritter (vis 1.6)", "kit": "D48-G", "referenceKit": "ZA00294", "referenceVis": "ZA01033"},
  {"marque": "SGS Dental", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "SIC (barre et bridge)", "kit": "D48-J", "referenceKit": "ZA00310", "referenceVis": "ZA01037"},
  {"marque": "SIN", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "SIN (Conical Strong SW, hexagone interne)", "kit": "D48-B", "referenceKit": "ZA00299", "referenceVis": "ZA01029"},
  {"marque": "SIS", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Southern Implants", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Straumann (SRA Ø4,6, ancien et nouveau design)", "kit": "D48-D", "referenceKit": "ZA00297", "referenceVis": "ZA01031"},
  {"marque": "Surcam (PRO.GRIP)", "kit": "D48-C", "referenceKit": "ZA00298", "referenceVis": "ZA01030"},
  {"marque": "Surcam (PRO.SEAL)", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Sweden & Martina", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Thommen Medical", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Ticare", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Trausim", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Tree-Oss", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "TRI (matrix P37/P45)", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "TRI (Performance line)", "kit": "D48-C", "referenceKit": "ZA00298", "referenceVis": "ZA01030"},
  {"marque": "TRINITY", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "VITRONEX", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "VP Innovato Holdings (iBASE)", "kit": "D48-G", "referenceKit": "ZA00294", "referenceVis": "ZA01033"},
  {"marque": "Warantec (IU et IT, InEx MUA 5.0)", "kit": "D48M2-A", "referenceKit": "ZA00350", "referenceVis": "ZA01182"},
  {"marque": "Wego", "kit": "D48-G", "referenceKit": "ZA00294", "referenceVis": "ZA01033"},
  {"marque": "XGATE", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "XIVE", "kit": "D48-G", "referenceKit": "ZA00294", "referenceVis": "ZA01033"},
  {"marque": "ZimVie", "kit": "D48-A", "referenceKit": "ZA00300", "referenceVis": "ZA01028"},
  {"marque": "Zirkonzahn", "kit": "D48-G", "referenceKit": "ZA00294", "referenceVis": "ZA01033"},
];

// Une fiche par correspondance exacte du guide, avec reference de vis.
for (const c of ipgCompatibilities) {
  add(
    "Kits IPG",
    c.marque + " | Kit " + c.kit,
    c.referenceKit,
    "Kit : " + c.kit + " | Réf. vis : " + c.referenceVis + " (lot de 9). " +
      "Contrôler la plateforme et la référence du pilier MUA avant commande.",
    "assets/kit-ipg.png"
  );
}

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

      <span class="ico">
  <img
    src="${icon}"
    alt=""
    class="menu-logo"
  >
</span>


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
// SHINING3D Finder - fiches techniques des imprimantes
// Ajouter ce bloc a la fin de app.js, apres l'enregistrement du service worker.
// Ne modifie ni les produits existants ni les correspondances IPG.
(() => {
  const printerSpecs = {
    'AccuFab-Aris': {
      description: 'Imprimante LCD 4K compacte pour les travaux dentaires au cabinet.',
      dimensions: '257 × 236 × 364 mm', poids: '8,5 kg', plateau: 'Surface : 130 × 80 mm (hauteur utile à vérifier)',
      technologie: 'LCD 4K, 405 nm', precision: 'Pixel 34 µm', couches: '50 à 100 µm',
      fonctions: 'Plateau chauffant à 30 °C, nivellement automatique, USB / Wi-Fi / Ethernet.',
      applications: ['Modèles dentaires et orthodontiques', 'Guides chirurgicaux', 'Gouttières et attelles', 'Restaurations et prothèses selon profils validés'],
      resines: 'Familles : modèles, guides chirurgicaux, gouttières, provisoires et prothèses. Vérifier chaque profil de résine dans AccuWare / SHINING Flow.',
      doc: 'https://www.shining3ddental.com/fr/imprimante-3d-dentaire/accufab-aris'
    },
    'AccuFab-F1': {
      description: 'Imprimante DLP haute précision, particulièrement adaptée aux restaurations définitives et aux résines fortement chargées.',
      dimensions: '330 × 350 × 575 mm', poids: '23 kg', plateau: 'Volume utile : 144 × 81 × 75 mm',
      technologie: 'DLP, 405 nm', precision: '±25 µm', couches: '50 à 100 µm',
      fonctions: 'Double chauffage (plateau et bac), jusqu’à 150 mm/h selon matériau, USB / Wi-Fi / Ethernet.',
      applications: ['Couronnes et bridges', 'Restaurations définitives et provisoires', 'Guides chirurgicaux', 'Gouttières et attelles', 'Prothèses All-on-X'],
      resines: 'Familles : résines permanentes chargées en céramique, provisoires, guides, gouttières et modèles. Résines SHINING Dent et partenaires uniquement avec profil validé.',
      doc: 'https://www.shining3ddental.com/fr/imprimante-3d-dentaire/accufab-f1'
    },
    'AccuFab-CEL': {
      description: 'Imprimante LCD polyvalente pour cabinet et laboratoire, avec plateformes céramiques interchangeables.',
      dimensions: '360 × 360 × 530 mm', poids: '22 kg', plateau: 'Petit : 70 × 70 × 180 mm ; grand : 192 × 120 × 180 mm',
      technologie: 'LCD / CPL, 405 nm', precision: '35 µm', couches: '50 à 100 µm',
      fonctions: 'Contrôle de température et humidité, chauffage de chambre à 27 °C, USB / Wi-Fi / Ethernet.',
      applications: ['Modèles et modèles orthodontiques', 'Guides chirurgicaux', 'Couronnes et bridges', 'Gouttières', 'Prothèses amovibles'],
      resines: 'Familles : modèles, guides, gouttières, couronnes et bridges, prothèses. Gamme SHINING Dent et partenaires (notamment Saremco et BEGO), sous réserve de profils validés.',
      doc: 'https://www.shining3ddental.com/fr/imprimante-3d-dentaire/accufab-cel'
    },
    'Ceramix Nano': {
      description: 'Micro-imprimante APS à capsules pour restaurations au fauteuil, avec post-polymérisation intégrée.',
      dimensions: '87 × 131 × 275,5 mm', poids: '2 kg', plateau: 'Pas de plateau classique : jusqu’à 3 couronnes par capsule ; bridge jusqu’à 38 mm selon indication.',
      technologie: 'APS, 405 nm', precision: 'Selon protocole et matériau', couches: '50 à 100 µm',
      fonctions: 'Capsules pré-dosées, impression d’une couronne en 8 à 11 min et polymérisation intégrée en 3 min selon cas.',
      applications: ['Couronnes définitives et provisoires', 'Facettes', 'Inlays / onlays', 'Bridges courts selon indication'],
      resines: 'Système à capsules : LumiCera et SAREMCO CROWNTEC selon disponibilité, indication et autorisation réglementaire locale. Les flacons classiques du catalogue ne sont pas interchangeables avec les capsules.',
      doc: 'https://www.shining3ddental.com/fr/imprimante-3d-dentaire/ceramix-nano'
    }
  };
  const style = document.createElement('style');
  style.textContent = `
    .printer-details-button{margin-top:12px;padding:10px 14px;border:0;border-radius:9px;background:#1768b5;color:white;font-weight:650;cursor:pointer}
    .printer-details-button:focus-visible,.printer-close:focus-visible{outline:3px solid #ffad33;outline-offset:3px}
    .printer-dialog{border:0;border-radius:16px;padding:0;max-width:min(720px,94vw);width:100%;max-height:90vh;box-shadow:0 15px 55px #0005;color:#202b38;background:#fff}
    .printer-dialog::backdrop{background:#101b2dcc}
    .printer-dialog-inner{padding:22px;overflow:auto;max-height:85vh}
    .printer-dialog h2{margin:0 40px 12px 0;font-size:1.45rem}
    .printer-dialog h3{margin:20px 0 8px;font-size:1.05rem}
    .printer-dialog dl{display:grid;grid-template-columns:minmax(120px,1fr) 2fr;gap:8px 12px}
    .printer-dialog dt{font-weight:700}.printer-dialog dd{margin:0}
    .printer-dialog li{margin:5px 0}.printer-dialog a{color:#075da8;overflow-wrap:anywhere}
    .printer-close{float:right;border:1px solid #9ba8b8;background:#fff;border-radius:8px;padding:6px 10px;cursor:pointer}
    @media(max-width:480px){.printer-dialog dl{grid-template-columns:1fr}.printer-dialog dd{margin-bottom:7px}}
  `;
  document.head.appendChild(style);
  const dialog = document.createElement('dialog');
  dialog.className = 'printer-dialog';
  dialog.setAttribute('aria-label', 'Fiche technique de l’imprimante');
  document.body.appendChild(dialog);
  const escapeHTML = value => String(value).replace(/[&<>"']/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  const list = values => values.map(v => `<li>${escapeHTML(v)}</li>`).join('');
  function openPrinter(name) {
    const s = printerSpecs[name];
    if (!s) return;
    dialog.innerHTML = `<div class="printer-dialog-inner"><button type="button" class="printer-close" aria-label="Fermer la fiche">✕ Fermer</button>
      <h2>${escapeHTML(name)}</h2><p>${escapeHTML(s.description)}</p>
      <h3>Caractéristiques techniques</h3><dl>
      <dt>Dimensions machine</dt><dd>${escapeHTML(s.dimensions)}</dd>
      <dt>Poids</dt><dd>${escapeHTML(s.poids)}</dd>
      <dt>Plateau / volume utile</dt><dd>${escapeHTML(s.plateau)}</dd>
      <dt>Technologie</dt><dd>${escapeHTML(s.technologie)}</dd>
      <dt>Précision</dt><dd>${escapeHTML(s.precision)}</dd>
      <dt>Épaisseur de couche</dt><dd>${escapeHTML(s.couches)}</dd>
      <dt>Équipements</dt><dd>${escapeHTML(s.fonctions)}</dd></dl>
      <h3>Applications</h3><ul>${list(s.applications)}</ul>
      <h3>Types de résines</h3><p>${escapeHTML(s.resines)}</p>
      <p><strong>Attention :</strong> vérifier le profil machine/résine, les indications médicales et le protocole de post-traitement avant utilisation.</p>
      <p><a href="${escapeHTML(s.doc)}" target="_blank" rel="noopener noreferrer">Documentation officielle SHINING 3D ↗</a></p></div>`;
    dialog.querySelector('.printer-close').addEventListener('click', () => dialog.close());
    dialog.showModal();
  }
  dialog.addEventListener('click', e => { if (e.target === dialog) dialog.close(); });
  // Le render() existant remplace les cartes ; un observateur remet les boutons après chaque rendu.
  const cards = document.getElementById('cards');
  if (!cards) { console.warn('Fiches imprimantes : élément #cards introuvable'); return; }
  let scheduled = false;
  function enhance() {
    scheduled = false;
    if (typeof section !== 'undefined' && section !== 'Impression 3D') return;
    cards.querySelectorAll('.card').forEach(card => {
      const title = card.querySelector('h3')?.textContent.trim();
      if (!printerSpecs[title] || card.querySelector('.printer-details-button')) return;
      const body = card.querySelector('.body');
      if (!body) return;
      const button = document.createElement('button');
      button.type = 'button'; button.className = 'printer-details-button';
      button.textContent = 'Voir la fiche technique';
      button.addEventListener('click', () => openPrinter(title));
      body.appendChild(button);
    });
  }
  new MutationObserver(() => {
    if (!scheduled) { scheduled = true; queueMicrotask(enhance); }
  }).observe(cards, {childList:true,subtree:true});
  enhance();
})();
/* SHINING3D Finder - extension a coller UNE SEULE FOIS a la fin de app.js.
   Conserve le catalogue, les images, les correspondances IPG et les fiches imprimantes. */
(() => {
  const accessoryTab = 'Accessoires 3D';
  if (!tabs.some(t => t[0] === accessoryTab)) tabs.push([accessoryTab, '🧰']);
  // Les références non vérifiées restent explicitement à confirmer.
  const accessories = [
    ['AccuFab-Aris','Bac de résine','À confirmer','Bac amovible pour résine photopolymérisable.'],
    ['AccuFab-Aris','Plateau de fabrication','À confirmer','Plateau amovible de l’imprimante.'],
    ['AccuFab-Aris','Écran LCD de remplacement','À confirmer','Écran à remplacement rapide ; vérifier la version.'],
    ['AccuFab-Aris','Film de bac','À confirmer','Film de fond de bac ; vérifier la version.'],
    ['AccuFab-F1','Bac FDAC1','FDAC1','Bac standard NFC ; capacité 300 à 600 ml.'],
    ['AccuFab-F1','Bac FDAC1 HyperClear','FDAC1 HyperClear','Variante de bac avec film HyperClear ; 300 à 600 ml.'],
    ['AccuFab-F1','Kit de remplacement de film FDAC1','À confirmer','Film compatible avec la version exacte du bac FDAC1.'],
    ['AccuFab-F1','Plateau de fabrication','À confirmer','Plateau amovible ; contrôler la référence fabricant.'],
    ['AccuFab-CEL','Bac LAC1 grand format','LAC1','Bac NFC, 625 à 1100 ml selon documentation support.'],
    ['AccuFab-CEL','Bac LAC2 petit format','LAC2','Bac petit format, 200 à 350 ml ; sans NFC.'],
    ['AccuFab-CEL','Plateau céramique grand format','À confirmer','Plateau 192 × 120 mm.'],
    ['AccuFab-CEL','Plateau céramique petit format','À confirmer','Plateau 70 × 70 mm.'],
    ['AccuFab-CEL','Kit de remplacement de film','À confirmer','Pour bac LAC1 ou LAC2 : vérifier le format.'],
    ['AccuFab-CEL','Protection écran LCD','À confirmer','Film de protection de l’écran LCD.'],
    ['AccuFab-CEL','Écran LCD de remplacement','À confirmer','Vérifier la version matérielle avant commande.'],
    ['Ceramix Nano','Capsule LumiCera','Selon teinte','Consommable en capsule ; disponibilité et marquage CE à vérifier selon pays.'],
    ['Ceramix Nano','Capsule SAREMCO CROWNTEC','Selon teinte','Matériau en format capsule dédié, selon disponibilité.'],
    ['Ceramix Nano','Module de finition esthétique','À confirmer','Module optionnel de finition sans oxygène.'],
    ['Ceramix Nano','Batterie externe compatible','À confirmer','Alimentation nomade ; vérifier les spécifications requises.']
  ];
  const support = 'https://support.shining3ddental.com/en/support/solutions';
  accessories.forEach(([machine,name,ref,description]) => {
    add(accessoryTab, name, ref, description + ' | Machine : ' + machine, '', machine);
  });
  const detailData = {
    'Aoralscan Elite filaire': ['Scanner intraoral filaire avec photogrammétrie intraorale (IPG).','Empreintes dentaires, restaurations et flux implantaires All-on-X avec scanbodies codés.','Contrôler la plateforme IPG, les embouts et la configuration logicielle.', 'https://www.shining3ddental.com/fr/scanner-intra-oral'],
    'Aoralscan Elite Wireless': ['Scanner sans fil associant empreinte intraorale et photogrammétrie IPG.','Flux courants, arcades complètes et implants All-on-X.','Connexion sans fil ; kits IPG selon pilier MUA.', 'https://www.shining3ddental.com/fr/scanner-intra-oral/aoralscan-elite-wireless'],
    'Aoralscan 3 filaire': ['Scanner intraoral filaire polyvalent.','Couronnes, bridges, implants, orthodontie et empreintes numériques.','Outils de scan intelligent et de contrôle des marges ; pas de fonction IPG annoncée.', 'https://www.shining3ddental.com/fr/scanner-intra-oral'],
    'Aoralscan 3 Wireless': ['Scanner intraoral sans fil avec Wi-Fi 6.','Restaurations, implantologie, orthodontie et arcades complètes.','Jusqu’à 2 h de scan par batterie selon fabricant ; 3 batteries fournies.', 'https://www.shining3ddental.com/fr/scanner-intra-oral/aoralscan-3-wireless'],
    'Aoralscan Elf': ['Scanner intraoral compact de 106 g (sans câble), USB-C.','Empreintes courantes et analyse de l’occlusion.','IntelliBite, visualisation de plaque ; embouts 19 × 14, 16 × 12 et 12 × 9 mm.', 'https://www.shining3ddental.com/fr/scanner-intra-oral/aoralscan-elf'],
    'Aoralscan Elite Wireless Neo': ['Scanner intraoral sans fil de la gamme Elite.','Empreintes dentaires ; fonctionnalités exactes selon configuration.','Spécifications et activation IPG à confirmer auprès du fabricant.', support],
    'AutoScan DS-EX Pro (H)': ['Scanner de laboratoire pour modèles, dies et empreintes.','Numérisation de modèles dentaires, préparations et flux prothétiques.','Version H : caractéristiques exactes à vérifier sur sa notice dédiée ; ne pas confondre avec DS-EX Pro S.', 'https://support.shining3ddental.com/en/support/solutions/60000322542'],
    'AutoScan DS-EX Pro (C)': ['Scanner de laboratoire pour numérisation de modèles dentaires.','Flux de conception prothétique et numérisation d’éléments de laboratoire.','Version C : caractéristiques exactes à vérifier sur sa notice dédiée.', 'https://support.shining3ddental.com/en/support/solutions/60000322542']
  };
  const resinDetails = {
    DM12:'Résine de modèle dentaire ; applications de modèles de travail et de restauration.',
    DM03:'Résine de modèle dentaire ; indication précise à confirmer selon fiche matériau.',
    DM01:'Résine de modèle dentaire ; vérifier le profil de fabrication et le post-traitement.',
    RM11:'Résine pour modèles ; propriétés et indications exactes à confirmer dans la fiche matériau.',
    DC12:'Résine calcinable de type cire pour coulée d’armatures, couronnes et bridges.',
    OD02:'Résine de modèle orthodontique résistante à la chaleur, destinée notamment au thermoformage.',
    SG01:'Résine rigide et translucide pour guides chirurgicaux ; respecter lavage et polymérisation validés.',
    TN11:'Résine pour couronnes et bridges ; vérifier teinte, indication et durée d’utilisation clinique autorisée.',
    'Saremco Crowntec':'Matériau de restauration ; indications et compatibilité imprimante à vérifier dans les instructions SAREMCO.',
    CB12:'Résine de couronnes semi-permanentes ; faible absorption d’eau et bonne résistance à la flexion selon fabricant.',
    'DT02-LRP':'Variante de résine DT02 pour prothèse ; usage exact du suffixe LRP à confirmer.',
    'DT02-LT':'Variante de résine DT02 pour prothèse ; usage exact du suffixe LT à confirmer.',
    'DT02-OR':'Variante de résine DT02 pour prothèse ; usage exact du suffixe OR à confirmer.'
  };
  for (const [name, description] of Object.entries(resinDetails)) {
    detailData[name] = [description,'Utilisation : '+ (items.find(p=>p.section==='Résines' && p.name===name)?.usage || 'Selon indication'), 'Compatibilité machine/résine et protocole de post-traitement à valider dans AccuWare et la documentation fabricant.', name==='Saremco Crowntec' ? support : 'https://www.shining3ddental.com/fr/materiaux/resines-shining-dent'];
  }
  const css = document.createElement('style');
  css.textContent = `
  .finder-more{margin-top:12px;background:#146ab5;color:#fff;border:0;border-radius:9px;padding:10px 14px;cursor:pointer;font-weight:650}
  .finder-more:focus-visible,.finder-zoom:focus-visible{outline:3px solid orange;outline-offset:2px}
  .finder-dialog{border:0;border-radius:15px;max-width:min(720px,94vw);width:100%;max-height:90vh;padding:0;background:#fff;color:#202b38;box-shadow:0 15px 45px #0006}
  .finder-dialog::backdrop{background:#101b2dcc}
  .finder-dialog>div{padding:20px;max-height:85vh;overflow:auto}
  .finder-dialog h2{margin-top:0}.finder-dialog p{line-height:1.55}
  .finder-dialog a{color:#075da8;overflow-wrap:anywhere}
  .finder-dialog img{display:block;max-width:100%;max-height:70vh;object-fit:contain;margin:auto}
  .finder-close{float:right;padding:8px 12px;border-radius:8px;border:1px solid #999;background:white;cursor:pointer}
  .finder-zoom{cursor:zoom-in;border:0;background:transparent;padding:0;display:block;width:100%}
  .finder-zoom img{width:100%;height:auto}
  `;
  document.head.appendChild(css);
  const dlg = document.createElement('dialog'); dlg.className='finder-dialog'; document.body.appendChild(dlg);
  const escapeHTML = v => String(v).replace(/[&<>"']/g, c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function show(content) {
    dlg.innerHTML='<div><button type="button" class="finder-close">✕ Fermer</button>'+content+'</div>';
    dlg.querySelector('.finder-close').addEventListener('click',()=>dlg.close());
    dlg.showModal();
  }
  dlg.addEventListener('click',e=>{if(e.target===dlg)dlg.close()});
  const cards = document.getElementById('cards');
  if(!cards) return;
  let pending=false;
  function enhance(){
    pending=false;
    cards.querySelectorAll('.card').forEach(card=>{
      const title=card.querySelector('h3')?.textContent.trim();
      const body=card.querySelector('.body');
      if(!title||!body)return;
      if(detailData[title] && !card.querySelector('.finder-more')){
        const btn=document.createElement('button');btn.type='button';btn.className='finder-more';btn.textContent='Voir le descriptif';
        btn.addEventListener('click',()=>{
          const [desc,uses,note,link]=detailData[title];
          show(`<h2>${escapeHTML(title)}</h2><p>${escapeHTML(desc)}</p><h3>Applications</h3><p>${escapeHTML(uses)}</p><h3>À savoir</h3><p>${escapeHTML(note)}</p><p><a href="${escapeHTML(link)}" target="_blank" rel="noopener noreferrer">Documentation fabricant ↗</a></p>`);
        });body.appendChild(btn);
      }
      if(section==='Cart' && !card.querySelector('.finder-zoom')){
        const img=card.querySelector('.visual img');
        if(img){const btn=document.createElement('button');btn.type='button';btn.className='finder-zoom';btn.setAttribute('aria-label','Agrandir la photo de '+title);
          img.replaceWith(btn);btn.appendChild(img);btn.addEventListener('click',()=>show(`<h2>${escapeHTML(title)}</h2><img src="${escapeHTML(img.getAttribute('src'))}" alt="${escapeHTML(title)}">`));}
      }
    });
  }
  new MutationObserver(()=>{if(!pending){pending=true;queueMicrotask(enhance)}}).observe(cards,{childList:true,subtree:true});
  enhance();
  // Les accessoires utilisent déjà la barre de recherche globale (#search) et le filtre match() existant.
})();


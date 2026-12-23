'use strict';

/* ==========================================================================
   SHINING 3D FINDER — ANIMATIONS (style « Fluide »)
   --------------------------------------------------------------------------
   Ce fichier se charge APRÈS app.js. Il reprend ses fonctions d'affichage
   et ajoute le mouvement par-dessus : app.js n'est pas modifié.
   Pour retirer les animations, supprimez la ligne « animations.js »
   dans index.html : l'app fonctionne exactement comme avant.

   Rien ne s'anime si le téléphone demande de réduire les animations.
   Durées et courbes : échelle de transitions.dev.

   Sommaire
     1. Réglages et outils
     2. Changement de section
     3. Listes filtrées (résines, marques d'implants)
     4. Compteur
     5. Copier une référence
     6. Fiche produit
     7. Onglets MetiSmile
     8. Recherche globale
   ========================================================================== */
{

  /* ------------------------------------------------------------------------
     1. RÉGLAGES ET OUTILS
     ------------------------------------------------------------------------ */
  const COURBE = 'cubic-bezier(.22, 1, .36, 1)';   // départ rapide, arrivée douce
  const DECALAGE = 40;                             // écart entre deux éléments (ms)

  // Anime un élément, puis le laisse exactement comme le CSS le définit
  function animer(element, images, duree, options = {}) {
    return element.animate(images, {
      duration: duree,
      easing: COURBE,
      fill: 'backwards',
      ...options
    });
  }

  // Le cadre est-il visible à l'écran ?
  const aLEcran = cadre => cadre.bottom > 0 && cadre.top < innerHeight;


  /* ------------------------------------------------------------------------
     2. CHANGEMENT DE SECTION
     Le contenu arrive du côté où l'on va dans le menu.
     ------------------------------------------------------------------------ */
  let sectionPrecedente = sectionActive;
  const afficherSectionSimple = afficherSection;

  afficherSection = function () {
    afficherSectionSimple();

    const rang = nom => SECTIONS.findIndex(section => section.nom === nom);
    const sens = Math.sign(rang(sectionActive) - rang(sectionPrecedente)) || 1;
    sectionPrecedente = sectionActive;
    if (animationsReduites()) return;

    window.scrollTo(0, 0);

    // Le titre et la phrase d'introduction
    [$('titre'), $('intro')].forEach((texte, index) => animer(texte, {
      opacity: [0, 1],
      filter: ['blur(3px)', 'none'],
      transform: [`translateX(${sens * 16}px)`, 'none']
    }, 350, { delay: index * DECALAGE }));

    // Les cartes et les lignes, une par une (seulement celles à l'écran)
    [...$('contenu').children]
      .flatMap(bloc => {
        if (bloc.matches('.grille')) return [...bloc.children];
        const liste = bloc.querySelector(':scope > .grille, :scope > .compat');
        return liste ? [...liste.children] : [bloc];
      })
      .filter(bloc => aLEcran(bloc.getBoundingClientRect()))
      .slice(0, 10)
      .forEach((bloc, index) => {
        const delay = (index + 1) * DECALAGE;
        animer(bloc, { opacity: [0, 1] }, 250, { delay });
        animer(bloc, { transform: [`translateX(${sens * 32}px)`, 'none'] }, 400, { delay });
      });
  };


  /* ------------------------------------------------------------------------
     3. LISTES FILTRÉES
     Les éléments gardés glissent vers leur nouvelle place, les nouveaux
     apparaissent, les autres s'effacent sur place.
       selecteur  : les éléments de la liste
       cle        : fonction qui identifie un élément (nom du produit…)
       redessiner : fonction d'app.js qui reconstruit la liste
     ------------------------------------------------------------------------ */
  function animerListe(conteneur, selecteur, cle, redessiner) {
    const elements = () => [...conteneur.querySelectorAll(selecteur)]
      .filter(element => !element.classList.contains('en-sortie'));

    // Où était chaque élément avant le filtre ?
    const avant = new Map(elements().map(element =>
      [cle(element), { element, cadre: element.getBoundingClientRect() }]));
    const cadreListe = conteneur.getBoundingClientRect();

    redessiner();
    if (animationsReduites() || !avant.size) return;

    // On remet les anciens éléments à la place des neufs : la photo ne clignote pas
    const gardes = new Set();
    elements().forEach(neuf => {
      const ancien = avant.get(cle(neuf));
      if (!ancien) return;
      ancien.element.getAnimations().forEach(animation => animation.cancel());
      neuf.replaceWith(ancien.element);
      gardes.add(cle(neuf));
    });

    // Éléments gardés : ils glissent. Nouveaux éléments : ils apparaissent.
    let nouveaux = 0;
    elements()
      .map(element => ({ element, cadre: element.getBoundingClientRect() }))
      .forEach(({ element, cadre }) => {
        const ancien = gardes.has(cle(element)) ? avant.get(cle(element)).cadre : null;
        const x = ancien ? ancien.left - cadre.left : 0;
        const y = ancien ? ancien.top - cadre.top : 0;

        if (ancien && (aLEcran(ancien) || aLEcran(cadre)) && Math.abs(y) < innerHeight * 1.2) {
          if (x || y) animer(element, { transform: [`translate(${x}px, ${y}px)`, 'none'] }, 350);
        } else if (aLEcran(cadre)) {
          const delay = 60 + DECALAGE * Math.min(nouveaux++, 6);
          animer(element, {
            opacity: [0, 1],
            transform: ['translateY(12px) scale(.98)', 'none']
          }, 300, { delay });
        }
      });

    // Éléments retirés : ils s'effacent à l'endroit où ils étaient
    avant.forEach(({ element, cadre }, nom) => {
      if (gardes.has(nom) || !aLEcran(cadre)) return;

      element.classList.add('en-sortie');
      element.setAttribute('aria-hidden', 'true');
      element.style.left = cadre.left - cadreListe.left + 'px';
      element.style.top = cadre.top - cadreListe.top + 'px';
      element.style.width = cadre.width + 'px';
      element.style.height = cadre.height + 'px';
      conteneur.append(element);

      const retirer = () => element.remove();
      animer(element, { opacity: [1, 0], transform: ['none', 'scale(.97)'] }, 180, { fill: 'both' })
        .finished.then(retirer, retirer);
    });
  }

  // Résines : filtre par indication
  const afficherListeResinesSimple = afficherListeResines;
  afficherListeResines = function () {
    const texteAvant = $('compteur').textContent;
    animerListe($('grilleResines'), '.carte', carte => carte.dataset.produit, afficherListeResinesSimple);
    animerCompteur(texteAvant);
  };

  // Kits IPG : recherche d'une marque
  const afficherResultatsIPGSimple = afficherResultatsIPG;
  afficherResultatsIPG = function () {
    const texteAvant = $('compteur').textContent;
    const etaitVide = $('resultatsIPG').querySelector('.vide');
    animerListe($('resultatsIPG'), '.compat__ligne', ligne => ligne.textContent, afficherResultatsIPGSimple);
    animerCompteur(texteAvant);

    // Plus aucun résultat : le champ fait « non » de la tête
    if ($('resultatsIPG').querySelector('.vide') && !etaitVide && !animationsReduites()) {
      animer(document.querySelector('.recherche'), {
        transform: ['none', 'translateX(6px)', 'translateX(-6px)', 'translateX(4px)', 'none']
      }, 280);
    }
  };


  /* ------------------------------------------------------------------------
     4. COMPTEUR
     Seuls les chiffres qui changent bougent.
     ------------------------------------------------------------------------ */
  let minuteurCompteur;

  function animerCompteur(texteAvant) {
    const compteur = $('compteur');
    const texte = compteur.textContent;

    // Si l'animation précédente n'est pas finie, le vrai texte est dans data-vrai
    clearTimeout(minuteurCompteur);
    texteAvant = compteur.dataset.vrai || texteAvant;
    compteur.dataset.vrai = texte;
    if (animationsReduites() || !texteAvant || texteAvant === texte) return;

    const nombre = String(parseInt(texte, 10));
    const nombreAvant = String(parseInt(texteAvant, 10));
    const groupe = creer('span');

    [...nombre].forEach((chiffre, index) => {
      const ancien = nombreAvant[nombreAvant.length - nombre.length + index] || '';
      if (ancien === chiffre) {
        groupe.append(chiffre);
        return;
      }

      const sortant = creer('span', { classe: 'chiffre__ancien', texte: ancien, attributs: { 'aria-hidden': 'true' } });
      const entrant = creer('span', { classe: 'chiffre__nouveau', texte: chiffre });
      groupe.append(creer('span', { classe: 'chiffre' }, [sortant, entrant]));

      const delay = index * 60;
      animer(sortant, {
        opacity: [1, 0],
        transform: ['none', 'translateY(-.6em) scale(.8)']
      }, 160, { fill: 'both', delay });
      animer(entrant, {
        opacity: [0, 1],
        transform: ['translateY(.6em) scale(.7)', 'translateY(-.08em) scale(1.03)', 'none']
      }, 420, { delay: delay + 50 });
    });

    compteur.replaceChildren(groupe, texte.slice(nombre.length));
    minuteurCompteur = setTimeout(() => { compteur.textContent = texte; }, 800);
  }


  /* ------------------------------------------------------------------------
     5. COPIER UNE RÉFÉRENCE
     « Copier » devient « Copié » avec une coche qui se dessine.
     ------------------------------------------------------------------------ */
  const COCHE = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" '
    + 'stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">'
    + '<path pathLength="1" stroke-dasharray="1" d="m5 12.5 4.6 4.5L19 7.5"/></svg>';

  const etatsPlaques = new WeakMap();   // contenu d'origine et minuteur de chaque plaque

  document.addEventListener('click', event => {
    const plaque = event.target.closest('[data-copier]');
    if (!plaque || animationsReduites()) return;

    // Grande plaque : le mot « Copier ». Petite plaque : son libellé (Kit, Vis ×9).
    const motCopier = plaque.querySelector('.ref__copier');
    const zone = motCopier || plaque.querySelector('.ref__libelle');

    const etat = etatsPlaques.get(plaque) || { origine: [...zone.childNodes] };
    etatsPlaques.set(plaque, etat);
    clearTimeout(etat.minuteur);

    zone.style.minWidth = zone.offsetWidth + 'px';   // la plaque ne change pas de taille

    if (motCopier) {
      const coche = creer('span', { classe: 'icone' });
      coche.innerHTML = COCHE;                       // contenu fixe, défini ci-dessus
      zone.replaceChildren(coche, 'Copié');
      animer(coche.querySelector('path'), { strokeDashoffset: [1, 0] }, 350, { delay: 60 });
    } else {
      zone.replaceChildren('Copié ✓');
    }

    animer(zone, {
      opacity: [0, 1],
      filter: ['blur(2px)', 'none'],
      transform: ['translateY(4px)', 'none']
    }, 200);

    // Retour au texte d'origine
    etat.minuteur = setTimeout(() => {
      zone.replaceChildren(...etat.origine);
      zone.style.minWidth = '';
      animer(zone, { opacity: [0, 1], filter: ['blur(2px)', 'none'] }, 150);
    }, 1600);
  });


  /* ------------------------------------------------------------------------
     6. FICHE PRODUIT
     La fiche monte, puis son contenu apparaît ligne après ligne.
     (La fermeture et le glissement du doigt restent gérés par app.js.)
     ------------------------------------------------------------------------ */
  const ouvrirFenetreSimple = ouvrirFenetre;

  // L'animation d'ouverture prévue par le CSS est remplacée par celle-ci
  fenetre.style.animation = 'none';

  ouvrirFenetre = function (elements) {
    ouvrirFenetreSimple(elements);
    if (animationsReduites()) return;

    const surTelephone = window.matchMedia('(max-width: 700px)').matches;
    const photo = fenetre.querySelector('.fiche__photo img');
    const lignes = [...fenetre.querySelectorAll('.fiche__corps > *')].slice(0, 9);

    animer(fenetre, { transform: [surTelephone ? 'translateY(100%)' : 'translateY(24px) scale(.96)', 'none'] }, 400);
    if (!surTelephone) animer(fenetre, { opacity: [0, 1] }, 200);

    if (photo) animer(photo, { opacity: [0, 1], transform: ['scale(.9)', 'none'] }, 400, { delay: 80 });

    lignes.forEach((ligne, index) => animer(ligne, {
      opacity: [0, 1],
      filter: ['blur(3px)', 'none'],
      transform: ['translateY(12px)', 'none']
    }, 400, { delay: 100 + index * DECALAGE }));
  };


  /* ------------------------------------------------------------------------
     7. ONGLETS METISMILE
     La pastille bleue glisse d'un onglet à l'autre.
     ------------------------------------------------------------------------ */
  const afficherModulesSimple = afficherModulesMetiSmile;
  let modulePrecedent = moduleActif;

  // Position et taille d'un onglet dans sa barre
  function placeOnglet(onglet) {
    return {
      left: onglet.offsetLeft + 'px',
      top: onglet.offsetTop + 'px',
      width: onglet.offsetWidth + 'px',
      height: onglet.offsetHeight + 'px'
    };
  }

  afficherModulesMetiSmile = function () {
    const ancienOnglet = $('modules').querySelector('[aria-selected="true"]');
    const depart = ancienOnglet && placeOnglet(ancienOnglet);
    const hauteurAvant = $('modules').querySelector('.modules__panneau')?.offsetHeight;
    const sens = Math.sign(moduleActif - modulePrecedent) || 1;
    modulePrecedent = moduleActif;

    afficherModulesSimple();
    if (animationsReduites() || !depart) return;

    const barre = $('modules').querySelector('.modules__onglets');
    const onglet = barre.querySelector('[aria-selected="true"]');
    const panneau = $('modules').querySelector('.modules__panneau');
    const arrivee = placeOnglet(onglet);

    // La pastille n'existe que pendant le trajet
    const pastille = creer('span', { classe: 'modules__pastille', attributs: { 'aria-hidden': 'true' } });
    Object.assign(pastille.style, arrivee);
    barre.prepend(pastille);
    barre.classList.add('modules__onglets--glisse');
    animer(onglet, { color: ['#566C80', '#fff'] }, 200);
    animer(pastille, [depart, arrivee], 250).finished.then(() => {
      pastille.remove();
      barre.classList.remove('modules__onglets--glisse');
    }, () => { /* onglet changé entre-temps : sans effet */ });

    // Le panneau s'ajuste à la hauteur du nouveau texte
    panneau.style.overflow = 'hidden';
    animer(panneau, { height: [hauteurAvant + 'px', panneau.offsetHeight + 'px'] }, 300)
      .finished.then(() => { panneau.style.overflow = ''; }, () => { /* sans effet */ });

    [...panneau.children].forEach((ligne, index) => animer(ligne, {
      opacity: [0, 1],
      filter: ['blur(3px)', 'none'],
      transform: [`translateX(${sens * 12}px)`, 'none']
    }, 300, { delay: index * 20 }));
  };


  /* ------------------------------------------------------------------------
     8. RECHERCHE GLOBALE
     Les lignes arrivent l'une après l'autre, seulement à l'ouverture.
     ------------------------------------------------------------------------ */
  const ouvrirPaletteSimple = ouvrirPalette;

  ouvrirPalette = function () {
    const dejaOuverte = $('palette').open;
    ouvrirPaletteSimple();
    if (animationsReduites() || dejaOuverte) return;

    [...$('paletteResultats').children].slice(0, 9).forEach((ligne, index) => animer(ligne, {
      opacity: [0, 1],
      transform: ['translateY(12px)', 'none']
    }, 350, { delay: 60 + index * DECALAGE }));
  };

  // app.js avait branché l'ancienne fonction sur ce bouton : on la remplace
  $('boutonRecherche').removeEventListener('click', ouvrirPaletteSimple);
  $('boutonRecherche').addEventListener('click', ouvrirPalette);
}

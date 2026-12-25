'use strict';

/* ==========================================================================
   SHINING 3D FINDER — ZOOM PHOTO
   La photo part de sa place dans la page, grandit, et y retourne.
   Le mouvement est fait de ressorts : on peut l'attraper à tout instant.
   --------------------------------------------------------------------------
   Ce fichier se charge APRÈS app.js. Il écoute les clics sur tout élément
   qui porte « data-zoom » (photos des cartes et des fiches).

   Gestes
     - pincer, ou toucher deux fois : agrandir
     - faire glisser une photo agrandie : la déplacer
     - faire glisser une photo à taille normale vers le haut ou le bas : fermer
     - toucher à côté, la croix ou Échap : fermer
     - ordinateur : molette, touches + - et 0
   ========================================================================== */
{
  const ZOOM_MAX = 4;
  const ZOOM_DOUBLE = 2.5;

  const zoom = creer('dialog', { classe: 'zoom', attributs: { 'aria-labelledby': 'zoom-titre' } });
  const fond = creer('div', { classe: 'zoom__fond' });
  const photo = creer('img', { classe: 'zoom__image', attributs: { alt: '', draggable: 'false' } });
  const titre = creer('h2', { attributs: { id: 'zoom-titre' } });
  const aide = creer('p');
  const legende = creer('div', { classe: 'zoom__legende' }, [titre, aide]);
  const croix = creer('button', { classe: 'zoom__fermer', attributs: { type: 'button', 'aria-label': 'Fermer le zoom' } }, [icone('fermer')]);
  zoom.append(fond, photo, legende, croix);
  document.body.append(zoom);

  let origine = null;      // la photo touchée dans la page
  let base = null;         // taille de la photo ouverte, à l'échelle 1
  let ferme = false;       // la photo est-elle en train de rentrer ?
  let boucle = 0;
  let dernier = 0;

  /* ------------------------------------------------------------------------
     RESSORTS : x et y = centre de la photo, e = échelle, f = opacité du fond
     ------------------------------------------------------------------------ */
  const ressort = () => ({ v: 0, vitesse: 0, but: 0, amorti: 1, reponse: .4 });
  const R = { x: ressort(), y: ressort(), e: ressort(), f: ressort() };

  function viser(buts, { amorti = 1, reponse = .4 } = {}) {
    if (animationsReduites()) { amorti = 1; reponse = .12; }
    for (const [nom, but] of Object.entries(buts)) Object.assign(R[nom], { but, amorti, reponse });
    if (!boucle) {
      dernier = performance.now();
      boucle = requestAnimationFrame(avancer);
    }
  }

  // Pose la photo sans animation (pendant que le doigt la tient)
  function poser(valeurs) {
    for (const [nom, v] of Object.entries(valeurs)) Object.assign(R[nom], { v, but: v, vitesse: 0 });
    dessiner();
  }

  function avancer(temps) {
    const duree = Math.min((temps - dernier) / 1000, .05);
    dernier = temps;
    const pas = Math.max(1, Math.ceil(duree / .004));
    let bouge = false;

    for (const [nom, r] of Object.entries(R)) {
      const w = 2 * Math.PI / r.reponse;
      for (let i = 0; i < pas; i++) {
        r.vitesse += (-w * w * (r.v - r.but) - 2 * r.amorti * w * r.vitesse) * (duree / pas);
        r.v += r.vitesse * (duree / pas);
      }
      const seuil = nom === 'x' || nom === 'y' ? .3 : .002;
      if (Math.abs(r.v - r.but) < seuil && Math.abs(r.vitesse) < seuil * 20) {
        r.v = r.but;
        r.vitesse = 0;
      } else {
        bouge = true;
      }
    }

    dessiner();
    boucle = bouge ? requestAnimationFrame(avancer) : 0;
    if (!bouge && ferme) terminer();
  }

  function arreter() {
    cancelAnimationFrame(boucle);
    boucle = 0;
    for (const r of Object.values(R)) Object.assign(r, { vitesse: 0, but: r.v });
  }

  function dessiner() {
    const { x, y, e, f } = R;
    const echelle = Math.max(e.v, .01);
    photo.style.transform =
      `translate(${x.v - base.l * echelle / 2}px, ${y.v - base.h * echelle / 2}px) scale(${echelle})`;
    const opacite = borner(f.v, 0, 1);
    fond.style.opacity = opacite;
    croix.style.opacity = opacite;
    legende.style.opacity = opacite * borner(1 - (echelle - 1) * 3, 0, 1);
  }

  /* ------------------------------------------------------------------------
     GÉOMÉTRIE
     ------------------------------------------------------------------------ */
  const borner = (v, min, max) => Math.min(max, Math.max(min, v));
  const elastique = (depasse, taille) => depasse * taille * .55 / (taille + .55 * Math.abs(depasse));
  const elan = vitesse => vitesse / 1000 * .99 / (1 - .99);
  const centre = () => ({ x: innerWidth / 2, y: (innerHeight - 60) / 2 });

  function calculerBase() {
    const l = photo.naturalWidth || 1;
    const h = photo.naturalHeight || 1;
    const k = Math.min(Math.min(innerWidth - 40, 760) / l, (innerHeight - 250) / h);
    base = { l: l * k, h: h * k };
    photo.style.width = base.l + 'px';
    photo.style.height = base.h + 'px';
  }

  // Où se trouve la photo dans la page (image réelle, sans les marges du cadre)
  function place() {
    if (!origine || !origine.isConnected) return null;
    const c = origine.getBoundingClientRect();
    if (!c.width || c.bottom < 0 || c.top > innerHeight) return null;
    return {
      x: c.left + c.width / 2,
      y: c.top + c.height / 2,
      e: Math.min(c.width / base.l, c.height / base.h)
    };
  }

  // Limites de déplacement quand la photo dépasse l'écran
  function limites(e) {
    const c = centre();
    const dx = Math.max(0, (base.l * e - innerWidth) / 2 + 20);
    const dy = Math.max(0, (base.h * e - innerHeight) / 2 + 60);
    return e <= 1.01
      ? { x: [c.x, c.x], y: [c.y, c.y] }
      : { x: [c.x - dx, c.x + dx], y: [c.y - dy, c.y + dy] };
  }

  function resister(v, [min, max], taille) {
    if (v < min) return min + elastique(v - min, taille);
    if (v > max) return max + elastique(v - max, taille);
    return v;
  }

  /* ------------------------------------------------------------------------
     OUVRIR ET FERMER
     ------------------------------------------------------------------------ */
  function ouvrir(image, nom) {
    if (zoom.open) return;
    const produit = trouverProduit(nom);
    origine = image;
    ferme = false;
    photo.src = image.currentSrc || image.src;
    photo.alt = nom;
    titre.textContent = nom;
    aide.textContent = produit && produit.ref ? 'Réf. ' + produit.ref : '';
    calculerBase();
    zoom.showModal();

    const c = centre();
    if (animationsReduites()) {
      poser({ ...c, e: 1, f: 0 });
      viser({ f: 1 }, { reponse: .2 });
      return;
    }
    const depart = place();
    poser({ ...(depart || { ...c, e: .9 }), f: 0 });
    origine.style.visibility = 'hidden';
    viser({ ...c, e: 1, f: 1 });
  }

  function fermer(avecElan = false) {
    if (!zoom.open || ferme) return;
    ferme = true;
    const retour = animationsReduites() ? null : place();
    const reglage = avecElan ? { amorti: .86, reponse: .36 } : { reponse: .34 };
    if (retour) viser(retour, reglage);
    viser({ f: 0 }, { reponse: .3 });
    if (!retour) photo.animate({ opacity: [1, 0] }, { duration: 180, fill: 'forwards' });
  }

  function terminer() {
    if (origine) origine.style.visibility = '';
    photo.getAnimations().forEach(a => a.cancel());
    ferme = false;
    doigts.clear();
    if (zoom.open) zoom.close();
  }

  // Agrandit autour d'un point, qui reste sous le doigt
  function zoomer(e, point = centre()) {
    if (e <= 1.01) return viser({ ...centre(), e: 1, f: 1 });
    const rapport = e / R.e.v;
    const l = limites(e);
    viser({
      x: borner(point.x + (R.x.v - point.x) * rapport, ...l.x),
      y: borner(point.y + (R.y.v - point.y) * rapport, ...l.y),
      e, f: 1
    });
  }

  /* ------------------------------------------------------------------------
     GESTES
     ------------------------------------------------------------------------ */
  const doigts = new Map();
  let geste = null;
  let toucher = null;      // dernier toucher simple, pour le double toucher

  const milieu = () => {
    const p = [...doigts.values()];
    return { x: p.reduce((s, d) => s + d.x, 0) / p.length, y: p.reduce((s, d) => s + d.y, 0) / p.length };
  };
  const ecart = () => {
    const [a, b] = [...doigts.values()];
    return b ? Math.hypot(a.x - b.x, a.y - b.y) : 0;
  };

  // On repart toujours de la position affichée, jamais de la cible
  function commencerGeste(bouge = false) {
    geste = { m: milieu(), d: ecart(), x: R.x.v, y: R.y.v, e: R.e.v, bouge, traces: [], pince: doigts.size > 1 };
  }

  zoom.addEventListener('pointerdown', event => {
    if (event.target.closest('.zoom__fermer') || event.button > 0 || doigts.size > 1) return;
    zoom.setPointerCapture(event.pointerId);
    doigts.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const surPhoto = event.target === photo;
    if (surPhoto || doigts.size > 1) {
      arreter();
      ferme = false;         // attrapée pendant sa fermeture : elle reste ouverte
      photo.getAnimations().forEach(a => a.cancel());
    }
    const avant = geste;
    commencerGeste(Boolean(avant && avant.bouge));
    geste.surPhoto = surPhoto || Boolean(avant && avant.surPhoto) || doigts.size > 1;
  });

  zoom.addEventListener('pointermove', event => {
    if (!doigts.has(event.pointerId) || !geste) return;
    doigts.set(event.pointerId, { x: event.clientX, y: event.clientY });
    const m = milieu();
    let dx = m.x - geste.m.x;
    let dy = m.y - geste.m.y;

    if (!geste.bouge) {
      if (Math.hypot(dx, dy) < 8 && !geste.pince) return;
      geste.bouge = true;
      geste.m = m;           // pas de saut au moment où le geste démarre
      dx = dy = 0;
      if (!geste.surPhoto) { arreter(); ferme = false; geste.surPhoto = true; }
      Object.assign(geste, { x: R.x.v, y: R.y.v, e: R.e.v });
    }
    geste.traces.push({ x: m.x, y: m.y, t: event.timeStamp });
    if (geste.traces.length > 6) geste.traces.shift();

    if (geste.pince && doigts.size > 1) {
      let e = geste.e * ecart() / Math.max(geste.d, 1);
      if (e > ZOOM_MAX) e = ZOOM_MAX + elastique(e - ZOOM_MAX, 2);
      if (e < 1) e = 1 + elastique(e - 1, 1);
      const k = e / geste.e;
      return poser({ x: m.x + (geste.x - geste.m.x) * k, y: m.y + (geste.y - geste.m.y) * k, e, f: 1 });
    }

    if (geste.e > 1.01) {
      const l = limites(geste.e);
      return poser({
        x: resister(geste.x + dx, l.x, innerWidth),
        y: resister(geste.y + dy, l.y, innerHeight)
      });
    }

    // Taille normale : on emporte la photo, elle rétrécit et le fond s'efface
    const part = borner(Math.abs(dy) / (innerHeight * .6), 0, 1);
    const e = geste.e * (1 - part * .35);
    const k = e / geste.e;
    poser({
      x: m.x + (geste.x - geste.m.x) * k,
      y: m.y + (geste.y - geste.m.y) * k,
      e, f: 1 - part * .8
    });
  });

  function lacher(event) {
    if (!doigts.delete(event.pointerId) || !geste) return;
    if (doigts.size) {       // il reste un doigt : on continue
      commencerGeste(true);
      geste.surPhoto = true;
      return;
    }
    const g = geste;
    geste = null;

    if (!g.bouge) {
      if (event.type === 'pointercancel') return zoomer(R.e.v);
      if (!g.surPhoto) return fermer();
      const double = toucher && event.timeStamp - toucher.t < 320
        && Math.hypot(event.clientX - toucher.x, event.clientY - toucher.y) < 40;
      toucher = double ? null : { x: event.clientX, y: event.clientY, t: event.timeStamp };
      const cible = R.e.v > 1.3 ? 1 : ZOOM_DOUBLE;
      return zoomer(double ? cible : borner(R.e.v, 1, ZOOM_MAX), { x: event.clientX, y: event.clientY });
    }

    // Vitesse du doigt au moment où il lâche
    const a = g.traces[0];
    const b = g.traces[g.traces.length - 1];
    const duree = a && b ? b.t - a.t : 0;
    const immobile = !b || event.timeStamp - b.t > 80;
    const vx = duree && !immobile ? (b.x - a.x) / duree * 1000 : 0;
    const vy = duree && !immobile ? (b.y - a.y) / duree * 1000 : 0;
    R.x.vitesse = vx;
    R.y.vitesse = vy;

    if (R.e.v <= 1.01 && !g.pince) {
      const arrivee = R.y.v + elan(vy) - centre().y;
      if (event.type !== 'pointercancel' && Math.abs(arrivee) > 120) return fermer(true);
      return viser({ ...centre(), e: 1, f: 1 }, { amorti: .86, reponse: .36 });
    }
    const e = borner(R.e.v, 1, ZOOM_MAX);
    if (e <= 1.01) return viser({ ...centre(), e: 1, f: 1 });
    const l = limites(e);
    viser({ x: borner(R.x.v + elan(vx), ...l.x), y: borner(R.y.v + elan(vy), ...l.y), e, f: 1 });
  }
  zoom.addEventListener('pointerup', lacher);
  zoom.addEventListener('pointercancel', lacher);

  // Ordinateur : molette, + et -, 0
  zoom.addEventListener('wheel', event => {
    event.preventDefault();
    if (ferme || doigts.size) return;
    zoomer(borner(R.e.but * Math.exp(-event.deltaY * .003), 1, ZOOM_MAX), { x: event.clientX, y: event.clientY });
  }, { passive: false });

  zoom.addEventListener('keydown', event => {
    if (event.key === '+' || event.key === '=') zoomer(Math.min(R.e.but * 1.5, ZOOM_MAX));
    if (event.key === '-') zoomer(Math.max(R.e.but / 1.5, 1));
    if (event.key === '0') zoomer(1);
  });

  croix.addEventListener('click', () => fermer());
  zoom.addEventListener('cancel', event => { event.preventDefault(); fermer(); });
  zoom.addEventListener('close', () => { if (origine) origine.style.visibility = ''; });
  window.addEventListener('resize', () => {
    if (!zoom.open || ferme) return;
    calculerBase();
    viser({ ...centre(), e: 1, f: 1 });
  });

  /* ------------------------------------------------------------------------
     BRANCHEMENT : toutes les photos des cartes et des fiches
     ------------------------------------------------------------------------ */
  document.addEventListener('click', event => {
    const cadre = event.target.closest('[data-zoom]');
    const image = cadre && cadre.querySelector('img');
    if (image) ouvrir(image, cadre.dataset.zoom);
  });
}

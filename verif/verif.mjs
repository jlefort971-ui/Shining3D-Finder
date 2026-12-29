// Contrôle quotidien des références, lancé par GitHub (.github/workflows/verif.yml).
// Ne modifie jamais les catalogues : écrit le résultat dans un ticket GitHub.
import { readFileSync } from 'node:fs';
import { pathToFileURL } from 'node:url';

const TITRE = 'Contrôle des références';
const VHF = 'https://raw.githubusercontent.com/jlefort971-ui/vhf-dental-selector/main/';
// Formes des références SHINING 3D et vhf, pour repérer celles qui manquent au catalogue.
const FORMES = /(?<![A-Z0-9#])(?:C0\d{5}|ZA0\d{4}|M0000\d{4}|SS2\.10\.00\.\d{4}|[PZCMUG]\d{3}-(?:[RFT]\d?|FX)D?-\d{2}(?:-[TC])?)(?![A-Z0-9])/g;

export const normaliser = t => t
  .replace(/&(?:ndash|#8211|#x2013);|\\u2013|[\u2010-\u2015]/gi, '-')
  .replace(/&nbsp;|&#160;|\s+/gi, ' ').toUpperCase();

export const contient = (texte, ref) => new RegExp(
  `(?<![A-Z0-9#])${ref.toUpperCase().replace(/[.*+?^${}()|[\]\\]/g, '\\$&')}(?![A-Z0-9]|-[A-Z0-9])`).test(texte);

// refs : { référence: nom } ; pages : { url: { statut, texte } } ; avant : état précédent ou null
export function comparer(refs, pages, avant) {
  const etat = { vues: {}, inconnus: {}, statuts: {} };
  const alertes = [];
  for (const [url, { statut, texte }] of Object.entries(pages)) {
    const connus = Object.keys(refs).filter(r => texte && contient(texte, r));
    const inconnus = texte ? [...new Set(texte.match(FORMES))].filter(c => !(c in refs)) : [];
    // Une page sans aucune référence est un blocage ou une page vide, pas une disparition.
    const lisible = connus.length + inconnus.length > 0;
    etat.statuts[url] = lisible ? 'ok' : statut === 200 ? 'aucune référence lisible' : String(statut);
    if (avant && [404, 410].includes(statut) && avant.statuts[url] === 'ok') alertes.push(`Page supprimée : ${url}`);
    for (const r of Object.keys(refs)) {
      const vueAvant = avant?.vues[r]?.includes(url);
      if (connus.includes(r) || (!lisible && vueAvant)) (etat.vues[r] ??= []).push(url);
      else if (vueAvant) alertes.push(`**${refs[r]}** : la référence ${r} n’apparaît plus sur ${url}`);
    }
    for (const c of lisible ? inconnus : Object.keys(avant?.inconnus ?? {}).filter(c => avant.inconnus[c].includes(url)))
      (etat.inconnus[c] ??= []).push(url);
  }
  if (avant) for (const [c, urls] of Object.entries(etat.inconnus))
    if (!avant.inconnus[c] && urls.some(u => u in avant.statuts)) alertes.push(`Nouvelle référence, absente du catalogue : **${c}** sur ${urls[0]}`);
  return { etat, alertes };
}

export function rapport(refs, sansRef, etat, date) {
  const liste = l => l.length ? l.map(x => `- ${x}`).join('\n') : '- Rien';
  const cles = Object.keys(refs), vues = cles.filter(r => etat.vues[r]);
  const bloquees = Object.entries(etat.statuts).filter(([, s]) => s !== 'ok');
  return `Dernier contrôle : ${date}. Le programme ne modifie jamais les catalogues.

**${vues.length} références sur ${cles.length} retrouvées en ligne.**

### Produits sans référence dans le catalogue
${liste(sansRef)}

### Références vues en ligne, absentes du catalogue
${liste(Object.entries(etat.inconnus).map(([c, u]) => `${c} : ${u[0]}`))}

### Références qui ne sont sur aucune page surveillée
${liste(cles.filter(r => !etat.vues[r]).map(r => `${refs[r]} : ${r}`))}

### Pages illisibles aujourd’hui
${liste(bloquees.map(([u, s]) => `${u} (${s})`))}

<!-- ETAT ${JSON.stringify(etat)} -->`;
}

export const lireEtat = corps => JSON.parse(corps.match(/<!-- ETAT (.*) -->/)?.[1] ?? 'null');

async function telecharger(url) {
  try {
    const r = await fetch(url, {
      signal: AbortSignal.timeout(30000),
      headers: { 'user-agent': 'Mozilla/5.0 (compatible; controle-references)', 'accept-language': 'fr,en;q=0.8' }
    });
    return { statut: r.status, texte: r.ok ? normaliser(await r.text()) : '' };
  } catch (e) {
    return { statut: e.name === 'TimeoutError' ? 'trop lent' : 'connexion impossible', texte: '' };
  }
}

export async function catalogue(lireVhf) {
  const { PRODUITS, RESINES, REFS_KITS, REFS_VIS } = new Function(
    readFileSync(new URL('../data.js', import.meta.url), 'utf8') + ';return { PRODUITS, RESINES, REFS_KITS, REFS_VIS }')();
  const tout = [
    ...[...PRODUITS, ...RESINES].flatMap(p => p.teintes
      ? Object.entries(p.teintes).map(([t, r]) => [`${p.nom} ${t}`, r])
      : [[p.nom, p.ref]]),
    ...Object.entries(REFS_KITS).map(([k, r]) => [`Kit ${k}`, r]),
    ...Object.entries(REFS_VIS).map(([k, r]) => [`Vis ${k}`, r]),
    ...[...(await lireVhf('tools.json')).items, ...(await lireVhf('parts.json')).items].map(p => [`vhf ${p.name}`, p.reference])
  ];
  const vraie = r => /\d{3}/.test(r);
  return {
    refs: Object.fromEntries(tout.filter(([, r]) => vraie(r)).map(([n, r]) => [r, n])),
    sansRef: tout.filter(([, r]) => !vraie(r)).map(([n, r]) => `${n} (« ${r} »)`)
  };
}

async function github(chemin, methode = 'GET', corps) {
  const r = await fetch(`https://api.github.com/repos/${process.env.GITHUB_REPOSITORY}/${chemin}`, {
    method: methode, body: corps && JSON.stringify(corps),
    headers: { authorization: `Bearer ${process.env.GITHUB_TOKEN}`, accept: 'application/vnd.github+json' }
  });
  if (!r.ok) throw new Error(`GitHub ${methode} ${chemin} : ${r.status} ${await r.text()}`);
  return r.json();
}

async function principal() {
  const { refs, sansRef } = await catalogue(async f => {
    const r = await fetch(VHF + f);
    if (!r.ok) throw new Error(`Catalogue vhf illisible : ${f} (${r.status})`);
    return r.json();
  });
  const sources = JSON.parse(readFileSync(new URL('sources.json', import.meta.url), 'utf8'));
  const pages = Object.fromEntries(await Promise.all(sources.map(async u => [u, await telecharger(u)])));

  // Seul le ticket écrit par le programme est relu : le dépôt est public.
  const tickets = await github('issues?state=all&creator=github-actions%5Bbot%5D&per_page=100');
  const ticket = tickets.find(t => t.title === TITRE);
  const { etat, alertes } = comparer(refs, pages, ticket ? lireEtat(ticket.body) : null);
  const body = rapport(refs, sansRef, etat, new Date().toLocaleDateString('fr-FR', { timeZone: 'Europe/Paris' }));

  if (!ticket) await github('issues', 'POST', { title: TITRE, body, assignees: [process.env.GITHUB_REPOSITORY_OWNER] });
  else {
    // Le commentaire (qui envoie l’e-mail) part avant l’état : une panne entre les deux répète l’alerte au lieu de la perdre.
    if (alertes.length) await github(`issues/${ticket.number}/comments`, 'POST',
      { body: `À vérifier :\n\n${alertes.slice(0, 100).map(a => `- ${a}`).join('\n')}` });
    await github(`issues/${ticket.number}`, 'PATCH', { body });
  }
  console.log(body, '\nAlertes :', alertes);
  if (!Object.values(etat.statuts).includes('ok')) throw new Error('Aucune page lisible : contrôle impossible.');
}

if (import.meta.url === pathToFileURL(process.argv[1]).href) await principal();

import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { catalogue, comparer, contient, lireEtat, normaliser, rapport } from './verif.mjs';

const refs = { 'C010350': 'F1', 'P250-F1-40': 'Fraise', '682000 0012': 'Tuyau' };
const page = (t, statut = 200) => ({ statut, texte: normaliser(t) });

test('lecture des références', () => {
  assert.ok(contient(normaliser('SKU: SH-C010350<'), 'C010350'));
  assert.ok(contient(normaliser('P250–F1&ndash;40 /'), 'P250-F1-40'));
  assert.ok(contient(normaliser('682000&nbsp;0012'), '682000 0012'));
  assert.ok(!contient('P250-F1-40-T', 'P250-F1-40'));
  assert.ok(!contient('C0103501', 'C010350'));
});

test('remplacement, blocage et suppression', () => {
  const { etat, alertes } = comparer(refs, { a: page('C010350') }, null);
  assert.deepEqual(alertes, []);
  const relu = lireEtat(rapport(refs, [], etat, 'x'));
  assert.deepEqual(relu, etat);
  assert.equal(comparer(refs, { a: page('C010999') }, relu).alertes.length, 2);
  for (const p of [page('captcha'), page('', 403)]) {
    const r = comparer(refs, { a: p }, relu);
    assert.deepEqual(r.alertes, []);
    assert.deepEqual(r.etat.vues, relu.vues);
  }
  assert.equal(comparer(refs, { a: page('', 404) }, relu).alertes.length, 1);
  assert.deepEqual(comparer(refs, { a: page('C010350') }, relu).alertes, []);
});

test('catalogue réel et liste des pages', async () => {
  const { refs, sansRef } = await catalogue(async () => ({ items: [{ name: 'x', reference: '232512' }] }));
  assert.equal(refs.C010350, 'AccuFab-F1');
  assert.equal(refs.M00002652, 'TN11 A1');
  assert.ok(sansRef.some(s => s.startsWith('CB12 B2')));
  assert.equal(refs.ZA00300, 'Kit D48-A');
  assert.equal(refs['232512'], 'vhf x');
  assert.ok(sansRef.some(s => s.startsWith('Ceramix Nano')));
  JSON.parse(readFileSync(new URL('sources.json', import.meta.url))).forEach(u => new URL(u));
});

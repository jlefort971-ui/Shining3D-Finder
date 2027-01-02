# Shining Hub

**V4, « la loupe »** : huit fenêtres bleues qui s'ouvrent sous le doigt, recherche générale tolérante aux fautes.

Catalogue dentaire SHINING 3D en application web installable (PWA), hébergée sur Render.

## Les fichiers

| Fichier | Rôle |
|---|---|
| `index.html` | La structure de la page |
| `styles.css` | Tout le visuel (les huit bleus sont dans `TONS`, dans `app.js`) |
| `data.js` | **Le catalogue** : produits, références, kits IPG, résines, fiches techniques |
| `app.js` | La logique, en 12 sections commentées (sommaire en haut du fichier) |
| `sw.js` | Mode hors connexion (charge toujours la version en ligne en priorité) |
| `manifest.webmanifest` | Nom et icônes de l'app installée |
| `icons/` | Logo, icône d'écran d'accueil (iPhone et Android), favicon |
| `assets/` | Photos des produits |

Pour ajouter ou corriger un produit, modifiez seulement `data.js`.

## Mise en ligne (Render, site statique)

1. Remplacez **tout** le contenu du dépôt GitHub par le contenu de ce dossier
   (les fichiers doivent être à la racine du dépôt, pas dans un sous-dossier).
2. Réglages Render inchangés : Static Site, Build Command `echo ready`, Publish Directory `.`.
3. Commit, puis attendez le statut « Live ».

## Icône sur l'écran d'accueil

- **iPhone** : ouvrir le site dans Safari > bouton Partager > « Sur l'écran d'accueil ».
- **Android** : Chrome > menu ⋮ > « Installer l'application » ou « Ajouter à l'écran d'accueil ».

Icône : « SH » en bloc de verre bleu (toutes les tailles sont dans `icons/`).

Si l'ancienne icône apparaît encore, supprimez le raccourci existant puis ajoutez-le à nouveau.

## Limites

Les correspondances kits IPG / marques d'implants ne sont pas certifiées. Les photos de kits, vis,
scanflags et chariots peuvent illustrer une famille plutôt qu'une variante précise.
La référence Ceramix Nano et sa catégorisation restent à vérifier.

# Cartes des trajets (défis)

Les cartes « De Cruzy à Toulouse », « Pôle Nord », « Sète à Ajaccio » et « Tour de l'Hérault » (télé, onglet Défis, images de bilan)
sont dessinées à partir de `trajets-fond.js` : fond de carte (côtes, départements ou pays, fleuves, villes) et tracé lissé de chaque trajet.

- **Ne pas modifier `trajets-fond.js` à la main** : il est généré par `node outils/fond-trajets.cjs` (télécharge les données la première fois, hors dépôt).
- Pour changer un trajet (étapes, villes, tracé) : modifier la définition `TRAJETS` dans `outils/fond-trajets.cjs`, relancer le script, puis lancer `node outils/carte.cjs`.
- Les textes (titres, phrases du Sergent-Chef, icône, couleurs) sont dans `TRAJETS` de `index.html`.

Sources et licences : Natural Earth (domaine public) pour les côtes, les pays et les fleuves ; IGN Admin Express, via
gregoiredavid/france-geojson (Licence Ouverte Etalab) pour les départements. La vignette de la caserne est une vue aérienne © Google (mention sur les images).

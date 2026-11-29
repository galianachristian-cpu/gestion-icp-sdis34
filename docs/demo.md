# Version de démonstration

Pour présenter l'application (état-major, service APS…) **sans montrer de vraies données** :

- `…/gestion-icp-sdis34/?demo` : vue direction (tout l'administrateur)
- `…/?demo=chef` : compte « chef de centre » (couleurs seulement)
- `…/?demo=pompier` : espace personnel d'un pompier (Thomas Rivière, fictif)
- `…/?demo=tv` : télé de la salle
- `&nobar` en plus : sans le bandeau « DÉMO » (pour filmer)

Comment ça marche : `demo/demo-supabase.js` remplace le client Supabase par un faux serveur **en mémoire**. Rien n'est lu ni envoyé
au vrai serveur, tout revient à zéro au rechargement. `demo/donnees.js` fabrique 18 pompiers **imaginaires** (résultats tirés dans les barèmes
officiels, graine fixe), 3 défis, des séances, une session ICP, des pannes, etc., datés par rapport à aujourd'hui. Les pages `index.html`,
`rame.html` et `sport/index.html` ne chargent ces fichiers que si l'adresse contient `demo`.

Aucune donnée réelle dans `demo/` : si on modifie ces fichiers, garder des noms et des résultats imaginaires.

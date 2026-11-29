# envoyer-rappels

Appelée toutes les 15 minutes par pg_cron (`rappels-seances`). Envoie une
notification poussée aux appareils abonnés dont l'heure et le jour correspondent,
au plus une fois par jour et par appareil. Les abonnements périmés (404/410)
sont supprimés automatiquement.

`?test=<pompier_id>` envoie immédiatement une notification de test à tous les
appareils de ce pompier, sans tenir compte de l'heure ni du jour.

Secrets (Edge Functions → Secrets) :
- `VAPID_PUBLIC` : clé publique, la même que `PUSH_PUB` dans l'appli (87 caractères).
- `VAPID_PRIVATE` : clé privée (43 caractères), jamais dans le code.
- `VAPID_SUBJECT` : `mailto:` suivi d'une adresse de contact.
- `CRON_SECRET` (facultatif) : si défini, la fonction exige l'en-tête `x-cron-secret`.

Les clés sont nettoyées à la lecture (espaces, retours à la ligne, `=` final) :
une valeur collée avec un caractère en trop ne casse plus l'envoi.

## Sécurité (07/11/2026)

La fonction refuse tout appel (401) qui ne porte pas l'en-tête `x-cron-secret`.
La clé est tirée au hasard et rangée dans la table `secrets_internes` (RLS sans politique,
droits retirés à `anon` et `authenticated` : illisible depuis l'appli). La tâche pg_cron
`rappels-seances` la lit et l'envoie à chaque appel. Pour un test manuel :
`select net.http_post(url := '.../envoyer-rappels?test=<pompier_id>', headers := jsonb_build_object('x-cron-secret',(select valeur from public.secrets_internes where nom='cron_rappels')));`

## Relance du Sergent-Chef (29/11/2026)

Réglage dans l'appli (Défis → « 📣 Relance du Sergent-Chef », admin), rangé dans `reglages_icp`
(clé `relance` : `actif`, `jours`, `heure`). À l'heure réglée, les pompiers abonnés qui ont déjà
participé (défis ou Rame en direct) mais n'ont rien fait depuis `jours` jours reçoivent une
notification ; la date est notée dans `relances_icp` (au plus une relance tous les `jours` jours).

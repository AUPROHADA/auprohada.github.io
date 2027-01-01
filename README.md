# AUPROHADA

## Association Universitaire pour la Promotion du Droit OHADA

L’AUPROHADA est une association universitaire qui promeut et vulgarise le droit des affaires harmonisé en Afrique (droit OHADA). Elle mène des actions de formation, de réflexion et de sensibilisation auprès des étudiants, des universitaires et des professionnels du droit.

**Site officiel : [https://auprohada.github.io/](https://auprohada.github.io/)**

## Contenu du site

Le site présente l’association, ses activités, les ressources OHADA, la rubrique d’actualités intégrée à `index.html`, la galerie de photographies du dépôt et les moyens de contact. Le catalogue `publications.js` conserve les publications relayées depuis OHADA.com ; leurs fiches s’ouvrent dans l’application principale et renvoient à leurs sources éditoriales. Les images des publications sont servies par OHADA.com. Les noms des responsables et partenaires ne sont affichés qu’après confirmation. Le formulaire de contact prépare un e-mail dans le logiciel de messagerie du visiteur ; il ne possède pas de service d’envoi côté serveur. Chaque matière OHADA ouvre une fiche dédiée via `acte-uniforme.html?matiere=<slug>`. Le PDF officiel de l’AUPSRVE 2023 est hébergé avec le site et se télécharge directement; les autres PDF disponibles sont liés à leurs sources officielles dans un nouvel onglet. Aucun PDF direct du SYCEBNL n’a encore été identifié.

Le catalogue `publications.js` alimente les actualités de l’accueil et la rubrique Activités. Chaque publication publiée reçoit une fiche de lecture dans l’application principale. Pour ajouter une publication, compléter ce catalogue avec son titre, sa catégorie, ses dates, son résumé, son visuel, sa source et ses sections. Le système typographique commun défini dans `editorial.css` utilise Montserrat pour les titres et Poppins pour l’interface et les textes.

Le composant commun `image-viewer.js` ouvre les images dans une lightbox proportionnelle, avec commandes de galerie et navigation clavier. Les liens de couverture vers les articles restent actifs et disposent d’une commande distincte pour agrandir le visuel. Aucun zoom dans la lightbox n’est activé.

Les pages `mentions-legales.html`, `confidentialite.html` et `conditions-utilisation.html` contiennent les informations connues et signalent les éléments qui doivent encore être confirmés par l’association. Aucun suivi Google Analytics n’est activé dans l’attente d’un identifiant de mesure valide.

## Présentation et sécurité

La page d’accueil met en avant les actualités et publications de l’AUPROHADA via un lien vers leur source éditoriale ; elle n’en copie ni les textes ni la maquette. La navigation externe est maintenue avec `noopener noreferrer`.

Les pages HTML définissent une CSP en balise meta, une politique de référent et `upgrade-insecure-requests`. Le JavaScript inline de la page principale est autorisé par son empreinte SHA-256. Les styles inline restent autorisés pour préserver les styles actuels. Le site publié redirige actuellement HTTP vers HTTPS et le serveur GitHub Pages renvoie HSTS ; une CSP en balise meta ne remplace pas les en-têtes HTTP tels que `frame-ancestors` ou `X-Frame-Options`.

Le site est statique : il n’y a ni authentification, stockage de mots de passe, base de données, sessions, téléversement de fichiers, interface d’administration ni paiement. Les formulaires appliquent des contraintes de saisie dans le navigateur, mais aucune validation côté serveur n’existe. Le contact et la newsletter préparent un courriel à l’adresse de contact de l’association; pour la newsletter, l’envoi intervient après le consentement et doit être confirmé dans la messagerie du visiteur. Le site ne reçoit ni ne stocke directement ces données; les protections serveur comme CSRF et les contrôles anti-SQL ne s’appliquent pas à ces formulaires.

Le dépôt ne déclare pas de dépendances de paquets applicatives. Les deux actions du workflow de sauvegarde sont épinglées à des versions Git vérifiées et le jeton du workflow est limité à la lecture du contenu. Une recherche heuristique de motifs de clés dans les objets Git accessibles n’a révélé aucun secret évident; elle ne remplace pas l’analyse de secret d’un fournisseur dédié. Les éléments non définis dans la liste de protections initiale (points 4 et 12) ne peuvent pas être évalués.

## Sauvegarde

Le workflow GitHub Actions `.github/workflows/weekly-backup.yml` crée chaque semaine une archive Git du dépôt, conservée comme artefact pendant 90 jours. Il peut aussi être lancé manuellement depuis l’onglet **Actions**. Cette sauvegarde reste hébergée dans le même dépôt GitHub et ne remplace donc pas une copie indépendante conservée hors de GitHub.
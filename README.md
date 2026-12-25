# AUPROHADA

## Association Universitaire pour la Promotion du Droit OHADA

L’AUPROHADA est une association universitaire qui promeut et vulgarise le droit des affaires harmonisé en Afrique (droit OHADA). Elle mène des actions de formation, de réflexion et de sensibilisation auprès des étudiants, des universitaires et des professionnels du droit.

**Site officiel : [https://auprohada.github.io/](https://auprohada.github.io/)**

## Contenu du site

Le site présente l’association, ses activités, les ressources OHADA, une page `actualites.html` consacrée à une sélection de publications vérifiées sur OHADA.com, la galerie de photographies du dépôt et les moyens de contact. Les articles renvoient à leurs sources éditoriales ; les images d’articles sont servies par OHADA.com. Les noms des responsables et partenaires ne sont affichés qu’après confirmation. Le formulaire de contact prépare un e-mail dans le logiciel de messagerie du visiteur ; il ne possède pas de service d’envoi côté serveur.

Le catalogue `publications.js` alimente les actualités de l’accueil, la rubrique Activités et le journal. Chaque publication publiée reçoit une page de lecture via `actualites.html?article=<slug>`. Pour ajouter une publication, compléter ce catalogue avec son titre, sa catégorie, ses dates, son résumé, son visuel, sa source et ses sections. Le système typographique commun défini dans `editorial.css` utilise Montserrat pour les titres et Poppins pour l’interface et les textes.

Le composant commun `image-viewer.js` ouvre les images dans une lightbox proportionnelle, avec commandes de galerie et navigation clavier. Les liens de couverture vers les articles restent actifs et disposent d’une commande distincte pour agrandir le visuel. Aucun zoom dans la lightbox n’est activé.

Les pages `mentions-legales.html`, `confidentialite.html` et `conditions-utilisation.html` contiennent les informations connues et signalent les éléments qui doivent encore être confirmés par l’association. Aucun suivi Google Analytics n’est activé dans l’attente d’un identifiant de mesure valide.

## Présentation et sécurité

La page d’accueil met en avant les actualités et publications de l’AUPROHADA via un lien vers leur source éditoriale ; elle n’en copie ni les textes ni la maquette. La navigation externe est maintenue avec `noopener noreferrer`.

Les pages HTML définissent une politique CSP en balise meta et une politique de référent. Le JavaScript inline de la page principale est autorisé par son empreinte SHA-256 ; les pages légales chargent leur script local. Les styles inline restent autorisés pour préserver les styles actuels. GitHub Pages ne permet pas de définir ici des en-têtes HTTP personnalisés : cette CSP ne remplace donc pas des en-têtes comme `frame-ancestors`, HSTS ou `X-Frame-Options`.

Le formulaire reste entièrement côté navigateur : les contraintes de saisie et longueurs maximales limitent les entrées, puis un lien `mailto:` prépare un courriel que le visiteur doit envoyer lui-même. Le site ne possède ni backend, ni session, ni stockage ou traitement serveur des messages ; les protections serveur telles que CSRF ne s’appliquent donc pas à ce formulaire.

## Sauvegarde

Le workflow GitHub Actions `.github/workflows/weekly-backup.yml` crée chaque semaine une archive Git du dépôt, conservée comme artefact pendant 90 jours. Il peut aussi être lancé manuellement depuis l’onglet **Actions**. Cette sauvegarde reste hébergée dans le même dépôt GitHub et ne remplace donc pas une copie indépendante conservée hors de GitHub.
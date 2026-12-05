# Journal des modifications

Format : [Keep a Changelog](https://keepachangelog.com/fr/1.1.0/), versions [SemVer](https://semver.org/lang/fr/), dates AAAA-MM-JJ. Les versions antérieures à 3.4.0 gardent leur rédaction d'origine.

## Non publié

### Ajouté

- `branding/icone.svg` (icône du dépôt) et captures du cadran d'actualisation et de la notification Windows (`docs/captures/`).

### Modifié

- Rangement du dépôt, sans nouvelle version : README refait pour les deux extensions (modèle MailBridge : dépannage, limites, organisation du dépôt) ; `test/` devient `tests/`, `dev/serve.mjs` devient `scripts/serveur-test.mjs`, `docs/img/` devient `docs/captures/` ; guide du développeur et SECURITY.md complétés pour la variante « Actualisation et notifications ».
- Retirés du dépôt et rangés hors dépôt (`_archives/`, ignoré par Git) : la maquette de l'ancien thème, les documents de propositions à l'éditeur de RG, les anciennes captures du thème et leur script de génération.

### Corrigé

- Adresse IP d'exemple de `tests/surfaces.html` remplacée par une adresse de documentation (`192.0.2.10`).
- Lien cassé vers `THIRD-PARTY-NOTICES.md` dans `docs/DEVELOPPEMENT.md`.

## 3.6.2 — 2026-12-05

### Corrigé

- **Cadran d'actualisation : la ligne du bouton était trop haute.** La pastille de compte à rebours agrandissait le bouton « Actualisation auto » de 1,6 px (31,6 px contre 30 px pour « Créer » et « Filtres »), ce qui décalait la barre. Hauteur de ligne de 16 px, marges négatives et alignement centré : le bouton garde ses 30 px (mesuré sur le site réel). Variante et extension complète.

## 3.6.1 — 2026-12-05

### Corrigé

- Publication : la release n'embarquait que le zip du thème ; le zip de la variante « Actualisation et notifications » (`rg-system-actualisation-<version>.zip`) est maintenant joint lui aussi. Aucun changement dans les extensions.

## 3.6.0 — 2026-12-05

### Ajouté

- **Nouvelle variante « RG System – Actualisation et notifications »** (`dist/extension-lite`, zip `rg-system-actualisation-<version>.zip` dans la release), pour qui n'a plus besoin du thème : aucun habillage, seulement le cadran d'actualisation (pastille de compte à rebours près du bouton « Actualisation auto ») et les notifications Windows. Réglages dans `chrome.storage.local` (le panneau fonctionne sans onglet RG), notifications **activées par défaut**, notification de bienvenue à l'installation, bouton de test, état du dernier relevé et autorisation d'Edge dans le panneau, permissions réduites à `notifications` et `storage`.

### Corrigé

- **Refonte de l'interface de RG System : deux repères cassés, corrigés (extension complète et variante).** Le menu n'a plus d'entrée `#menu-tickets` (l'actualisation douce ne cliquait sur rien) et l'arborescence React n'a plus de `li[id]` (le nœud racine n'était jamais trouvé : **aucune notification n'était jamais envoyée**). L'entrée « Tickets » est maintenant le lien `#menu-details a[href$="/page/ticket"]` et le nœud racine se lit dans `data-node-id` de la première ligne de l'arbre (dernier identifiant connu mémorisé). La liste des tickets (`/action/page/ticket/filter`, colonnes, pagination) est inchangée.
- Vérifié sur le site réel (compte avec SSO Microsoft 365) : le bouton « Actualisation auto » d'origine est réactivé par l'extension après chaque rechargement, le cadran décompte, la liste est relue chaque minute et l'état de surveillance survit au rechargement complet de la page par RG (renouvellement de session Microsoft, toutes les 1 à 3 minutes, **avec ou sans extension**).
- **Correction (extension complète et variante)** : dans le relevé des tickets, une expression régulière `/s+/g` (au lieu de `/\s+/g`) remplaçait chaque lettre « s » par une espace dans les textes des notifications (« Mi e à jour », « Serveur » → « erveur »).

## 3.5.0 — 2026-10-19

### Modifié

- **Menu plus aéré, comme celui de Webgest** (style Arobase) : menu étendu à **220 px** (200 d'origine) et rail de **60 px** (40 d'origine) avec des pastilles de 40 x 38 px et 3 px d'écart ; entrées étendues de 38 px. Le bouton « Style » du bas et le volet qui s'ouvre à côté d'une icône suivent. Le style « RG System revisité » garde les dimensions d'origine.
  - Technique : les largeurs de RG sont codées en dur à plusieurs endroits (menu, rail, logo, volet, poignée de l'arborescence, rail de l'arborescence en superposition) ; elles passent par les jetons `--rgx-menu-w` et `--rgx-rail-w` (200 / 40 px en repli dans les modules partagés). La barre de défilement du rail (écran bas) est masquée : elle prenait 10 px des 60 et créait un défilement horizontal.

## 3.4.3 — 2026-10-18

### Corrigé

- **Étiquettes d'état neutres** (« Mis à jour », « Pas installé », « Désactivé »…) : la règle des étiquettes sans variante leur laissait un fond et un anneau intérieur qui se voyaient comme un filet sous le texte, et leur hauteur de ligne (12 px pour un texte de 12 px, avec rognage) coupait jambages et accents. Point gris + texte, sans filet, hauteur de ligne de 16 px.

## 3.4.2 — 2026-10-18

### Modifié

- **Fiche agent : le premier bloc** (date d'installation, type d'agent, version, IP, proxy) était une pile de lignes grises sans cadre, alors que « Informations » juste dessous est une carte. Il devient une carte identique (bord, rayon, fond) avec les mêmes lignes zébrées discrètes.

## 3.4.1 — 2026-10-18

### Corrigé

- **Menu réduit : filet vertical interrompu sur le haut.** Les blocs de l'en-tête du menu (logo, bouton, recherche) font 40 px dans un menu de 39 px utiles et recouvraient le filet de droite jusqu'à environ 90 px du haut. Le filet est redessiné par-dessus (style Arobase), continu sur toute la hauteur, en clair et en sombre.

## 3.4.0 — 2026-10-18

Passe d'uniformisation sur le site réel (retours détaillés, page par page).

### Modifié

- Technique : jetons `--rgx-th-bg`, `--rgx-th-ink` et `--rgx-th-line` (teinte d'en-tête dérivée de la couleur du module) lus par `99-coherence.css` avec repli sur les gris du style « RG System revisité ».

### Corrigé

- **Infobulles** (nom du nœud au survol d'une synthèse, « Actualiser », « Trier »…) : elles étaient blanches avec une flèche noire (une règle des fenêtres flottantes les écrasait) ; elles sont maintenant en encre inversée, flèche assortie, partout, comme dans le Pedigree.
- **Fenêtre d'agent** (survol d'un nom d'hôte) : trois couches imbriquées (conteneur carré avec ombre, couche de 4 px, carte de 14 px) laissaient voir un coin carré derrière le coin arrondi. Une seule enveloppe porte bord, rayon et ombre.
- **En-têtes de tableaux** : les synthèses (Vues) n'avaient pas d'en-tête teinté et leur première ligne portait un filet haut en plus du bord du tableau (double trait). Teinte de la couleur du module, filet supprimé. Même correction pour le panneau « Informations » de Windows Update et le bandeau de statistiques de Consommation IA (cartes imbriquées, chacune avec son bord).
- **En-têtes qui se décalent au survol** (Windows Update, Pedigree…) : l'icône « masquer la colonne » n'était affichée qu'au survol et élargissait l'en-tête. Sa place est réservée en permanence ; plus aucun décalage (mesuré).
- **Interrupteurs On / Off** (plugins, règles, App Manager…) : vrais interrupteurs à pastille ronde, aux couleurs du thème, clair et sombre. Les interrupteurs React (Consommation IA) passent aussi à la couleur du bouton primaire.
- **Boutons d'icônes des listes** (actualiser, densité, exporter, colonnes) : boutons carrés séparés, comme ceux des cartes.
- **Onglets « Courant / Tous »** (Custom scripts) : la piste était grise opaque ; elle reprend le rail clair des autres onglets (le sélecteur « Switch » de RG contenait le commutateur de vues et lui donnait son fond).
- **Tableaux et listes qui n'étaient pas stylés** : Actions › Services (carte, en-tête teinté, filets, boutons d'action alignés et lisibles), Données › Services (tableau dont l'en-tête est la première ligne), Gestion › Utilisateurs, Journal d'événements, Alertes › Communication et Configuration › Plugins (bandeau d'en-tête teinté, intitulés alignés sur les colonnes), listes zébrées (plus de bandes grises).

## 3.3.1 — 2026-10-18

- **Page de connexion : le visuel promotionnel de RG n'est plus utilisé en fond.** Il est remplacé (style Arobase) par un fond abstrait discret aux couleurs du thème (halos turquoise, violet et vert sur gris très clair, ou sur le fond sombre). Le bouton « image nette » de la 3.3.0 disparaît avec lui.
- **Page de connexion : carte enfin centrée dans la fenêtre.** La carte était trop haute d'environ 133 px : le conteneur est une grille centrée dont les pseudo-éléments « clearfix » de Bootstrap (`::before` / `::after`) sont des éléments fantômes ; la 3.3.0 en avait fait un élément de fond, ce qui déséquilibrait la grille. Ils sont désormais retirés. Écart mesuré : 0 px en horizontal et en vertical, sans défilement, en clair et en sombre, dans les deux styles, de 390 à 1920 px de large.

## 3.3.0 — 2026-10-18

- **Arborescence — ligne suivante surlignée** : en style Arobase, la copie de l'arborescence que jsTree garde pour les barres pleine largeur (`.jstree-wholerow`) devenait visible avec le voile de sélection, et sa sélection est décalée d'une ligne quand des nœuds s'ouvrent. Elle reste maintenant toujours transparente.
- **Arborescence — texte décalé au survol de l'élément sélectionné** : RG ajoutait un filet de 1 px (`a.jstree-clicked.jstree-hovered`) qui poussait le texte de quelques pixels. Corrigé dans les deux styles (texte à la même position au repos et au survol, mesuré).
- **Page de connexion, comme Webgest** (style Arobase) : le visuel de RG est affiché en fond, flouté sous un voile sombre, avec une carte translucide et un bouton « œil » pour voir l'image nette (mémorisé). Le style « RG System revisité » garde la carte centrée sans image. Corrigé aussi un défilement parasite de 48 px sur cette page.

## 3.2.0 — 2026-10-18

- **Invitation à activer les notifications de tickets** : une carte en bas à droite de RG, affichée quelques secondes après le chargement de la session (jamais sur la page de connexion) tant que les notifications sont désactivées. « Activer » les active et envoie tout de suite une notification de test ; « Plus tard » redemande dans 7 jours ; « Ne plus demander » arrête. Sans elle, personne ne pensait à ouvrir le panneau de l'extension. Le choix est mémorisé (`rgx.notifyAsk`).

## 3.1.1 — 2026-10-18

- **Menu réduit : la recherche recouvrait le bouton de retour au menu complet** (impossible de cliquer dessus). Dans la 3.1.0, la grille du menu avait une première ligne de 57 px fixe pour y loger le bouton « Style » en bas ; en menu réduit l'en-tête (logo + bouton) est plus haut (88 px), donc la recherche passait par-dessus. La première ligne s'adapte maintenant à son contenu. Vérifié avec de vrais clics : le bouton bascule bien rail ↔ menu complet.

## 3.1.0 — 2026-10-18

- **Deux styles au choix** : **Arobase** (v3, aligné sur Webgest, par défaut) et **RG System revisité** (le style des versions 2.x). Un bouton « palette » en bas du menu de gauche (libellé du style courant, icône seule quand le menu est réduit) et un sélecteur « Style » dans le panneau de l'extension. Le clair / sombre reste indépendant (4 combinaisons). Le choix est mémorisé (`rgx.style`).
  - Technique : attribut `html[data-rgx-style]` ; les jetons des deux styles sont dans `00-tokens.css` ; le module `99-webgest.css` est restreint au style Arobase au build (`99-webgest.generated.css`) ; le bouton primaire passe par les jetons `--rgx-btn*`. Les contrastes AA des quatre jeux de jetons sont testés.
- **Alignement des tableaux React** : les libellés d'en-tête étaient décalés d'environ 12 px vers la droite par rapport au contenu des lignes (le remplissage de la cellule et celui de son conteneur interne se cumulaient). En-têtes et lignes partagent désormais la même marge, première et dernière colonnes comprises. Mesuré sur toutes les grilles du site (Pedigree, Windows Update, voisinage réseau, Assist, IA…).
- **Étiquettes** (« Ignoré », « Désactivé »…) : plus de filet intérieur qui se voyait comme un soulignement.

## 3.0.1 — 2026-10-18

Revue des écrans non encore vus avec le style Webgest, en clair et en sombre : volet du menu réduit, Jobs, Configuration (plugins, automatisation et calendrier), Messages, modales de création et de filtre des tickets.

- Le commutateur « Par politique / Par chronologie » (Jobs) reprend le rail gris et la pastille blanche des onglets (il restait plein encre en clair).
- Rien d'autre à corriger sur ces écrans.

## 3.0.0 — 2026-10-18

**Refonte du style d'après Webgest** (outil interne d'Arobase, `input.css`), pour qu'RG System et Webgest se ressemblent.

- **Langage « Obsidian / reading view »** : page blanche, aplats, **aucune ombre ni dégradé** (les « ombres » des fenêtres et menus sont un filet de 1 px), bordures fines, rayons de 6 et 8 px.
- **Jetons alignés sur Webgest** : `ink #16233F`, gris `#F6F6F4 / #EDECE8 / #E1DFDA`, marque `#0B6E8F`. Le **thème sombre** reprend les jetons du thème sombre de Webgest (surface `#12161D`, gris-bleu neutres, marque `#4DB8DD`) au lieu de l'ancien marine.
- **Menu et arborescence** en gris très clair (plus de barre marine) : entrées de 36 px, texte à 70 %, survol et entrée courante en voile, icône colorée par module (ambre Tickets, vert Backup, rose Cybersecurity, violet Configuration / Gestion).
- **Boutons** : primaire = encre pleine (« Créer », « Ouvrir », « Convertir… »), secondaire = blanc à filet. **Champs** : la mise au point passe par le bord encre (plus de halo).
- **Onglets en rail** gris clair avec pastille active blanche (Bootstrap et MUI). **Badges et pastilles de statut** en point + texte.
- **Tableaux** : en-têtes teintés de la couleur du module (9 % de teinte, texte 65 %), 12 px, sans capitales ; lignes à filets fins, survol gris très clair. **Titres de page** avec le court séparateur de 40 × 2 px à la couleur du module.
- **Avatar et bouton Brain** en encre ; infobulles en encre inversée ; palette Ctrl+K sans flou ; avertissements en aplat teinté sans liseré.
- **Correction** : l'icône « Rechercher » du menu réduit n'était pas alignée avec les autres (centrée à 24 px au lieu de 20 px : elle portait la marge de 4 px et la largeur du rail).
- Panneau de réglages de l'extension aligné sur les mêmes jetons ; captures du README régénérées.

## 2.1.0 — 2026-10-18

- **Notifications Edge pour les tickets** (nouveau, désactivées par défaut) : création d'un ticket, relance (le compteur « Relances » augmente) et clôture (le ticket quitte la liste des tickets actifs). Elles fonctionnent depuis **n'importe quelle page de RG** tant qu'un onglet RG reste ouvert (il peut être réduit). Un clic sur la notification ouvre l'écran du ticket. Réglages dans le panneau de l'extension : interrupteur général, un choix par type d'événement, bouton « Envoyer une notification de test ».
  - Fonctionnement : toutes les 60 s, la liste des tickets actifs du nœud racine est lue avec la requête que RG envoie lui-même (`/action/page/ticket/filter`, pagination `page` + `lastTicket` comme RG, jusqu'à 10 pages), comparée à l'état précédent mémorisé, et les différences sont envoyées au service worker qui affiche la notification. Aucun envoi à un tiers.
  - Garde-fous : rien n'est notifié au premier relevé ni après plus de 6 h d'absence ; plus de 3 événements du même type sont regroupés ; au-delà de 200 tickets actifs, les clôtures ne sont pas déduites ; une réponse inattendue (session expirée) ne modifie pas l'état ; un seul onglet interroge RG à la fois.
  - Nouvelle permission `notifications` et un service worker (`background.js`, sans accès réseau). README et SECURITY.md mis à jour.

## 2.0.0 — 2026-10-17

Mise à jour majeure : analyse « à l'envers » du site (quelles classes d'origine sur quelles pages, lesquelles gardent leur style), adaptation à toutes les largeurs d'écran, audit des textes.

- **Adaptation à la largeur d'écran** (nouveau). Jusqu'ici, sous ~900 px de large le contenu était inaccessible (menu 200 px + arborescence 310 px, défilement horizontal de toute la page). Désormais : menu réduit en rail d'icônes sous 1200 px, arborescence masquée sous 1000 px et ouvrable en superposition (avec voile, fermeture au clic ou à la navigation), menu et arborescence en tiroirs sous 768 px avec un bouton « menu » dans l'en-tête, en-tête compact (titre de la page, bascule de thème, avatar). L'état choisi par l'utilisateur est rétabli quand la fenêtre redevient large. Vérifié sur le site réel à 390, 768, 900, 1440 et 1920 px, en clair et en sombre : plus aucun débordement de page. Les écrans très denses défilent dans leur zone.
- **Chasse aux styles d'origine, par mesure** : pour chaque élément visible, comparaison du style avec et sans le thème (voir `docs/DEVELOPPEMENT.md`). Corrigés : fonds gris d'origine (fil d'Ariane, panneaux d'aide, historique de sauvegarde, avatars, adornments), filets `#ddd`, textes `#333` / `#707070` / marine illisibles en sombre, cases à cocher et interrupteurs RG, champ MUI à halo bleu, pastilles de compteur, balles de chargement, polices « Helvetica » restantes, couleurs en ligne (`#008800`, `#76da76`) selon le thème.
- **Tableaux** : toutes les familles prennent la même présentation (voir 1.8.2), plus la colonne Criticité.
- **Menu** : infobulle « Nom — à quoi sert la section » sur chaque entrée (utile en rail d'icônes).
- **Titres et textes** : relevé de ~750 libellés sur 49 pages, proposé à l'éditeur dans `docs/PROPOSITION-TEXTES.md` (langue, accents, genre de « template », casse, unités, actions ambiguës).
- **Barre d'outils des tickets** : flex avec retour à la ligne (1.8.1), alignée à gauche en mobile.
- **README et captures** régénérés (ajout d'une capture tablette) ; guide développeur complété.

## 1.8.2 — 2026-10-17

Harmonisation des tableaux (inventaire de toutes les familles de tableaux sur le site réel).

- **Tableaux** : les listes Bootstrap (Services, Inventaire logiciel) prennent la présentation des grilles React : carte à bord arrondi, en-tête discret en capitales, filets fins, espacement homogène. Même traitement pour le tableau MUI de Gestion › Quotas / profil, dont le texte restait **noir sur fond sombre**, et pour l'en-tête des listes en lignes-cartes (Journal d'événements, Gestion › Utilisateurs).
- **Colonne Criticité** (Vues › Statistiques, tickets) : la cellule passait en `inline-flex` et sortait de la mise en page du tableau (colonne écrasée, filets coupés).
- **Recherche** : les termes trouvés ne sont plus en jaune vif avec texte clair illisible.
- **Actions › Système** : la ligne de commande n'est plus un bloc gris `#333`.
- **Gestion › Utilisateurs** : pictogramme du titre à la taille et à la teinte des autres titres.
- **Icônes** : les sprites `backup` / `security` du sélecteur de colonnes du pedigree sont remplacés comme ceux du menu.

## 1.8.1 — 2026-10-17

Tests en direct des interactions (compte à rebours, palette, Brain, menu replié, infobulles).

- **Barre d'outils des tickets** : avec le compte à rebours de l'actualisation auto, « Clôturer tout » passait à la ligne et, quand la zone est étroite (menu replié, panneau Brain ouvert), les boutons recouvraient le sélecteur « par page ». La rangée est maintenant en flex avec retour à la ligne propre.
- **Infobulles RG** (statut, Windows Update…) : marine du thème, bordure fine, coins arrondis, interligne aéré.
- Vérifié sur le site réel : le compte à rebours se relance sans recharger la page, la recherche RG de la palette `Ctrl+K` renseigne et lance bien la recherche.

## 1.8.0 — 2026-10-17

Audit en direct sur la plateforme réelle, extension chargée (clair et sombre).

- **Polices** : Roboto, imposée par plusieurs composants RG, est remplacée par Inter via un alias `@font-face` (plus de police résiduelle).
- **Recherche rapide `Ctrl+K`** : ajoute les agents de la page et un choix « Rechercher « x » dans RG System ».
- **Icônes** : flèches, disquette, états Windows Update et sprites (sélecteur `xlink:href`).
- **Sombre** : sélecteur MUI de la page Jobs (fond blanc imposé par RG, y compris au focus).
- **Mise en page** : Configuration › Communication en grille à 7 colonnes, champs `select` / `input-group` à largeur minimale, accordéons, pastilles d'icônes, règles de relance, espacement des cellules.
- **Lisibilité** : chiffres des statistiques et légendes de graphiques plus contrastés en clair.
- **Tests** : limite de taille CSS portée à 600 Ko.

## 1.7.1 — 2026-10-17

- **Actualisation auto des tickets : état visible.** Tant qu'elle est active, le bouton est teinté, son icône tourne et un compte à rebours (« 42 s ») indique la prochaine actualisation (« … » si elle attend que vous ayez fini d'agir) ; l'infobulle le précise. Le décompte repart de zéro à chaque activation.
- **Documenté** : le rechargement complet de la page toutes les 2 à 3 minutes n'est pas dû à l'extension (mesuré sans elle : redirection vers `login.microsoftonline.com`) ; il est décrit dans `docs/PROPOSITION-RG.md` et dans les limites connues du README.

## 1.7.0 — 2026-10-17

Revue complète de la plateforme et finalisation du dépôt.

- **Toutes les pages du menu analysées** : 69 écrans capturés sur le site réel (dont recherche, vCenter, journal d'événements, inventaire logiciel, processus, Exchange, Replica, matériel, Messages, résumé quotidien, quatre assistants de restauration, profil, bibliothèque avec données), vérifiés en clair et en sombre par balayage automatique (contrastes, polices, débordements) et à l'œil.
- **Panneau de réglages** dans l'icône de l'extension : interrupteur général, thème (clair / sombre / auto), densité, actualisation auto des tickets, largeur d'origine de l'arborescence. Les réglages s'appliquent en direct. Le service worker disparaît (plus besoin).
- **Recherche rapide `Ctrl+K`** : nœuds de l'arborescence déjà chargés et pages du menu, navigation au clavier.
- **Texte complet au survol** des libellés tronqués par « … » (noms d'hôtes, e-mails, colonnes) : un `title` est posé s'il n'y en a pas déjà un.
- **Squelettes de chargement** (MUI Skeleton) avec reflet discret, désactivé si le système demande moins d'animations.
- **Corrections** : journal d'événements illisible en sombre (texte gris foncé imposé par un sélecteur à identifiant), libellés Information / Warning / Danger de la page Messages, légendes du profil, aperçu de notification, polices Roboto / Arial résiduelles.
- **Dépôt** : licence MIT, README refait (captures avant / après, direction visuelle), guide développeur déplacé dans `docs/DEVELOPPEMENT.md`, `CONTRIBUTING.md`, `SECURITY.md`, modèles de ticket et de pull request, intégration continue (tests + zip) et publication automatique du zip à chaque étiquette `vX.Y.Z`, `scripts/screenshots.mjs` pour régénérer les captures.

## 1.6.0 — 2026-10-17

- **Actualisation auto des tickets : plus de rechargement de la plateforme.** La liste est rafraîchie en cliquant par script sur l'entrée « Tickets » du menu (vérifié sur le site réel : les éléments de la page sont remplacés, arborescence et menu restent en place). Pas de rafraîchissement si un champ est en cours de saisie, si une fenêtre ou le détail d'un ticket est ouvert.
- **Fiche agent** : pastilles d'état en haut à droite (Windows Update, antivirus, sauvegarde, température) en disques homogènes de 34 px, teintés selon l'état ; panneau d'actions (Assist, Commande, Maintenance, Promouvoir, Désactiver, Redémarrer) en boutons carrés identiques ; lignes « Informations » en flex (la ligne « Système d'exploitation » et le champ « Date d'installation » ne se chevauchent plus).
- **Criticité** (tickets, statistiques, Configuration › Communication) : barres de niveau (3 = critique, 2 = moyenne, 1 = faible) aux couleurs du thème, au lieu de carrés pleins à ombre.
- **Icônes** : 22 glyphicons de plus remplacés par le jeu du thème (modifier, chevrons, pagination première/dernière page, menu « … », tri, cloche, livre, pouce…) ; sprites Commande, Maintenance, Calendrier, Drapeau, App Manager, Opérations, Sécurité, Sauvegarde, Température remplacés eux aussi.
- **Connexion** : même logo que la barre latérale (pastille « RG » + nom) ; titre centré.
- **Barre latérale** : hamburger de réduction aligné sur le bord droit des pastilles du menu ; marge haute au-dessus du premier niveau de l'arborescence.
- **Passe globale** : curseurs (main sur tout ce qui est cliquable, texte sur les champs, interdit sur le désactivé) ; échelle de titres unique (h1 → h6) ; polices Roboto résiduelles ramenées sur Inter (libellés flottants, Stats, Trial, vulnérabilités, profil) ; infobulles et libellés accessibles ajoutés aux actions en simple icône (« Supprimer », « Modifier », « Actualiser »…) sans écraser ceux de RG ; champs d'horaires jamais plus étroits qu'une heure.

## 1.5.0 — 2026-10-17

Surfaces relevées sur le site réel (balisage lu en direct, sans rien modifier) : `96-surfaces.css`.

- **Fenêtre d'agent** (survol d'un nom d'hôte) : carte du thème ; pastille d'icône compacte ; **logo Windows aux couleurs de marque** ; **actions** (terminal, redémarrer, Assist, maintenance, fiche) en boutons carrés homogènes, trait gris, marque au survol ; le pictogramme Assist (sprite multicolore) devient le casque du thème.
- **Statut Windows Update** (boucliers du tableau de synthèse) : boucliers du thème, un par état (à jour, optionnel, critique, redémarrage, suspendu, désactivé, inconnu), couleur = état.
- **Menu latéral** : « Rechercher » aligné comme les autres entrées (le paragraphe interne avait sa propre marge) ; logo sans l'étiquette « suite ».
- **Profil** : avatar en **initiales** sur disque de marque (tirées de l'adresse du Gravatar, ex. prenom.nom → PN) à la place de l'identicône ; menu du profil refait (carte arrondie, avatar de 56 px, bouton « Gérer mon profil » en pilule, icônes grises → marque au survol, « Se déconnecter » en rouge) ; page « Mon profil » : avatar rond, titre, libellés.
- **Bibliothèque de scripts** : cartes (titre, pastilles de langage et de durée, date, actions en boutons carrés, bloc de commande clair en thème clair au lieu du noir codé en dur, défilement au-delà de 150 px), barre de filtres homogène.
- **Courbes** : en-tête de section sans bandeau gris (icône, titre, repli), cartes un peu plus aérées.
- **Panneau Brain** : tiroir avec filet et ombre (son contenu est une application distincte, non stylable).
- **Page de connexion** : carte centrée, sans l'image promotionnelle ; logo en silhouette blanche en thème sombre.
- Banc de test : `test/surfaces.html` (balisage fictif de la fenêtre d'agent, du menu du profil, de la bibliothèque, des boucliers WU ; `?view=login`, `?theme=dark`).

## 1.4.1 — 2026-10-17

- **Courbes en thème sombre** : cartes sombres (plus de carte blanche au milieu d'une page sombre). Le dessin des séries (canvas) est inversé avec rotation de teinte et surcroît de luminosité ; légendes, valeurs min / moyenne / max, titres et axes reprennent les couleurs du thème.

## 1.4.0 — 2026-10-17

Passe de revue complète : les 51 pages capturées ont été reprises une à une, en clair puis en sombre (1440 px). Défauts relevés et corrigés :

- **Menu latéral** : la hauteur de l'en-tête du logo est posée par le CSS seul. Avant l'injection du logo par le script, le logo d'origine (100 px) décalait toute la navigation de ~45 px.
- **Étiquettes d'état sans variante** (« Pas installé », « Désactivé ») : pastille neutre au lieu d'un aplat gris foncé de 300 px.
- **Pastilles de statut des tickets** (retour à la normale / en alerte) : disques pleins rouge / vert (elles étaient quasi invisibles), carrés de criticité sans ombre.
- **Listes déroulantes étroites** (version d'un paquet, fréquence et relances des règles d'escalade) : le texte n'est plus rogné.
- **Sélecteur de période** (Backup › Activité) : champs date et heure redimensionnés (la date était coupée), icône calendrier visible.
- **Tableaux sans ligne d'en-tête dédiée** (Données › Services) : même en-tête que les autres (petites capitales grises).
- **Légendes de courbes** (min / moyenne / max) : valeur et unité sur une ligne.
- **Règle d'escalade des tickets** : boutons Samedi / Dimanche lisibles (sur deux lignes si la colonne est étroite).
- **Icônes sombres en mode sombre** : Devices SNMP, Assist et Backup Microsoft 365 (tableau des types de plateforme) passent aux traits du thème.
- **Rapports › Personnalisation** : la grille de cartes d'origine (1130 px fixes) suit désormais la largeur disponible au lieu de déborder.

## 1.3.0 — 2026-10-17

Gabarits de page (`95-pages.css`).

- **En-tête d'identité** (nœud, agent) : icône dans une pastille teintée de 52 px, titre en Space Grotesk 24 px, identifiant en pastille à chasse fixe avec icône de copie.
- **Onglets** (Agents actifs / désactivés / Informations / Clients…) : compacts, alignés à gauche, filet de séparation, trait de marque ; plus de largeur minimale de 160 px.
- **En-têtes de tableaux React** : libellé et icônes (filtre, tri) sur **une seule ligne**, icônes discrètes, pleines au survol ; « masquer la colonne » n'apparaît qu'au survol de l'en-tête.
- **Icône Windows** (tableau, fiches) aux couleurs de marque ; Mac, Linux et hyperviseur en gris.

## 1.2.1 — 2026-10-17

- **Fenêtres flottantes** (survol d'un agent, popovers MUI) : carte du thème (bordure, rayon, ombre), séparateurs, icônes grises avec survol de marque ; composants « Typo » de RG (famille portée par des attributs HTML) ramenés sur Inter / Space Grotesk / JetBrains Mono. Réglage fait sans accès au DOM exact de la fenêtre d'agent : à affiner avec son balisage.

## 1.2.0 — 2026-10-17

Reprise de l'en-tête, de la typographie et du socle de composants.

- **En-tête** : boutons d'icônes **identiques** (32 px, survol en pastille, même alignement) — les éléments d'origine (fusée, Assist, notes de version, et tout bouton ajouté par RG, repris automatiquement) restent dans le DOM, masqués, et reçoivent le clic ; avatar du profil rond, cerclé, anneau de marque au survol ; menus MUI (profil, sélecteurs) dans le style du thème.
- **Typographie** : plus aucun texte en Roboto ni Helvetica Neue (boutons, champs, commutateur Courant/Tous, colonnes MUI) ; titres de courbes et légendes dans les polices du thème.
- **Synthèse (Vues)** : les pastilles d'une ligne ne passent plus à la ligne (rangées « éclatées »).
- **Tickets** : détail d'un ticket (cadre gris de 4 px remplacé par un liseré de marque, cartes homogènes, titres en petites capitales) ; sélecteur « par page » aligné sur les boutons.
- **Configuration** : accordéons et listes de plugins en cartes blanches ; listes de templates en une carte par ligne (icône | nom | actions).
- **Socle étendu** (`90-extra.css`) : dialogues, pastilles, interrupteurs, infobulles, tiroirs, champs, validation de formulaire, nav-pills, fil d'Ariane, barres de progression, code… pour les écrans non capturés (modales, Assist, Messages, recherche, profil).

## 1.1.0 — 2026-10-17

Premières évolutions de comportement (au-delà du style).

- **Arborescence redimensionnable sans minimum** (120 – 640 px), largeur mémorisée, double-clic = largeur d'origine.
- **Tickets › Actualisation auto** réellement automatique : rechargement de la page à la fréquence du widget, quand l'utilisateur est inactif ; état conservé après rechargement ; désactivable (`rgx.autoReload`).
- Synthèse d'un agent : la colonne du nœud ne passe plus à la ligne ; poignée de redimensionnement affinée.
- Test de syntaxe des scripts de l'extension dans `npm test`.
- Outil : `rgxOverflow` (débordements, chevauchements, libellés rognés) dans test/scan.js.

## 1.0.4 — 2026-10-17

- **Sous-sous-menus** (Données › Courbes › Disque…) : libellé et chevron centrés, chevron pivoté à l'ouverture, filet de liaison, plus de fond propre ; libellés alignés sur ceux du niveau 1.
- **Noms d'agents** (serveurs, postes) en JetBrains Mono dans les tableaux, les tickets et les fiches.
- **Icônes** des agents (serveur, poste, device) et des plateformes (Windows, macOS, Linux, hyperviseur) redessinées en monochrome, couleur du texte secondaire.
- **Statistiques** : tableau de plateformes contenu dans sa carte ; cartes étroites de la fiche agent (Uptime, Actions) lisibles via une requête de conteneur.
- Libellés de champs (Début / Fin) et étapes d'assistant : la classe « fond marque » de RG ne les teinte plus comme la barre latérale.

## 1.0.3 — 2026-10-17

- **Arborescence** : le texte ne se décale plus au survol (RG ajoutait 1 px de bordure aux lignes survolées) ; flèches d'ouverture centrées et remplacées par des chevrons (disparition des pointillés de liaison).
- **Menu** : mise en page en flex — icône, libellé, étiquette « New » (désormais une pastille) et chevron centrés sur la ligne ; **menu réduit refait** (icônes centrées dans des pastilles de 36 px, plus de chevrons ni de libellés, volet de sous-menu en carte avec titre de section).
- Outils de test : `rgxAlign` (alignement vertical icône / texte) dans test/scan.js.

## 1.0.2 — 2026-10-17

Deuxième série de retouches après essai sur le site réel.

- **Menu** : pastilles inscrites dans la barre (marge et espace intérieur de 10 px portés par le `<li>`, plus de dépendance aux classes de RG) ; **icônes devant chaque entrée de sous-menu** (Vues, Données, Actions, Configuration, Backup…), retrait réduit, libellés alignés sur ceux du premier niveau ; le parent d'un sous-menu contenant la page courante porte la pastille de marque ; chevrons en trait fin.
- **Arborescence** : le lien occupe toute la largeur de sa ligne (survol et sélection en barre pleine largeur) ; les barres jsTree positionnées en JavaScript, à l'origine du survol décalé, sont traversées par la souris.
- **Tableaux de synthèse** : première et dernière colonne à 16 px du bord ; pastilles d'état refaites (« ok » discret avec point, problèmes en couleurs pleines, forme en pilule) ; pastille connecté / hors ligne centrée ; en-têtes de colonnes alignés.
- **Champs flottants React** (double bordure) et **petits boutons** (marge intérieure de 1 px) corrigés.
- Outil : `rgxLayout` (test/scan.js) détecte les textes collés au bord d'une carte et les contrôles sans marge intérieure.

## 1.0.1 — 2026-10-17

Retouches après essai sur le site réel (Vues › Serveurs).

- **Menu** : le liseré blanc et le fond translucide posés par RG sur l'entrée courante sont retirés ; sous-menus sans cadre, libellés alignés ; l'entrée « Rechercher » (rendue sans lien par React) reçoit la même icône et la même pastille que les autres.
- **Tableaux de synthèse** : icônes des plugins (en-têtes de colonnes, listes Plugins / Alertes) redessinées en trait fin ; dossier du nœud en contour coloré par statut ; pastille connecté / hors ligne pleine.
- **Arborescence** : icônes des agents (poste, serveur, device) et de la corbeille redessinées ; survol et sélection portés par le lien (les barres positionnées en JavaScript par jsTree, décalées dès que la hauteur des lignes change, sont rendues invisibles).

## 1.0.0 — 2026-10-17

Première version stable.

### Fidélité à la maquette
- **Logo** : pastille « RG » + « RG system » + étiquette « suite » (menu réduit : pastille seule). Le logo image d'origine reste affiché si le balisage n'est pas injecté.
- **En-tête 56 px** : icônes de trait fin (arborescence, fusée, assistance, notes de version, clair/sombre), pastille « Brain » à contour avec étincelle de marque, fil d'Ariane en Space Grotesk.
- **Barre latérale** : le bouton de réduction passe sur la ligne du logo, la navigation remonte ; séparateur aligné sur l'en-tête.
- **Pagination** : carrés de 32 px, écart de 4 px, états survol / désactivé / page courante ; couvre la pagination Bootstrap (Tickets) et les listes « Page 1 - 4 sur 4 » (tableaux React).
- **Alertes** avec icône d'état et liseré de 3 px ; barres d'actions en boutons séparés (les groupes segmentés restent soudés).
- **Arborescence** : pastilles de statut, sélection en pastille de marque, barre pleine largeur du plugin jsTree neutralisée.

### Écrans
- Écrans « vitrine » React (Rapports personnalisés…), variantes `success / warning / danger / primary` des boutons et pastilles de statut React, `panel-heading-list` : lisibles en sombre.
- 50 pages de RG System passées en revue en clair et en sombre sur un banc de test hors ligne (fixtures anonymisées), avec balayage automatique des contrastes.

### Qualité
- CSS découpé en modules (`src/css/00-tokens … 60-layout`).
- `npm test` : build, manifest, absence de ressource externe, portée `html[data-rgx]`, contraste WCAG AA des couleurs (clair et sombre).
- Palette claire ajustée (texte secondaire, vert, orange, rouge) pour atteindre 4,5:1.
- Accessibilité : anneau de focus clavier, `prefers-reduced-motion`.
- Icônes d'extension (16 / 32 / 48 / 128), `THIRD-PARTY-NOTICES.md`, `npm run pack` (zip).

## 0.9.0
- Extension Edge (Manifest V3) : injection du CSS avant le premier rendu, interrupteur général, raccourcis Alt+Maj+T / Alt+Maj+D.
- Thème clair/sombre, polices locales, système d'icônes en masques CSS.

<p align="center"><img src="branding/icone.svg" alt="RG System – Arobase" width="112" height="112"></p>

<h1 align="center">RG System – Actualisation, notifications et thème</h1>

<p align="center"><strong>Deux extensions Edge / Chrome pour RG System Suite : l'actualisation automatique de la liste des tickets avec son compte à rebours, les notifications Windows à chaque ticket créé, relancé ou clôturé, et, en option, un thème clair et sombre.</strong></p>

<p align="center">
  <a href="https://github.com/nestyxx/rg-system-theme/releases/latest"><img alt="Dernière version" src="https://img.shields.io/github/v/release/nestyxx/rg-system-theme?label=version&color=E8543F"></a>
  <a href="https://github.com/nestyxx/rg-system-theme/actions/workflows/ci.yml"><img alt="Tests" src="https://img.shields.io/github/actions/workflow/status/nestyxx/rg-system-theme/ci.yml?branch=main&label=tests"></a>
  <a href="LICENSE"><img alt="Licence MIT" src="https://img.shields.io/badge/licence-MIT-E8543F"></a>
  <img alt="Navigateur" src="https://img.shields.io/badge/Edge%20%2F%20Chrome-Manifest%20V3-E8543F">
</p>

<p align="center">
  <img alt="Le bouton « Actualisation auto » de RG System avec son compte à rebours : 54 s avant la prochaine actualisation" src="docs/captures/cadran-actualisation.png" width="620">
  <br>
  <img alt="Notification Windows envoyée par l'extension, avec la mention « via Microsoft Edge »" src="docs/captures/notification-windows.png" width="380">
</p>

> Les captures ne contiennent aucune donnée de client. Le projet est **non officiel** : il n'est ni affilié à l'éditeur de
> RG System ni approuvé par lui.

## Pourquoi

Avec la connexion Microsoft 365 (SSO), RG System recharge entièrement sa page toutes les 1 à 3 minutes : le bouton
« Actualisation auto » se désactive à chaque rechargement, et rien ne vous prévient d'un ticket qui arrive pendant que
vous travaillez ailleurs. Ces extensions réactivent l'actualisation après chaque rechargement et ajoutent les notifications
Windows, **côté navigateur uniquement** : elles ne modifient ni la plateforme, ni ses données, ni ses requêtes.

Il existe deux extensions, **à ne pas charger en même temps** (chacune ferait l'actualisation et les notifications) :

| Extension | Pour qui | Contenu |
|---|---|---|
| **Actualisation et notifications** (`rg-system-actualisation-X.Y.Z.zip`) | **Recommandée** : vous gardez l'interface de RG telle quelle | Cadran de compte à rebours et notifications Windows. Aucune feuille de style, aucune police |
| **Thème Arobase** (`rg-system-theme-X.Y.Z.zip`) | Historique : l'habillage clair / sombre créé pour l'ancienne interface de RG | Tout ce qui précède, plus le thème, la recherche rapide `Ctrl+K`, l'arborescence redimensionnable |

## Installer

1. Téléchargez le zip voulu dans la [dernière release](https://github.com/nestyxx/rg-system-theme/releases/latest) et **extrayez-le** dans un dossier que vous ne déplacerez plus.
2. Ouvrez `edge://extensions` (ou `chrome://extensions`) et activez le **Mode développeur**.
3. Cliquez sur **Charger l'extension décompressée** et choisissez le dossier extrait.
4. Ouvrez RG System et rechargez la page (`Ctrl+F5`). Une notification de bienvenue s'affiche tout de suite.

Pour mettre à jour : extrayez le nouveau zip dans le même dossier, puis cliquez sur **Recharger** dans `edge://extensions`.
Edge peut proposer de désactiver les extensions du mode développeur au démarrage : refusez, ou réactivez-la dans `edge://extensions`.
Depuis un clone du dépôt, les dossiers `dist/extension-lite` (actualisation et notifications) et `dist/extension` (thème) se chargent de la même façon.

## Utiliser l'extension « Actualisation et notifications »

- **Actualisation** : sur la page **Tickets**, l'extension active le bouton « Actualisation auto » de RG. Une pastille à côté du bouton
  affiche le temps restant (« 42 s »). Quand elle atteint zéro, la liste est relue **sans recharger la plateforme** (arborescence, menu et
  onglets restent en place). La pastille affiche « … » tant que vous écrivez, déplacez la souris ou avez une fenêtre ouverte : l'extension
  n'écrase jamais ce que vous faites. Un clic sur le bouton l'arrête ou la relance.
- **Notifications** : toutes les 60 secondes, depuis n'importe quelle page de RG, l'extension relit la liste des tickets actifs et vous
  prévient d'un **nouveau ticket** (criticité), d'une **relance** (numéro de relance) ou d'une **clôture**. Au-delà de trois événements du
  même type, une seule notification les regroupe. Un clic sur la notification ouvre le ticket. **Gardez un onglet RG ouvert** (il peut être réduit).
- **Panneau de l'extension** (clic sur son icône dans la barre d'Edge) : interrupteurs pour l'actualisation et pour chaque type de notification,
  bouton **Envoyer une notification de test**, heure et résultat du dernier relevé, état de l'autorisation d'Edge.

## Sécurité et vie privée

- L'extension ne s'exécute **que** sur `https://dashboard.rg-supervision.com/*`. Aucune télémétrie, **aucune donnée envoyée ailleurs**, aucun CDN.
- **Un seul appel réseau ajouté** : la même requête que celle que RG envoie pour afficher sa liste de tickets
  (`GET /action/page/ticket/filter?node=…`, même site, session en cours), toutes les 60 s. La réponse est lue sur place dans un document
  inerte (aucun script exécuté), comparée à la précédente, et seuls des textes de notification en sortent, vers Edge.
- Permissions : accès au domaine ci-dessus, `notifications` et `storage` (réglages et dernier relevé, dans le profil du navigateur).
  L'extension « thème » demande en plus `scripting` et `activeTab` pour son panneau.
- Aucune modification des URL, des requêtes ni des données de RG. Signalement d'un problème : [SECURITY.md](SECURITY.md).

## Dépannage

| Symptôme | À essayer |
|---|---|
| Aucune notification | Panneau de l'extension : **Envoyer une notification de test**. Si rien n'apparaît, Windows › Système › Notifications › **Microsoft Edge** activé, et « Ne pas déranger » désactivé. Le panneau indique aussi si Edge a refusé l'autorisation |
| Le test s'affiche, mais jamais de notification de ticket | Gardez un onglet RG ouvert. La ligne « État » du panneau doit montrer un relevé récent ; sinon rechargez RG (`Ctrl+F5`) |
| Pas de pastille de compte à rebours | Ouvrez la page **Tickets** : la pastille n'existe qu'à côté du bouton « Actualisation auto ». Rechargez la page après une mise à jour de l'extension |
| La page se recharge toute seule | C'est RG, avec le SSO Microsoft 365 (voir les limites) : l'extension se réactive seule après chaque rechargement |
| L'actualisation ou les notifications ont cessé après une mise à jour de RG | RG a changé son interface. Les repères sont en tête de `src/lite/content.js` (`ticketsLink`, `ntRootNode`) ; ouvrez un ticket sur le dépôt |
| Doubles actualisations ou notifications en double | Les deux extensions sont chargées : retirez-en une dans `edge://extensions` |

## Limites connues

- **Rechargements périodiques de la plateforme** : avec le SSO Microsoft 365, RG recharge entièrement la page toutes les 1 à 3 minutes
  (renouvellement de la session par redirection vers Microsoft). C'est mesuré **sans l'extension** et ce n'est pas modifiable côté navigateur.
- Les notifications demandent un **onglet RG ouvert** : aucun relevé n'a lieu navigateur fermé.
- Les notifications de création, de relance et de clôture ont été vérifiées sur des listes simulées et sur la vraie interface ; la première
  notification réelle d'un ticket n'a pas encore été observée.
- L'extension « thème » a été conçue pour l'ancienne interface de RG : elle n'est plus ajustée à la nouvelle. Les fiches de maintenance sont
  dans [docs/DEVELOPPEMENT.md](docs/DEVELOPPEMENT.md).

## Organisation du dépôt

```
src/lite/          Extension « Actualisation et notifications » (content.js, background.js, panneau, lite.css)
src/extension/     Extension « Thème Arobase » (content.js, panneau, background.js)
src/css/           Feuilles de style du thème (assemblées par Tailwind CSS 4)
dist/              Extensions prêtes à charger : extension-lite/ et extension/ (générées par « npm run build »)
branding/          Icône (icone.svg) et image de présentation du dépôt
docs/              Guide du développeur (DEVELOPPEMENT.md) et captures du README
scripts/           Construction des icônes, empaquetage des zips, serveur du banc de test
tests/             Contrôles automatiques (run.mjs), pages de test et outils de capture
.github/           Intégration continue, publication automatique des zips, modèles de tickets
```

```bash
npm install
npm run build   # dist/extension/ et dist/extension-lite/
npm test        # manifestes, CSS sans ressource externe, règles sous html[data-rgx], contrastes AA, variante sans habillage
npm run pack    # les deux zips dans dist/
```

## Contribuer

Lisez [CONTRIBUTING.md](CONTRIBUTING.md) : aucune donnée réelle dans une contribution (ni capture non anonymisée, ni nom de client).
L'historique des versions est dans [CHANGELOG.md](CHANGELOG.md).

## Licence et crédits

[MIT](LICENSE) © 2026 Arobase. Polices Inter, Space Grotesk et JetBrains Mono (OFL), tracés d'icônes Lucide (ISC), Tailwind CSS (MIT) :
voir [THIRD-PARTY-NOTICES.md](THIRD-PARTY-NOTICES.md). « RG System » et « RG System Suite » appartiennent à leur éditeur ; ce projet est
non officiel.

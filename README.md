# Les envies d'Eléanore — v1.0

Site familial privé de liste de cadeaux pour Eléanore. Les proches y choisissent une idée et la réservent pour éviter les doublons, ou participent à un cadeau offert à plusieurs. Ils peuvent aussi laisser un petit mot que les parents gardent pour plus tard. La surprise est préservée : les parents ne voient ni qui a réservé quoi, ni les montants, avant le jour J.

- **Accès** : site SharePoint privé, réservé aux proches invités. Les proches entrent par un lien court (ou le QR de l'invitation) qui redirige vers la page du site.
- **Version en production** : 1.0.0 — fichier `catalogue-app-b7727c3bbd46.js` (SHA-256 `b7727c3b…`), reconstruit à l'identique par `npm run build` avec la configuration privée.

---

## Ce que fait le site

### Pour les proches (invités)
| Fonction | Détail |
|---|---|
| Parcourir les idées | Catégories (Tonies, Livres, Jouets, Vêtements, Moments à partager, Autres idées), budget, âge conseillé, niveau d'envie, recherche |
| Fiche d'un cadeau | Prix indicatif, âge, liens boutiques (modèle exact), aide au choix |
| Réserver | Une seule réservation par cadeau. Confirmation par un flux en moins d'une minute environ, puis « Réservé par vous ✓ » |
| Mes réservations | Suivi, « Marquer acheté », annulation en deux clics |
| Offrir à plusieurs | Promesse d'un montant (10, 20, 30, 50 € ou libre), modification, annulation. Aucun argent ne passe par le site |
| Petit mot | Texte, message vocal (5 min) ou vidéo (3 min, 240 Mo), révélé aux parents le jour J |
| Favoris | Gardés dans le navigateur, symbolisés par Nono le lapin |
| Comment ça marche | Tutoriel vidéo (voix du papa) selon le thème et le format, avec pastilles d'étapes |

### Pour les parents (propriétaires du site)
| Fonction | Détail |
|---|---|
| Espace parents | Ajouter un moment, ajouter une idée par lien (fiche préremplie par Claude), changer l'envie, la fiche « Bon à savoir » (tailles, pointure…) |
| Inviter des proches | Invitation SharePoint + message prêt à partager + carte avec QR code (lien court) |
| Ambiances | Automatique selon la date (Noël, anniversaire, Sainte-Eléanore), ou forcée : Classique, Noël, Anniversaire, Sainte |
| Réserver / participer | Possible, sans jamais voir qui a déjà pris un cadeau ni les montants des autres |
| Jour J | « Qui a offert quoi », « Tout marquer comme reçu », carte « Dire merci », mail des petits mots |
| Guide des parents | Tutoriel vidéo dédié + celui des proches |

### Garanties
- **Surprise** : les alertes envoyées aux parents ne nomment ni le cadeau, ni la personne, ni le montant.
- **Confidentialité** : chaque proche ne voit que ses propres demandes, réservations, participations et petits mots (droits élément par élément). Les dossiers `Export-parents` et `Souvenirs` sont fermés aux invités.
- **Pas de doublon** : colonne « Cadeau unique » dans la liste des réservations + flux de contrôle.

---

## Architecture

![Architecture](docs/architecture.drawio.svg)

### Parcours d'une réservation

![Parcours d'une réservation](docs/reservation.drawio.svg)

Les deux schémas sont des fichiers draw.io (`docs/*.drawio.svg`) : ils s'ouvrent et se modifient directement dans draw.io (app.diagrams.net ou l'application de bureau).

### Les flux Power Automate
| Flux | Déclenchement | Rôle |
|---|---|---|
| réservation privée | nouvelle demande | crée la réservation si libre, donne l'accès, écrit le résultat |
| statut immédiat après réservation | réservation créée/modifiée | recalcule le statut du cadeau |
| synchroniser les disponibilités | toutes les 30 min | remet à « Disponible » après une annulation |
| total des participations | participation créée/modifiée | recalcule montant promis et nombre de participants |
| Alerte parents — réservation / participation | élément créé | mail anonyme aux deux parents |
| alerte demande sans réponse | toutes les 30 min | mail technique si une demande attend plus de 10 min |
| rappel aux réservants | chaque jour à 19 h | rappel après 5 jours en « Réservé » |
| export du catalogue pour les parents | chaque jour à 10 h | `Export-parents/catalogue.json` |
| petits mots du jour J | 25 décembre et 18 août | mail aux parents avec les mots, puis « révélé » |
| Souvenirs des petits mots | chaque nuit | range mots, vocaux et vidéos dans `Souvenirs/<occasion>` |
| Sauvegarde hebdomadaire des listes | dimanche 10 h | `Export-parents/Sauvegardes/sauvegarde-AAAA-MM-surprises.json` |
| Maintien en éveil et contrôle mensuel | une fois par mois | fait tourner la chaîne de réservation (sinon Microsoft coupe les flux après 90 jours) et alerte si elle est en panne |

---

## Solutions utilisées
| Brique | Utilisation | Coût |
|---|---|---|
| SharePoint Online | Hébergement de la page, listes, bibliothèques, droits | inclus Microsoft 365 |
| SPFx (SharePoint Framework) | Composant « chargeur » installé une fois (`spfx/cadeaux-eleanore.sppkg`) | — |
| JavaScript (sans framework) | Code du site : `src/extension.js` + noyau compilé `src/core` | — |
| Power Automate (Microsoft 365) | 13 flux, déclencheurs SharePoint vérifiés chaque minute | inclus Microsoft 365 |
| Outlook | Envoi des alertes et du mail du jour J | inclus Microsoft 365 |
| Azure Static Web Apps (Free) | Redirection du lien court, certificat HTTPS automatique | gratuit |
| OVH | Nom de domaine et zone DNS | abonnement domaine |
| Bicep + PowerShell | Recréation de l'infra Azure (`infra/azure`) | — |
| Playwright | Tests de bout en bout sur un SharePoint simulé (`test/harness`) | — |
| ChatGPT (images) | Direction artistique « Jardin de saison » : toutes les illustrations | — |
| Whisper (faster-whisper) + ffmpeg | Découpage de la voix et montage des tutoriels | — |

---

## Contenu du dépôt
```
src/                  code source : extension.js (site) + core/ (noyau SPFx compilé 1.3.0)
build/                construction du bundle et de l'amorce (build.js, core-patches.js, config.js)
config/               site.exemple.json (adresses fictives) ; site.json réel gardé hors du dépôt
assets/Ambiances/     toutes les illustrations, 4 thèmes (classique, noel, anniv, sainte)
assets/non-utilisees/ illustrations gardées mais non utilisées par le site
spfx/                 chargeur SPFx (adresse remplacée par un marqueur), utilisé par les tests
test/                 tests Playwright (e2e) + SharePoint simulé (harness, données fictives)
tools/audit-layout.js contrôle de mise en page (débordements, chevauchements, erreurs) par thème et largeur
tools/tutos/          fabrication des tutoriels vidéo (parcours joués sur données fictives)
infra/azure/          Bicep + deploy.ps1 : Static Web Apps du lien court (sites.exemple.json en modèle)
docs/                 schémas draw.io
HISTORIQUE.md         résumé des versions 1.x avant la v1.0
```

### Ce qui n'est pas dans ce dépôt public
| Élément | Où il est |
|---|---|
| Adresses réelles (site SharePoint, lien court, projet Claude) | `config/site.json`, copie privée hors du dépôt |
| Domaine et cibles des redirections | `infra/azure/sites.json`, copie privée hors du dépôt |
| Fichiers construits (`dist/`) | générés par `npm run build` ; les versions publiées restent dans SharePoint (`Interface-cadeaux/app/`) |
| Package SPFx installé (`.sppkg`) | catalogue d'applications du tenant, et copie privée |
| Voix et vidéos des tutoriels | SharePoint uniquement (médias personnels) |

Dans les sources, chaque adresse est remplacée par un marqueur (`%%SITE%%`, `%%LIEN_COURT%%`, …) que `build/config.js` remplit au moment de la construction.

---

## Construire et tester
```bash
npm ci
npx playwright install chromium
cp <copie privée>/site.json config/   # sinon : adresses d'exemple, build à ne pas publier
npm run build                # → dist/app/catalogue-app-<sha12>.js + dist/catalogue-app.js
npm test                     # construit, puis tests PC et téléphone sur le SharePoint simulé
node tools/audit-layout.js   # 4 thèmes × 9 largeurs (320 → 2560 px)
```
La construction est reproductible : avec la configuration réelle, les sources de la v1.0 redonnent exactement `catalogue-app-b7727c3bbd46.js`.

## Publier une nouvelle version
1. Changer `version` dans `package.json`, construire avec la configuration réelle, lancer les tests et l'audit.
2. Relire l'amorce en ligne (`Interface-cadeaux/catalogue-app.js`) et la liste de `Interface-cadeaux/app/` : ne jamais écraser une version plus récente.
3. Déposer `dist/app/catalogue-app-<sha>.js` dans `Interface-cadeaux/app/` **sans écraser**, vérifier son SHA-256 servi.
4. Remplacer l'amorce par `dist/catalogue-app.js`, puis vérifier sur le vrai site (`window.__eleanoreAppFile`).
5. Les pages déjà ouvertes affichent « Le site vient d'être mis à jour — Recharger ».

**Retour arrière** : restaurer la version précédente de l'amorce dans l'historique des versions SharePoint (les anciens bundles restent dans `app/`).

## Recréer le lien court après une panne
Voir `infra/azure/LISEZMOI.md`. En résumé, depuis Azure Cloud Shell (PowerShell), avec `infra/azure/sites.json` en place :
```powershell
./infra/azure/deploy.ps1 -SubscriptionId <id>   # groupe, Static Web App, contenu
./infra/azure/deploy.ps1 -Etape Etat            # affiche le CNAME à créer chez le registraire
./infra/azure/deploy.ps1 -Etape Domaines        # branche le sous-domaine
```

---

## Règles de sécurité et d'exploitation
- Ne pas modifier les permissions SharePoint ni affaiblir la réservation unique et la protection contre les doublons.
- Les flux se modifient uniquement dans le concepteur Power Automate.
- Les suppressions passent par la corbeille. Les données de test sont identifiables (« TEST Claude … ») et nettoyées après chaque essai.
- Ne jamais mettre dans le dépôt (public) : adresses réelles, mots de passe, jetons, données personnelles, messages privés, médias familiaux.
- Orthographe du prénom : **Eléanore**.

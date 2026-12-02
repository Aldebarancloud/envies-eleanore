# Historique avant la v1.0

Le dépôt repart d'un seul commit « v1.0 » (2 décembre 2026). Ce fichier résume ce qui a mené à cette version. Les fichiers publiés de chaque version 1.x restent dans SharePoint (`Interface-cadeaux/app/`), et l'historique des versions de l'amorce `catalogue-app.js` y est conservé.

## v1.0 — 02/12/2026 (amorce SharePoint 68.0, `catalogue-app-b7727c3bbd46.js`)
Mise en production, identique à la 1.27.4 hormis le numéro de version.
Tests de recette faits avec le compte invité :
- navigation et filtres, fiche, favoris, guide vidéo ;
- réservation confirmée en environ 1 minute, puis annulation ;
- petit mot ;
- cadeau à plusieurs : participation, changement de montant, annulation, total recalculé par le flux ;
- alertes anonymes reçues ;
- lien court, QR et droits refusés sur les dossiers privés.

Les données de test ont été mises à la corbeille.

## Étapes principales (versions de développement 1.x, novembre–décembre 2026)
| Versions | Apports |
|---|---|
| 1.3 | Noyau SPFx : catalogue, filtres (budget, âge, envie), favoris, réservation, « Marquer acheté », annulation, Espace parents, vérification des prix |
| 1.4 | Fiche « Bon à savoir », cadeau à plusieurs, petit mot (texte, vocal, vidéo), moments à partager, « Qui a offert quoi », surprise préservée jusqu'au jour J |
| 1.5 | Guides écrits et vidéo selon les droits, bannière de première visite |
| 1.6 – 1.10 | Ambiances (automatique selon la date), carte « Dire merci », kit d'invitation avec QR |
| 1.10 – 1.13 | Navigation téléphone (barre d'onglets, tiroir de filtres), « Réserver » sur la carte, proches redirigés vers la vue sans habillage SharePoint |
| 1.14 – 1.19 | Direction artistique « Jardin de saison » (ChatGPT) sur tout le site, Nono des favoris, dressing de Tatie Marion |
| 1.18 – 1.20 | Réservation et participation par les parents (sans voir qui ni combien), ajout d'idées par lien avec fiches préremplies |
| 1.21 | Kit UI (pictogrammes, états vides, confirmations), mise en ligne par amorce + fichier versionné, bandeau « site mis à jour » |
| 1.24 – 1.25 | Reprise de la version ChatGPT, correctifs d'affichage mobile, accessibilité |
| 1.26 | Thème Sainte-Eléanore complet, décors des 4 thèmes, boutons simples dans tous les thèmes, invitation Sainte |
| 1.27 | Tutoriels vidéo en vraie navigation (voix du papa) pour les proches et les parents ; onglets de catégories et Nono des favoris corrigés sur PC ; lien court dans l'invitation et le QR |

## Décisions à retenir
- La liste reste intemporelle (pas de liste par saison) ; pas de quantité souhaitée par cadeau.
- Chez les parents, pas de « Réserver » sur les cartes : la réservation se fait depuis la fiche, en deux appuis.
- Les alertes aux parents ne nomment ni le cadeau, ni la personne, ni le montant.
- Les boutons restent simples (dégradé framboise / pilule blanche) dans tous les thèmes.
- La réservation passe par une demande traitée par un flux : plus lent qu'une écriture directe (environ 1 minute, déclencheur vérifié chaque minute), mais les proches n'ont pas besoin de droits d'écriture sur les réservations.
- Lien court : Azure Static Web App gratuite + CNAME chez OVH (pas d'hébergement OVH, pas de domaine vérifié dans Microsoft 365).

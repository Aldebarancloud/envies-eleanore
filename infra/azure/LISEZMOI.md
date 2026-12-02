# Infrastructure Azure — redirections des sous-domaines

Un sous-domaine par site, redirigé (301, https) vers le site SharePoint.
Hébergement : une Azure Static Web App **offre Free** par sous-domaine (0 €, certificat https automatique).
Le domaine et sa zone DNS restent chez le registraire (OVH) : on y ajoute seulement un CNAME par sous-domaine.

| Fichier | Rôle |
|---|---|
| `sites.json` | **Privé, jamais versionné.** Le domaine et la liste des sites (nom, sous-domaine, cible, actif). Modèle : `sites.exemple.json` |
| `main.bicep` | Les ressources : une Static Web App Free par site actif |
| `deploy.ps1` | Crée tout, publie les redirections (générées depuis `cible`), branche les sous-domaines ; à relancer à l'identique après une panne |

Aucun secret ni aucune adresse réelle dans le dépôt : le jeton de publication de chaque application est demandé à Azure
au moment de publier, passé par variable d'environnement, puis effacé.

## Prérequis

- PowerShell 7 (`pwsh`), Azure CLI (`az`, avec Bicep : `az bicep install`), Node.js 18 ou plus (pour `npx`).
  Azure Cloud Shell (PowerShell) a déjà tout.
- Un abonnement Azure (l'offre Free des Static Web Apps n'est pas facturée).
- Le fichier privé `sites.json` (copie gardée hors du dépôt), à déposer dans `infra/azure/`.

## Première mise en place

```powershell
git clone <adresse du dépôt>
cd envies-eleanore
# déposer sites.json dans infra/azure/ (ou copier sites.exemple.json et le remplir)
./infra/azure/deploy.ps1                 # connexion, aperçu (what-if), confirmation, création, publication
./infra/azure/deploy.ps1 -Etape Etat     # affiche le CNAME à créer pour chaque site
```

Chez le registraire (zone DNS → ajouter une entrée CNAME) : le sous-domaine, avec pour cible l'adresse
`xxxx.azurestaticapps.net.` affichée par `-Etape Etat` (avec le point final). Ne rien toucher d'autre dans la zone.

Puis, quelques minutes plus tard :

```powershell
./infra/azure/deploy.ps1 -Etape Domaines
```

Contrôle : le lien court doit renvoyer vers la page mobile du site SharePoint.

## Ajouter un site

1. Dans `sites.json`, renseigner `cible` (lien du site SharePoint, idéalement avec `?env=WebView`) et passer `actif` à `true`.
2. `./infra/azure/deploy.ps1`, puis le CNAME chez le registraire, puis `-Etape Domaines`.

L'offre Free autorise jusqu'à 10 applications par abonnement et 2 domaines personnalisés par application.

## Après une panne ou une suppression

Relancer `./infra/azure/deploy.ps1`. Si l'application est recréée, son adresse `*.azurestaticapps.net` change :
mettre à jour le CNAME avec l'adresse donnée par `-Etape Etat`, puis relancer `-Etape Domaines`.
Le lien court, et donc les QR codes déjà distribués, ne changent pas.

## Changer une cible

Modifier `cible` dans `sites.json`, puis `./infra/azure/deploy.ps1 -Etape Contenu`.

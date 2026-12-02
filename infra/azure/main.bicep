// Les envies — une Azure Static Web App (offre Free) par sous-domaine du domaine donné par deploy.ps1.
// Chaque application ne fait qu'une redirection 301 vers le site SharePoint de la personne
// (générée par deploy.ps1). La liste des sites est dans sites.json (privé, voir sites.exemple.json).
// Région par défaut : eastus2 (westeurope refusait les nouvelles applications le 1er décembre 2026 ; le contenu est servi
// par le réseau mondial d'Azure, quelle que soit la région). Aucune donnée ni aucun secret dans ce modèle.
// Les domaines personnalisés sont ajoutés par deploy.ps1 (-Etape Domaines), une fois le CNAME créé chez OVH :
// Azure refuse le domaine tant que le CNAME n'existe pas.
targetScope = 'resourceGroup'

@description('Région Azure des applications : westeurope, eastus2, centralus, westus2 ou eastasia.')
@allowed([
  'westeurope'
  'eastus2'
  'centralus'
  'westus2'
  'eastasia'
])
param location string = 'eastus2'

@description('Domaine parent, géré chez OVH (zone DNS).')
@minLength(4)
@maxLength(253)
param domaineParent string

@description('Préfixe des noms de ressources.')
@minLength(3)
@maxLength(20)
param prefixe string = 'swa-envies'

@description('Propriétaire, pour l\'étiquette owner.')
param proprietaire string = 'famille'

var sites = filter(loadJsonContent('sites.json').sites, s => s.actif)

var tags = {
  environment: 'prod'
  owner: proprietaire
  managedBy: 'bicep'
  projet: 'envies'
}

// L'identité managée n'existe pas sur l'offre Free (Standard uniquement) : inutile pour une redirection.
resource swa 'Microsoft.Web/staticSites@2024-04-01' = [for s in sites: {
  name: '${prefixe}-${s.nom}'
  location: location
  tags: union(tags, {
    sousDomaine: '${s.sousDomaine}.${domaineParent}'
  })
  sku: {
    name: 'Free'
    tier: 'Free'
  }
  properties: {
    stagingEnvironmentPolicy: 'Disabled'
    allowConfigFileUpdates: true
  }
}]

output applications array = [for (s, i) in sites: {
  nom: s.nom
  ressource: swa[i].name
  adresseAzure: swa[i].properties.defaultHostname
  sousDomaine: '${s.sousDomaine}.${domaineParent}'
}]

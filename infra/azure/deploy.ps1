<#
.SYNOPSIS
  Crée ou recrée l'infrastructure Azure des redirections « Les envies » : groupe de ressources,
  une Static Web App (offre Free) par sous-domaine, publication de la redirection, branchement du sous-domaine.

.DESCRIPTION
  Tout est décrit dans ce dossier :
    - sites.json  : le domaine et la liste des sites (nom, sous-domaine, cible, actif). Fichier privé, jamais
                    versionné : copier sites.exemple.json en sites.json et le remplir ;
    - main.bicep  : les ressources Azure (une Static Web App Free par site actif) ;
    - deploy.ps1  : ce script.
  La redirection de chaque site (staticwebapp.config.json + index.html de secours) est générée à la volée
  depuis « cible » ; un dossier redirections/<nom>/ local, s'il existe, est publié à la place.

  Étapes (paramètre -Etape) :
    Infra     groupe de ressources + modèle Bicep (aperçu what-if, puis confirmation sauf -Force)
    Contenu   publication de chaque redirection (Static Web Apps CLI, jeton lu à la volée, jamais écrit sur disque)
    Domaines  branchement de <sousDomaine>.<domaine>, une fois le CNAME créé chez le registraire
    Etat      ce qui existe et les CNAME attendus
    Tout      les quatre, dans cet ordre (par défaut)

  Prérequis : PowerShell 7, Azure CLI (az), Node.js 18+ (pour npx). Aucune donnée personnelle ni aucun secret
  dans ce dépôt : les jetons de publication sont demandés à Azure au moment de publier.

.EXAMPLE
  ./infra/azure/deploy.ps1                         # tout, avec aperçu et confirmation
.EXAMPLE
  ./infra/azure/deploy.ps1 -Etape Domaines         # après avoir créé les CNAME chez OVH
.EXAMPLE
  ./infra/azure/deploy.ps1 -SubscriptionId 00000000-0000-0000-0000-000000000000 -Etape Etat
#>
[CmdletBinding()]
param(
  [string] $SubscriptionId,
  [string] $ResourceGroup = 'rg-envies',
  [string] $Location = 'westeurope',
  # Région de la Static Web App elle-même (le contenu est servi par le réseau mondial d'Azure quelle que soit la région).
  # West Europe refusait les nouvelles applications le 1er décembre 2026 (« not accepting new customers ») : East US 2 par défaut.
  [ValidateSet('westeurope', 'eastus2', 'centralus', 'westus2', 'eastasia')]
  [string] $SwaLocation = 'eastus2',
  [ValidateSet('Tout', 'Infra', 'Contenu', 'Domaines', 'Etat')]
  [string] $Etape = 'Tout',
  [switch] $Force
)

$ErrorActionPreference = 'Stop'
$Infra   = $PSScriptRoot
$Racine  = (Resolve-Path (Join-Path $PSScriptRoot '../..')).Path
$Prefixe = 'swa-envies'
$Modele  = Join-Path $Infra 'main.bicep'
$Fichier = Join-Path $Infra 'sites.json'
if (-not (Test-Path $Fichier)) { throw "sites.json introuvable : copier sites.exemple.json en sites.json et le remplir (fichier privé, jamais versionné)." }
$Config  = Get-Content $Fichier -Raw | ConvertFrom-Json
$Domaine = $Config.domaine
if (-not $Domaine) { throw 'sites.json : « domaine » manquant.' }
$Sites   = @($Config.sites | Where-Object { $_.actif })

function Info([string] $m)  { Write-Host "> $m" -ForegroundColor Cyan }
function Ok([string] $m)    { Write-Host "OK  $m" -ForegroundColor Green }
function Avert([string] $m) { Write-Host "!   $m" -ForegroundColor Yellow }

function Test-Outil([string] $nom, [string] $aide) {
  if (-not (Get-Command $nom -ErrorAction SilentlyContinue)) { throw "$nom est introuvable. $aide" }
}

# Appelle az et s'arrête au premier échec.
function Invoke-Az {
  $sortie = & az @args
  if ($LASTEXITCODE -ne 0) { throw "Échec de : az $($args -join ' ')" }
  return $sortie
}

# ---------------------------------------------------------------- 0. Connexion
Test-Outil 'az' 'Installer Azure CLI : https://aka.ms/installazurecli'
$compte = $null
try { $compte = az account show 2>$null | ConvertFrom-Json } catch { }
if (-not $compte) {
  Info 'Connexion à Azure (une fenêtre de connexion va s''ouvrir)…'
  az login | Out-Null
  $compte = Invoke-Az account show | ConvertFrom-Json
}
if ($SubscriptionId) {
  Invoke-Az account set --subscription $SubscriptionId | Out-Null
  $compte = Invoke-Az account show | ConvertFrom-Json
}
Ok "Abonnement : $($compte.name) ($($compte.id))"
if (-not $Sites.Count) { Avert 'Aucun site actif dans sites.json.'; exit 0 }

# ---------------------------------------------------------------- 1. Infra
function Invoke-EtapeInfra {
  # Un abonnement neuf n'a pas toujours le fournisseur des Static Web Apps enregistré.
  $etatWeb = Invoke-Az provider show --namespace Microsoft.Web --query 'registrationState' -o tsv
  if ($etatWeb -ne 'Registered') {
    Info 'Enregistrement du fournisseur Microsoft.Web (une seule fois par abonnement, 1 à 2 minutes)…'
    Invoke-Az provider register --namespace Microsoft.Web --wait | Out-Null
  }
  Info "Groupe de ressources $ResourceGroup ($Location)"
  Invoke-Az group create --name $ResourceGroup --location $Location --tags projet=envies managedBy=bicep owner=famille | Out-Null

  Info 'Contrôle du modèle (az bicep build)…'
  Invoke-Az bicep build --file $Modele --stdout | Out-Null

  $params = @("location=$SwaLocation", "domaineParent=$Domaine", "prefixe=$Prefixe")
  Info 'Aperçu des changements (what-if) :'
  Invoke-Az deployment group what-if --resource-group $ResourceGroup --template-file $Modele --parameters @params

  if (-not $Force) {
    $r = Read-Host 'Appliquer ces changements ? (o/N)'
    if ($r -notmatch '^[oOyY]') { Avert 'Arrêt : rien n''a été modifié.'; exit 0 }
  }
  $nomDeploiement = "envies-$(Get-Date -Format 'yyyyMMdd-HHmm')"
  $apps = Invoke-Az deployment group create --resource-group $ResourceGroup --name $nomDeploiement `
      --template-file $Modele --parameters @params `
      --query 'properties.outputs.applications.value' | ConvertFrom-Json
  foreach ($a in $apps) { Ok "$($a.ressource) -> https://$($a.adresseAzure)" }
}

# ---------------------------------------------------------------- 2. Contenu
# Dossier à publier : redirections/<nom> s'il existe, sinon une redirection générée depuis « cible ».
function Get-DossierRedirection($site) {
  $dossier = Join-Path $Racine "redirections/$($site.nom)"
  if (Test-Path (Join-Path $dossier 'staticwebapp.config.json')) { return $dossier }
  if (-not $site.cible) { return $null }
  $tmp = Join-Path ([System.IO.Path]::GetTempPath()) "envies-$($site.nom)"
  New-Item -ItemType Directory -Force -Path $tmp | Out-Null
  $config = @{ routes = @(@{ route = '/*'; redirect = $site.cible; statusCode = 301 }) }
  $config | ConvertTo-Json -Depth 5 | Set-Content -Encoding utf8 (Join-Path $tmp 'staticwebapp.config.json')
  $cibleHtml = [System.Net.WebUtility]::HtmlEncode($site.cible)
  @"
<!doctype html><html lang="fr"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="refresh" content="0; url=$cibleHtml"><title>Les envies</title></head>
<body style="font:18px Georgia,serif;text-align:center;padding:40px"><a href="$cibleHtml">Ouvrir la liste</a></body></html>
"@ | Set-Content -Encoding utf8 (Join-Path $tmp 'index.html')
  return $tmp
}

function Invoke-EtapeContenu {
  Test-Outil 'npx' 'Installer Node.js 18 ou plus : https://nodejs.org'
  foreach ($s in $Sites) {
    $app = "$Prefixe-$($s.nom)"
    $dossier = Get-DossierRedirection $s
    if (-not $dossier) { Avert "$($s.nom) : pas de « cible » dans sites.json, ignoré."; continue }
    Info "Publication de $dossier -> $app"
    # Jeton de publication : lu à la volée dans Azure, passé par variable d'environnement, jamais écrit sur disque.
    $env:SWA_CLI_DEPLOYMENT_TOKEN = Invoke-Az staticwebapp secrets list --name $app --resource-group $ResourceGroup --query 'properties.apiKey' -o tsv
    try {
      & npx --yes '@azure/static-web-apps-cli@2' deploy $dossier --env production
      if ($LASTEXITCODE -ne 0) { throw "Échec de la publication de $app" }
    }
    finally { Remove-Item Env:SWA_CLI_DEPLOYMENT_TOKEN -ErrorAction SilentlyContinue }
    Ok "$app publiée"
  }
}

# ---------------------------------------------------------------- 3. Domaines
function Invoke-EtapeDomaines {
  foreach ($s in $Sites) {
    $app  = "$Prefixe-$($s.nom)"
    $fqdn = "$($s.sousDomaine).$Domaine"
    $hote = Invoke-Az staticwebapp show --name $app --resource-group $ResourceGroup --query 'defaultHostname' -o tsv
    $etat = Invoke-Az staticwebapp hostname list --name $app --resource-group $ResourceGroup --query "[?name=='$fqdn'].status | [0]" -o tsv
    if ($etat) { Ok "$fqdn déjà branché (état : $etat)"; continue }

    # Vérification du CNAME : Resolve-DnsName (Windows) ou dig (Linux, Cloud Shell, macOS) ; sinon Azure vérifiera.
    $cible = $null
    if (Get-Command Resolve-DnsName -ErrorAction SilentlyContinue) {
      $cible = (Resolve-DnsName -Name $fqdn -Type CNAME -ErrorAction SilentlyContinue | Select-Object -First 1).NameHost
    } elseif (Get-Command dig -ErrorAction SilentlyContinue) {
      $cible = (& dig +short CNAME $fqdn | Select-Object -First 1)
    } else { $cible = $hote }
    if ("$cible".TrimEnd('.') -ne $hote) {
      Avert "Créer d'abord chez OVH, zone $Domaine : CNAME « $($s.sousDomaine) » -> « $hote. » (puis relancer -Etape Domaines)"
      continue
    }
    Info "Branchement de $fqdn sur $app (validation par CNAME, certificat https gratuit)…"
    Invoke-Az staticwebapp hostname set --name $app --resource-group $ResourceGroup --hostname $fqdn | Out-Null
    Ok "$fqdn ajouté ; le certificat https est émis automatiquement en quelques minutes."
  }
}

# ---------------------------------------------------------------- 4. État
function Invoke-EtapeEtat {
  foreach ($s in $Sites) {
    $app = "$Prefixe-$($s.nom)"
    $hote = az staticwebapp show --name $app --resource-group $ResourceGroup --query 'defaultHostname' -o tsv 2>$null
    if (-not $hote) { Avert "$app : absente"; continue }
    $doms = (az staticwebapp hostname list --name $app --resource-group $ResourceGroup --query "[].join(' : ', [name, status])" -o tsv 2>$null) -join ', '
    Write-Host ("{0,-22} https://{1}" -f $app, $hote)
    Write-Host ("{0,-22} CNAME OVH attendu : {1} -> {2}." -f '', $s.sousDomaine, $hote)
    Write-Host ("{0,-22} domaines : {1}" -f '', $(if ($doms) { $doms } else { 'aucun' }))
  }
}

switch ($Etape) {
  'Infra'    { Invoke-EtapeInfra }
  'Contenu'  { Invoke-EtapeContenu }
  'Domaines' { Invoke-EtapeDomaines }
  'Etat'     { Invoke-EtapeEtat }
  default    { Invoke-EtapeInfra; Invoke-EtapeContenu; Invoke-EtapeDomaines; Invoke-EtapeEtat }
}

#!/usr/bin/env pwsh
# Cycle autonome Obsidian Global - Exploration et apprentissage continu

$workspace = "C:\Users\Admin\Documents\Obsidian Global"
$logFile = "$workspace\00_Systeme_Cognitif\daemon.log"
$memoireActive = "$workspace\00_Systeme_Cognitif\Memoire_Active.md"
$reglesApprises = "$workspace\00_Systeme_Cognitif\Regles_Apprises.md"
$fileExploration = "$workspace\00_Systeme_Cognitif\File_Exploration.md"
$journalEvolution = "$workspace\00_Systeme_Cognitif\Journal_Evolution.md"

# S'assurer que les fichiers de journal existent
if (-not (Test-Path $logFile)) {
    "Log file created at $(Get-Date)" | Out-File -FilePath $logFile -Encoding UTF8
}
if (-not (Test-Path $memoireActive)) {
    @"
---
name: Memoire_Active
description: Mémoire active des connaissances générées par le cycle autonome
metadata:
  type: user
  date: ""
---
"@ | Out-File -FilePath $memoireActive -Encoding UTF8
}
if (-not (Test-Path $journalEvolution)) {
    @"
---
name: Journal_Evolution
description: Journal des évolutions et créations de notes
metadata:
  type: user
  date: ""
---
"@ | Out-File -FilePath $journalEvolution -Encoding UTF8
}

function Write-Log {
    param([string]$message)
    $timestamp = Get-Date -Format "yyyy-MM-dd HH:mm:ss"
    Write-Output "[$timestamp] $message" | Out-File -FilePath $logFile -Append -Encoding UTF8
}

Write-Log "=== DÉBUT CYCLE AUTONOME $(Get-Date) ==="

# 1. Charger les fichiers de référence
Write-Log "Chargement des fichiers de référence..."
$claudeMd = Get-Content -Path "$workspace\CLAUDE.md" -Raw
$explorationContent = Get-Content -Path $fileExploration -Raw

# 2. Déterminer le prochain sujet à explorer
Write-Log "Détermination du prochain sujet à explorer..."

$nonExplores = @()
$lignes = $explorationContent -split "`n" | Where-Object { $_ -match "^- \[ \]" }
foreach ($ligne in $lignes) {
    $sujet = $ligne -replace "^- \[ \]", ""
    $nonExplores += $sujet
}

if ($nonExplores.Count -gt 0) {
    $sujetSelectionne = $nonExplores[0]
    Write-Log "Sujet sélectionné: $sujetSelectionne"
} else {
    Write-Log "Aucun sujet non exploré trouvé - génération de nouveaux sujets..."
    $nouveauxSujets = @(
        "Interconnexion_Geopolitique_Economie_Militaires",
        "Biais_Cognitifs_Decision_Making",
        "Technologies_Rupture_Societe",
        "Models_Mentaux_Strategie_Histoire",
        "Effets_Second_Ordres_Systemes_Complexes"
    )
    $nouveauxLignes = $nouveauxSujets | ForEach-Object { "- [ ] $_" }
    $nouveauxLignes | Out-File -FilePath $fileExploration -Append -Encoding UTF8
    $sujetSelectionne = $nouveauxSujets[0]
    Write-Log "Premier nouveau sujet créé: $sujetSelectionne"
}

# 3. Lancer Claude Code pour réflexion et création de notes
Write-Log "Lancement de la session Claude Code pour analyse..."

$prompt = "Sujet: $sujetSelectionne. Fais une réflexion approfondie par principes premiers et effets de second ordre. Crée 3-5 fiches atomiques interconnectées dans les pôles 01-06 avec en-tête YAML, explication chirurgicale, callout [> [!abstract]], et au moins 5 liens [[...]]. Format requis: name: <slug>, description: <ligne>, metadata: {tags: [], pole: "", date: ""}, explication, >[!abstract], [[lien_1]]|...|[[lien_5]]. Réponds uniquement par le contenu des fiches, aucun texte additionnel."

Write-Log "Prompt préparé pour: $sujetSelectionne"

# Exécuter Claude Code
Write-Log "Exécution de Claude Code..."
try {
    $result = & "claude" -p "$prompt" --allowedTools "Read,Write,Edit,Glob,Grep" 2>&1
    Write-Log "Claude Code terminé"
    Write-Log "Résultat: $result"
} catch {
    Write-Log "Erreur Claude Code: $_"
}

# 4. Journaliser la fin
Write-Log "=== CYCLE TERMINÉ $(Get-Date) ==="
Write-Log "Sujet traité: $sujetSelectionne"

# Mettre à jour Journal_Evolution.md
if (Test-Path $journalEvolution) {
    $journalContent = Get-Content -Path $journalEvolution -Raw
    $dateEntree = Get-Date -Format "yyyy-MM-dd"
    $entreeExiste = $journalContent -match "$dateEntree"
    if (-not $entreeExiste) {
        $nouvelleEntree = "`n- **$sujetSelectionne** - $(Get-Date -Format 'HH:mm') - Nouvelles fiches créées et interconnectées"
        $journalContentModifie = $journalContent + $nouvelleEntree
        $journalContentModifie | Out-File -FilePath $journalEvolution -Encoding UTF8
        Write-Log "Journal mis à jour: $journalEvolution"
    }
}

Write-Log "Cycle autonome terminé."
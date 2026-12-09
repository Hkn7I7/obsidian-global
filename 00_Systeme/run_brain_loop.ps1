[Console]::OutputEncoding = [System.Text.Encoding]::UTF8
Set-Location "C:\Users\Admin\Documents\Obsidian Global"

Write-Host "[$(Get-Date)] Demarrage de la boucle cerebrale infinie" -ForegroundColor Green

while ($true) {
    Write-Host "[$(Get-Date)] Lancement du cycle autonome..." -ForegroundColor Cyan
    try {
        claude --settings ".\00_Systeme\claude_auto_settings.json" --model claude-sonnet-4-6 --dangerously-skip-permissions -p "Lis 00_Systeme/BRAIN_STATE.md et execute un cycle complet du skill /auto-brain en autonomie totale."
    }
    catch {
        Write-Host "[$(Get-Date)] Erreur: $_" -ForegroundColor Red
    }
    Write-Host "[$(Get-Date)] Pause de 30 secondes avant prochain cycle..." -ForegroundColor Yellow
    Start-Sleep -Seconds 30
}

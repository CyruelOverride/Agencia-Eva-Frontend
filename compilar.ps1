Write-Host "Compilando TypeScript..." -ForegroundColor Cyan
npm run build
if ($LASTEXITCODE -eq 0) {
    Write-Host "Compilacion exitosa!" -ForegroundColor Green
    Write-Host "Los archivos estan en la carpeta dist/" -ForegroundColor Green
} else {
    Write-Host "Error en la compilacion" -ForegroundColor Red
    Read-Host "Presiona Enter para continuar"
}


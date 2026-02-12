@echo off
echo Compilando TypeScript...
call npm run build
if %ERRORLEVEL% EQU 0 (
    echo Compilacion exitosa!
    echo Los archivos estan en la carpeta dist/
) else (
    echo Error en la compilacion
    pause
)


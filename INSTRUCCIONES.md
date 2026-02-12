# Instrucciones Rápidas

## ⚠️ IMPORTANTE: Debes compilar primero

**El error 404 ocurre porque los archivos TypeScript no están compilados.**

## Primera vez - Configuración

1. Abre una terminal en la carpeta `Agencia-Gestion`
2. Instala las dependencias:
   ```bash
   npm install
   ```

3. **COMPILA el código TypeScript (OBLIGATORIO):**
   ```bash
   npm run build
   ```
   
   O en Windows PowerShell:
   ```powershell
   .\compilar.ps1
   ```
   
   O en Windows CMD:
   ```cmd
   compilar.bat
   ```

4. Verifica que se creó la carpeta `dist/` con los archivos `.js`

## Uso Diario

1. Si hiciste cambios en TypeScript, compila:
   ```bash
   npm run build
   ```

2. Inicia un servidor local (elige una opción):

   **Opción 1 - Con npm:**
   ```bash
   npm run serve
   ```
   Luego abre: http://localhost:8080

   **Opción 2 - Con Python:**
   ```bash
   python -m http.server 8080
   ```
   Luego abre: http://localhost:8080

   **Opción 3 - Con Live Server (VS Code):**
   - Instala la extensión "Live Server"
   - Click derecho en `index.html` → "Open with Live Server"

## Credenciales de Acceso

- **Email**: Admin123@gmail.com
- **Contraseña**: Admin123

## Desarrollo con Auto-compilación

Para desarrollo activo, usa el modo watch que recompila automáticamente:

```bash
npm run watch
```

Luego en otra terminal inicia el servidor.

## Notas Importantes

- Los datos se guardan en el `localStorage` del navegador
- Si limpias el localStorage, los datos se reinicializarán con valores por defecto
- Los archivos compilados están en la carpeta `dist/`
- No edites archivos en `dist/`, edita los de `src/` y recompila


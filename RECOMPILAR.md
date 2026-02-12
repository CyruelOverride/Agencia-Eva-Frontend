# ⚠️ IMPORTANTE: Recompilar después de los cambios

## Pasos para solucionar el error 404

1. **Detén el servidor** (Ctrl+C en la terminal donde está corriendo)

2. **Recompila el proyecto:**
   
   En PowerShell:
   ```powershell
   .\compilar.ps1
   ```
   
   O en CMD:
   ```cmd
   compilar.bat
   ```
   
   O con npm:
   ```bash
   npm run build
   ```

3. **Limpia la caché del navegador:**
   - Presiona `Ctrl + Shift + Delete` para abrir las opciones de limpieza
   - O presiona `Ctrl + F5` para hacer un hard refresh
   - O abre las herramientas de desarrollador (F12) → Click derecho en el botón de recargar → "Vaciar caché y volver a cargar de manera forzada"

4. **Reinicia el servidor:**
   ```bash
   npm run serve
   ```

5. **Prueba de nuevo** en el navegador

## Verificación

Después de recompilar, verifica que los archivos en `dist/` tengan las extensiones `.js` en las importaciones:

- `dist/login.js` debe tener: `import { AuthService } from './services/AuthService.js';`
- `dist/admin.js` debe tener: `import { AuthService } from './services/AuthService.js';`
- `dist/agregar-lugar.js` debe tener: `import { AuthService } from './services/AuthService.js';`

Si los archivos compilados NO tienen las extensiones `.js`, entonces hay un problema con la compilación.


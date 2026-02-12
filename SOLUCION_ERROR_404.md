# Solución al Error 404

## Problema
```
GET http://192.168.1.13:8080/dist/login.js net::ERR_ABORTED 404 (Not Found)
```

## Causa
Los archivos TypeScript no han sido compilados a JavaScript. La carpeta `dist/` no existe.

## Solución Rápida

### Opción 1: Compilar manualmente

1. Abre una terminal en la carpeta `Agencia-Gestion`

2. Si no has instalado las dependencias:
   ```bash
   npm install
   ```

3. Compila el código:
   ```bash
   npm run build
   ```

4. Verifica que se creó la carpeta `dist/` con estos archivos:
   - `dist/login.js`
   - `dist/admin.js`
   - `dist/agregar-lugar.js`
   - Y las carpetas con los módulos

5. Reinicia el servidor y recarga la página

### Opción 2: Usar los scripts de compilación

**En Windows PowerShell:**
```powershell
.\compilar.ps1
```

**En Windows CMD:**
```cmd
compilar.bat
```

### Opción 3: Compilación automática (desarrollo)

Para desarrollo activo, usa el modo watch que recompila automáticamente:

```bash
npm run watch
```

Luego en otra terminal inicia el servidor:
```bash
npm run serve
```

## Verificación

Después de compilar, deberías ver una estructura como esta:

```
Agencia-Gestion/
├── dist/
│   ├── login.js
│   ├── admin.js
│   ├── agregar-lugar.js
│   ├── models/
│   │   └── Lugar.js
│   ├── services/
│   │   ├── AuthService.js
│   │   └── StorageService.js
│   └── utils/
│       ├── helpers.js
│       └── validation.js
```

Si la carpeta `dist/` no existe o está vacía, la compilación falló. Revisa los errores en la terminal.


# Configuración de Despliegue en Vercel

## Configuración del Proyecto en Vercel

Si el proyecto `Agencia-Gestion` está en un subdirectorio del repositorio, necesitas configurar Vercel para que use el directorio correcto:

### Opción 1: Configurar en el Dashboard de Vercel

1. Ve a la configuración del proyecto en Vercel
2. En la sección **"Root Directory"**, establece: `Agencia-Gestion`
3. Guarda los cambios

### Opción 2: Usar vercel.json (Ya configurado)

El archivo `vercel.json` ya está configurado en el proyecto. Asegúrate de que Vercel esté apuntando al directorio correcto.

## Configuración de Build

El proyecto está configurado para:

- **Build Command**: `npm run build` (compila TypeScript)
- **Output Directory**: `.` (raíz del proyecto, donde están los HTML)
- **Install Command**: `npm install`

## Estructura de Archivos

Vercel servirá:
- `index.html` - Página de login
- `admin.html` - Página de administración
- `agregar-lugar.html` - Página para agregar lugares
- `dist/` - Archivos JavaScript compilados
- `styles/` - Archivos CSS
- `config.js` - Configuración del backend

## Variables de Entorno

Si necesitas configurar variables de entorno en Vercel:

1. Ve a **Settings** → **Environment Variables**
2. Agrega si es necesario (aunque el frontend no las necesita directamente, ya que usa `window.API_BASE_URL`)

## Notas Importantes

- El frontend se conecta automáticamente al backend en `https://agencia-eva-backend.onrender.com`
- Si necesitas cambiar la URL del backend, modifica `config.js` o los scripts en los HTML
- Asegúrate de que el backend tenga CORS configurado para permitir peticiones desde el dominio de Vercel

## Solución de Problemas

### Error: "Could not read package.json"

**Solución**: Configura el "Root Directory" en Vercel a `Agencia-Gestion` o el directorio donde está el `package.json`.

### Error: "Build failed"

**Solución**: 
1. Verifica que todas las dependencias estén en `package.json`
2. Verifica que el comando `npm run build` funcione localmente
3. Revisa los logs de build en Vercel para más detalles

### Error: "404 Not Found" en las rutas

**Solución**: El `vercel.json` ya está configurado con las rutas correctas. Si persiste, verifica que los archivos HTML estén en la raíz del proyecto.


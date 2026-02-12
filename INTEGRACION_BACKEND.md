# Integración Frontend-Backend

Este documento explica cómo está configurada la integración entre el frontend (`Agencia-Gestion`) y el backend (`Agencia-Gestion-Backend`).

## URL del Backend

El frontend está configurado para conectarse automáticamente al backend desplegado en Render:

- **URL de Producción**: `https://agencia-eva-backend.onrender.com`
- **URL de Desarrollo Local**: `http://localhost:3000`

## Configuración Automática

El frontend detecta automáticamente si está en producción o desarrollo:

1. **En Producción**: Si el `hostname` no es `localhost` o `127.0.0.1`, usa automáticamente la URL de Render.
2. **En Desarrollo**: Si el `hostname` es `localhost`, usa `http://localhost:3000`.
3. **Configuración Manual**: Puedes sobrescribir la URL configurando `window.API_BASE_URL` en los archivos HTML.

## Archivos Configurados

Los siguientes archivos HTML incluyen la configuración del backend:

- `index.html` - Página de login
- `admin.html` - Página de administración
- `agregar-lugar.html` - Página para agregar lugares

Cada uno incluye un script que configura `window.API_BASE_URL`:

```html
<script>
    // Configurar URL del backend
    window.API_BASE_URL = 'https://agencia-eva-backend.onrender.com';
</script>
```

## Servicios Actualizados

### AuthService (`src/services/AuthService.ts`)

- Detecta automáticamente la URL del backend
- Realiza peticiones a `/api/auth/login` y `/api/auth/verify`
- Almacena el token JWT en `localStorage`

### StorageService (`src/services/StorageService.ts`)

- Detecta automáticamente la URL del backend
- Todas las peticiones incluyen el token JWT en el header `Authorization: Bearer <token>`
- Endpoints utilizados:
  - `GET /api/lugares` - Obtener todos los lugares
  - `GET /api/lugares/:id` - Obtener un lugar por ID
  - `POST /api/lugares` - Crear un nuevo lugar
  - `PUT /api/lugares/:id` - Actualizar un lugar
  - `DELETE /api/lugares/:id` - Eliminar un lugar

## Credenciales de Acceso

Las credenciales por defecto son:

- **Email**: `AdminEva2026@gmail.com`
- **Contraseña**: `Admin2026Eva`

## Flujo de Autenticación

1. El usuario ingresa sus credenciales en `index.html`
2. El frontend envía una petición POST a `/api/auth/login` con email y contraseña
3. El backend valida las credenciales y devuelve un token JWT
4. El frontend almacena el token en `localStorage`
5. Todas las peticiones posteriores incluyen el token en el header `Authorization`
6. El backend valida el token en cada petición usando el middleware `requireAuth`

## CORS

El backend está configurado con CORS habilitado para permitir peticiones desde cualquier origen. Esto permite que el frontend se conecte desde cualquier dominio.

## Desarrollo Local

Para desarrollo local:

1. Asegúrate de que el backend esté corriendo en `http://localhost:3000`
2. El frontend detectará automáticamente que estás en localhost y usará la URL local
3. O puedes modificar `config.js` o los scripts en los HTML para usar `http://localhost:3000`

## Solución de Problemas

### Error: "Failed to fetch"

- Verifica que el backend esté desplegado y accesible
- Verifica que la URL del backend sea correcta
- Verifica la configuración de CORS en el backend

### Error: "401 Unauthorized"

- Verifica que el token JWT esté siendo enviado en el header `Authorization`
- Verifica que el token no haya expirado
- Intenta hacer login nuevamente

### Error: "CORS policy"

- Verifica que el backend tenga CORS habilitado
- Verifica que la URL del backend sea correcta


# Sistema de Gestión de Lugares - Agencia EVA

Sistema web para gestionar lugares/excursiones del Bot Agencia. Permite crear, leer, actualizar y eliminar lugares con información completa.

## Características

- 🔐 Sistema de autenticación con login
- 📋 CRUD completo de lugares
- 🔍 Filtros por ciudad y categoría
- 🔎 Búsqueda por nombre o descripción
- ✏️ Edición de lugares con validación
- ➕ Formulario para agregar nuevos lugares
- 💾 Almacenamiento local (localStorage)
- 📱 Diseño responsive

## Estructura de un Lugar

Cada lugar contiene:
- **Ciudad**: Ciudad donde se encuentra el lugar
- **Categoría**: restaurantes, comercios, compas, cultural
- **Nombre**: Nombre del lugar
- **Descripción**: Descripción detallada (mínimo 10 caracteres)
- **Ubicación**: URL de Google Maps (opcional)
- **Tags**: Lista de tags separados por comas
- **Imágenes**: URLs de imágenes (una por línea)
- **Página Web**: URL del sitio web o "no cuenta con sitio web actualmente" (opcional)

## Credenciales de Acceso

- **Email**: AdminEva2026@gmail.com
- **Contraseña**: Admin2026Eva

## Configuración del Backend

El frontend está configurado para conectarse automáticamente al backend desplegado:
- **URL del Backend**: `https://agencia-eva-backend.onrender.com`

Para desarrollo local, puedes modificar `config.js` o las variables en los archivos HTML.

## Instalación

1. Instalar dependencias:
```bash
npm install
```

2. Compilar TypeScript:
```bash
npm run build
```

3. Iniciar servidor local:
```bash
npm run serve
```

O usar cualquier servidor HTTP estático. La aplicación se abrirá en `http://localhost:8080`

## Desarrollo

Para compilar TypeScript en modo watch (recompila automáticamente al guardar):
```bash
npm run watch
```

## Estructura del Proyecto

```
Agencia-Gestion/
├── src/
│   ├── models/
│   │   └── Lugar.ts          # Modelo de datos
│   ├── services/
│   │   ├── AuthService.ts     # Servicio de autenticación
│   │   └── StorageService.ts  # Servicio de almacenamiento
│   ├── utils/
│   │   ├── validation.ts      # Validaciones
│   │   └── helpers.ts         # Funciones auxiliares
│   ├── admin.ts               # Lógica de administración
│   ├── login.ts               # Lógica de login
│   └── agregar-lugar.ts       # Lógica de agregar lugar
├── styles/
│   └── main.css               # Estilos principales
├── dist/                      # Archivos compilados (generado)
├── index.html                 # Página de login
├── admin.html                 # Página de administración
├── agregar-lugar.html         # Página de agregar lugar
├── package.json
├── tsconfig.json
└── README.md
```

## Uso

1. Acceder a `index.html` e iniciar sesión con las credenciales predeterminadas
2. En la página de administración verás todos los lugares
3. Click en "▼" para expandir y ver detalles de un lugar
4. Click en "Editar" para modificar un lugar
5. Click en "Eliminar" para eliminar un lugar (con confirmación)
6. Click en "+ Agregar Lugar" para crear un nuevo lugar
7. Usar los filtros para buscar lugares específicos

## Validaciones

- Ciudad, categoría, nombre y descripción son obligatorios
- Descripción debe tener al menos 10 caracteres
- Debe tener al menos un tag
- Debe tener al menos una imagen
- Las URLs de imágenes deben ser válidas
- La URL de página web (si se proporciona) debe ser válida

## Notas

- Los datos se almacenan en `localStorage` del navegador
- Al cargar por primera vez, se inicializan con datos de ejemplo
- Los datos persisten entre sesiones en el mismo navegador


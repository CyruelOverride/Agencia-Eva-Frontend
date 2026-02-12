# Instalación de Base de Datos PostgreSQL

## Requisitos Previos

1. PostgreSQL instalado en tu sistema
2. Node.js y npm instalados (para Agencia-Gestion)
3. Python 3.x y pip instalados (para Bot-Agencia)

## Pasos de Instalación

### 1. Instalar PostgreSQL

Si no tienes PostgreSQL instalado:
- **Windows**: Descarga desde https://www.postgresql.org/download/windows/
- **Linux**: `sudo apt-get install postgresql` (Ubuntu/Debian) o `sudo yum install postgresql` (CentOS/RHEL)
- **macOS**: `brew install postgresql`

### 2. Crear la Base de Datos

```bash
# Conectarse a PostgreSQL
psql -U postgres

# Crear la base de datos
CREATE DATABASE bot_agencia;

# Salir
\q
```

### 3. Ejecutar el Script de Inicialización

**Opción A: Usando el script automatizado (Windows)**
```bash
cd Agencia-Gestion\database
init_db.bat
```

**Opción B: Usando el script automatizado (Linux/macOS)**
```bash
cd Agencia-Gestion/database
chmod +x init_db.sh
./init_db.sh
```

**Opción C: Manualmente**
```bash
psql -U postgres -d bot_agencia -f Agencia-Gestion/database/init_database.sql
```

### 4. Configurar Variables de Entorno

#### Para Agencia-Gestion (Node.js/TypeScript)

Crea un archivo `.env` en `Agencia-Gestion/`:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=bot_agencia
DB_USER=postgres
DB_PASSWORD=tu_contraseña_aqui

PORT=3000
API_BASE_URL=http://localhost:3000
```

#### Para Bot-Agencia (Python)

Crea un archivo `.env` en `Bot-Agencia/`:

```env
DB_HOST=localhost
DB_PORT=5432
DB_NAME=bot_agencia
DB_USER=postgres
DB_PASSWORD=tu_contraseña_aqui
```

### 5. Instalar Dependencias

#### Agencia-Gestion
```bash
cd Agencia-Gestion
npm install
```

#### Bot-Agencia
```bash
cd Bot-Agencia
pip install -r requirements.txt
```

### 6. Iniciar el Servidor API (Agencia-Gestion)

```bash
cd Agencia-Gestion
npm run build
npm run server
```

El servidor estará disponible en `http://localhost:3000`

### 7. Verificar la Instalación

Puedes verificar que todo funciona correctamente:

```bash
# Conectarse a PostgreSQL
psql -U postgres -d bot_agencia

# Verificar que las tablas existen
\dt

# Verificar datos de ejemplo
SELECT COUNT(*) FROM lugares;
SELECT COUNT(*) FROM ciudades;

# Salir
\q
```

## Solución de Problemas

### Error: "password authentication failed"
- Verifica que la contraseña en `.env` sea correcta
- Si es la primera vez, la contraseña por defecto puede estar vacía o ser "postgres"

### Error: "database does not exist"
- Asegúrate de haber creado la base de datos con `CREATE DATABASE bot_agencia;`

### Error: "relation does not exist"
- Ejecuta el script `init_database.sql` para crear las tablas

### Error de conexión desde Python
- Verifica que `psycopg2-binary` esté instalado: `pip install psycopg2-binary`
- Verifica las variables de entorno en el archivo `.env`

### Error de conexión desde Node.js
- Verifica que `pg` esté instalado: `npm install pg`
- Verifica que el servidor API esté corriendo antes de usar el frontend

## Estructura de Datos

Después de la instalación, tendrás:

- **1 ciudad**: Colonia (con todos los lugares de ejemplo)
- **14 lugares**: Incluyendo restaurantes, comercios, compras y lugares culturales
- **Tablas vacías**: usuarios, usuarios_intereses, usuarios_perfil, usuarios_lugares_enviados

Los datos por defecto incluyen todos los lugares que estaban en `datos_lugares.py` original.


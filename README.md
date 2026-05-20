# 05-noc — Network Operations Center

Aplicación en **Node.js + TypeScript** para monitorear servicios web de forma periódica. Comprueba si las URLs responden correctamente, registra el resultado como logs y puede notificar por correo cuando algo falla.

## ¿De qué trata?

Este proyecto implementa un **centro de operaciones de red (NOC)** sencillo:

- Ejecuta **chequeos HTTP** a intervalos definidos (cron).
- Persiste **logs** con nivel de severidad (`LOW`, `MEDIUM`, `HIGH`).
- Soporta varios destinos de almacenamiento: **MongoDB**, **PostgreSQL (Prisma)** o archivos locales.
- Incluye un servicio de **correo** (Nodemailer) para enviar alertas o reportes (opcional).

La arquitectura sigue capas: dominio, casos de uso, infraestructura y presentación.

## Requisitos

- [Node.js](https://nodejs.org/) 20 o superior
- [Docker](https://www.docker.com/) y Docker Compose (para bases de datos locales)
- npm

## Configuración local

### 1. Clonar e instalar dependencias

```bash
git clone <url-del-repositorio>
cd 05-noc
npm install
```

### 2. Variables de entorno

Copia la plantilla y ajusta los valores:

```bash
cp .env.template .env
```

Variables principales:

| Variable | Descripción |
|----------|-------------|
| `PORT` | Puerto de la aplicación |
| `MONGO_*` | Conexión a MongoDB |
| `POSTGRES_*` / `DATABASE_URL` | Conexión a PostgreSQL |
| `MAILER_*` | Credenciales de correo (opcionales si no envías emails) |

### 3. Levantar bases de datos

```bash
docker compose up -d
```

- **MongoDB:** `localhost:27017`
- **PostgreSQL:** `localhost:5433` (mapeado desde el contenedor)

### 4. Migraciones de Prisma

```bash
npm run db:migrate:deploy
```

Para desarrollo (crear nuevas migraciones):

```bash
npm run db:migrate
```

### 5. Ejecutar en desarrollo

```bash
npm run dev
```

## Despliegue

### Producción (Node)

1. Configura `.env` en el servidor con las URLs y credenciales reales.
2. Asegura que MongoDB y PostgreSQL estén accesibles (contenedores, servicios gestionados, etc.).
3. Instala, genera el cliente Prisma y aplica migraciones:

```bash
npm ci
npm run db:migrate:deploy
```

4. Compila y arranca:

```bash
npm run build
npm start
```

### Con Docker Compose (bases de datos)

En el servidor, copia el proyecto y el archivo `.env`, luego:

```bash
docker compose up -d
npm ci
npm run db:migrate:deploy
npm run build
npm start
```

> **Nota:** Los volúmenes `mongo-db/` y `postgres-db/` guardan los datos en disco local. No deben subirse al repositorio.

## Scripts útiles

| Comando | Descripción |
|---------|-------------|
| `npm run dev` | Desarrollo con recarga automática |
| `npm run build` | Compila TypeScript a `dist/` |
| `npm start` | Build + ejecución en producción |
| `npm run db:generate` | Regenera el cliente Prisma |
| `npm run db:migrate` | Migraciones en desarrollo |
| `npm run db:migrate:deploy` | Migraciones en producción |
| `npm run db:studio` | Interfaz visual de Prisma |

## Estructura del proyecto

```
src/
├── config/          # Variables de entorno
├── data/            # Conexiones (Mongo, Prisma)
├── domain/          # Entidades, repositorios y casos de uso
├── infrastructure/  # Implementaciones (datasources)
└── presentation/    # Servidor, cron y email
prisma/              # Esquema y migraciones
```

## Licencia

Proyecto personal — uso educativo y de práctica.

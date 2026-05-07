# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

```bash
npm run dev      # desarrollo local (Turbopack, puerto 3000)
npm run build    # build de producción
npm run lint     # ESLint
```

No hay tests unitarios en este proyecto.

## Stack

- **Next.js 16.2.4** con App Router y Turbopack
- **Tailwind CSS v4** — usa `@import "tailwindcss"` en globals.css, NO el archivo `tailwind.config.js`
- **Framer Motion** para todas las animaciones
- **Upstash Redis** como base de datos (REST API via `@upstash/redis`)
- **JWT** para autenticación del panel admin (sin librería de sesiones)

## Arquitectura de datos

La capa de datos vive en `src/lib/db-redis.ts`. Todas sus funciones son `async` y usan dos keys en Redis:

- `uni:products` → array JSON de productos
- `uni:categories` → **no se usa para lectura** — las categorías siempre vienen de `src/lib/seed-data.ts`

**Regla importante:** `getCategories()` ignora Redis y retorna directamente `CATEGORIES` de `seed-data.ts`. Cualquier cambio de ícono, color o nombre de categoría se hace en `seed-data.ts`, no en Redis.

Los productos se siembran automáticamente en Redis la primera vez que están vacíos (`seedIfEmpty`).

## Variables de entorno requeridas

```
UPSTASH_REDIS_REST_URL
UPSTASH_REDIS_REST_TOKEN
ADMIN_EMAIL
ADMIN_PASSWORD
JWT_SECRET
```

En `.env.local` los valores van con comillas. En Vercel Environment Variables van **sin comillas**.

## Autenticación admin

Flujo: `POST /api/auth` → devuelve JWT → se guarda en `localStorage` como `admin_token` → las rutas admin lo leen del header `Authorization: Bearer <token>` o de la cookie `admin_token`.

No hay roles, solo un usuario admin único definido por `ADMIN_EMAIL` y `ADMIN_PASSWORD` en env.

## Rutas API

| Método | Ruta | Auth |
|--------|------|------|
| GET | `/api/products` | No |
| POST | `/api/products` | Sí |
| GET/PUT/DELETE | `/api/products/[id]` | GET no, PUT/DELETE sí |
| GET/POST/DELETE | `/api/categories` | GET no, resto sí |
| POST | `/api/auth` | No |

## CSS / Estilos

Los colores del tema están como variables CSS en `:root` dentro de `globals.css`. Usar siempre `var(--bg)`, `var(--text)`, `var(--muted)`, `var(--border)`, `var(--surface)` en lugar de clases Tailwind hardcodeadas como `text-white/50`.

Las animaciones CSS reutilizables (`text-shimmer`, `.ember`, `glow-pulse`, `.ornament-line`) también están en `globals.css`.

## Despliegue

GitHub repo: `alexreyestrade-cloud/menu-launi` → Vercel project: `la-uni` → `la-uni.vercel.app`

Cualquier push a `master` despliega automáticamente.

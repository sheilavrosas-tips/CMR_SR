# CMR RH · SR Consulting (v3)

Sistema de gestión de Recursos Humanos de SR Consulting. Aplicación de una sola página (`index.html`), sin build step, respaldada en Supabase.

## Configuración de Supabase

1. Entra a tu proyecto de Supabase → **SQL Editor** → pega y ejecuta [`supabase/schema.sql`](supabase/schema.sql). Esto crea la tabla `cmr_data` donde se guarda toda la información de la app.
2. Ve a **Project Settings → API** y copia la **anon public key**.
3. En `index.html`, busca la constante `SUPABASE_ANON_KEY` y reemplaza `'PENDING_SUPABASE_ANON_KEY'` por esa key.

La app guarda una copia local en `localStorage` (respaldo instantáneo/offline) y sincroniza en segundo plano con la tabla `cmr_data` de Supabase.

**Nota de seguridad:** esta app no tiene login de usuarios (por decisión explícita, para mantenerla simple). La tabla de Supabase usa una política RLS que permite leer/escribir a cualquiera que tenga la anon key — esa key queda visible en el código del navegador. No compartas la URL pública de la app fuera del equipo.

## Deploy

Proyecto estático, compatible con Vercel sin configuración adicional (no requiere build command ni framework).

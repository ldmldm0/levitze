# PROSPEKTA — Inteligencia Comercial B2B

**Encuentra · Conecta · Crece | By Fiumi & Levitze**

Plataforma web B2B construida con **React 19 + Vite 8 + Tailwind CSS v4 + lucide-react + xlsx**, bilingüe (**ES/EN**) y tema oscuro por defecto con selector claro/oscuro.

## Scripts

- `npm run dev` — Inicia el servidor de desarrollo Vite junto al middleware `n8nBridgePlugin()` (`/api/n8n/<endpoint>` -> `https://b2b-n8n.c4adol.easypanel.host/webhook/<endpoint>`).
- `npm run build` — Genera el bundle de producción en `dist/`.
- `npm run preview` — Previsualiza el build de producción con soporte de `n8nBridgePlugin()`.
- `npm run lint` — Ejecuta `oxlint`.

## Arquitectura Principal

- `vite.config.js`: Plugin `n8nBridgePlugin()` para proxy CORS fallback sin timeouts cortos.
- `src/services/api.js`: Cliente `postToN8n` conectado a los 8 webhooks de producción de n8n con fallback automático a `/api/n8n/<endpoint>`.
- `src/context/AuthContext.jsx` & `src/utils/session.js`: Autenticación por rol (`admin`/`superadmin` y `cliente`) con sesión segura en `sessionStorage` de 30 minutos renovable por actividad.
- `src/context/DataContext.jsx`: Sincronización paralela (`mis-datos` + `gestion-empresas`), estados independientes para Búsqueda Exploratoria y Específica, cronómetro `mm:ss` y sondeo automático cada 15 segundos (hasta 120 minutos).
- `src/components/`: `PrivateTopbar` (campana "Actividad en Vivo" + "Recargar Créditos"), `SearchFormsPanel`, `MyCompaniesCard` (importación manual, texto pegado y `.xlsx`/`.xls`/`.csv`/`.txt`), `ResultsTableSection` (100% de registros, filtros combinables, etiqueta "Nuevo" del día, exportación CSV/Excel y soft delete) y `LandingModals`.

# Levitze — B2B Industrial Marketing Landing Page

Landing page moderna en HTML, CSS y JavaScript puro para **Levitze (B2B Industrial Marketing)**, con selector de tema **Claro / Oscuro**, selector de idioma **ES | EN** y un widget de chatbot flotante proactivo conectado a n8n.

## Estructura

- `index.html`: Maquetación semántica con header fijo (`ES | EN`, toggle `Light / Dark`), secciones `#inicio`, `#servicios`, `#prospekta`, `#agentes`, `#videos`, `#contenidos`, `#mexico-industry` y `#contacto`, más el widget flotante del chatbot.
- `styles.css`: Sistema de diseño responsivo con variables CSS para modo oscuro (por defecto) y modo claro (`[data-theme="light"]`), aplicado tanto a la página como al chatbot.
- `app.js`: Persistencia en `localStorage` (`levitze_theme`, `levitze_lang`), traducción completa `ES / EN`, detección de sección activa con `IntersectionObserver`, saludo proactivo contextual tras 2 segundos (sin repetición por sesión) e integración `POST` con el webhook de n8n.

## Chatbot n8n

Endpoint configurado en `app.js`:
```text
https://b2b-n8n.c4adol.easypanel.host/webhook/levitze-chatbot
```

Payload JSON enviado por cada mensaje del chatbot:
```json
{
  "session_id": "...",
  "mensaje": "...",
  "historial": [],
  "seccion": "prospekta",
  "idioma": "es",
  "idioma_web": "es",
  "url": "https://...",
  "titulo": "Levitze — B2B Industrial Marketing | México y Latinoamérica"
}
```

Payload JSON enviado desde el formulario de contacto (`#contacto`):
```json
{
  "origen": "formulario_web",
  "session_id": "...",
  "nombre": "...",
  "empresa": "...",
  "email": "...",
  "servicio": "...",
  "que_vende": "...",
  "idioma": "es",
  "idioma_web": "es",
  "seccion": "Contacto",
  "url": "https://..."
}
```
Espera una respuesta JSON con `"ok": true` para mostrar la confirmación en el idioma activo y limpiar el formulario.

Consulta [`n8n-system-prompt.md`](./n8n-system-prompt.md) para ver el System Prompt recomendado con detección automática de idioma y respaldo en `{{ $json.idioma_web }}`.

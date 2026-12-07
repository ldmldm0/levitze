# Levitze — B2B Industrial Marketing Landing Page

Landing page moderna en HTML, CSS y JavaScript puro para **Levitze (B2B Industrial Marketing)**, con un widget de chatbot flotante proactivo conectado a n8n.

## Estructura

- `index.html`: Maquetación semántica con header fijo y secciones `#inicio`, `#servicios`, `#prospekta`, `#agentes`, `#videos`, `#contenidos`, `#mexico-industry` y `#contacto`.
- `styles.css`: Sistema de diseño oscuro/corporativo responsivo.
- `app.js`: Detección de sección activa con `IntersectionObserver`, saludo proactivo contextual tras 2 segundos (sin repetición por sesión) e integración `POST` con el webhook de n8n.

## Chatbot n8n

Endpoint configurado en `app.js`:
```text
https://b2b-n8n.c4adol.easypanel.host/webhook/levitze-chatbot
```

Payload JSON enviado por cada mensaje:
```json
{
  "session_id": "...",
  "mensaje": "...",
  "historial": [],
  "seccion": "prospekta",
  "url": "https://...",
  "titulo": "Levitze — B2B Industrial Marketing | México y Latinoamérica"
}
```

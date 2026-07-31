# Registro de cambios

## 2026-07-31 — Preparación para Cloudflare Pages

### Conservado

- Marca, logotipos, monograma, paleta, Space Grotesk y Manrope.
- Hero, composición editorial, orden de secciones, textos, precios y paquetes.
- Bruma Café, Norte Interior, Lumbre Cocina, Prisma Social y Carta Sonora.
- Audio visual, proceso, estudio, preguntas, cotizador, footer y páginas legales.
- Diseño responsive, animaciones, formas, ondas y recursos SVG.

### Corregido y añadido

- Next.js Static HTML Export como compilación normal; `out` incluye rutas reales y 404 propio.
- Next.js actualizado a 16.2.12 y dependencias transitivas corregidas; auditoría npm final sin vulnerabilidades.
- Wrangler y configuración de Cloudflare Pages sin `nodejs_compat`.
- URL, indexación, contactos y datos legales centralizados por entorno.
- Contactos falsos desactivados y publicación bloqueada cuando quedan datos de demostración.
- Formulario real `/api/contact`, Turnstile server-side, honeypot, límites, origen estricto, KV y webhook.
- Manejo de 503, errores de red, doble envío, copia de respaldo y mensajes `aria-live`.
- Fórmulas del cotizador diferenciadas por marca, web, contenido y audio.
- Menú móvil y modales con Escape, retorno de foco y bloqueo correcto del fondo.
- Fuentes WOFF2 locales, metadata, robots, sitemap, manifest, headers y `_routes.json`.
- Pruebas unitarias, visuales y documentación de operación.

### Retirado

- Vinext, Vite, Worker SSR, Drizzle y D1 heredados sin uso.
- `.openai/hosting.json` y empaquetado específico de Sites.
- Exportador condicional y compilaciones antiguas.
- Formspree y `mailto:` como comportamiento principal.
- `robots.txt` y `sitemap.xml` con dominio duplicado manualmente.

### Pendiente del propietario

- Dominio, WhatsApp, correo, Instagram y datos legales reales.
- Widget y secreto Turnstile de producción.
- Binding `LEADS` y/o webhook real, más su proveedor y conservación contractual.
- Revisión jurídica, condiciones fiscales y prueba final de entrega real.

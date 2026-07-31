# Formulario de contacto en Cloudflare

## Flujo

1. React renderiza Turnstile y obtiene un token.
2. El navegador envía JSON a `POST /api/contact`.
3. La Pages Function valida origen, tamaño, contenido, campos, consentimiento, honeypot y token.
4. El token se confirma en el endpoint Siteverify de Cloudflare.
5. La solicitud se guarda en `LEADS` cuando existe y/o se entrega al webhook configurado.
6. La interfaz muestra éxito solamente después de una respuesta 2xx.

La validación de servidor es obligatoria porque los tokens caducan, son de un solo uso y el widget del navegador no basta. Consulta la [documentación de Siteverify](https://developers.cloudflare.com/turnstile/get-started/server-side-validation/).

## Turnstile

Variables:

```text
NEXT_PUBLIC_TURNSTILE_SITE_KEY
TURNSTILE_SECRET_KEY
```

Para desarrollo se incluyen las claves oficiales que siempre aprueban:

```text
Site key: 1x00000000000000000000AA
Secret:   1x0000000000000000000000000000000AA
```

Sustitúyelas por las claves reales antes de producción. Las claves de prueba y sus comportamientos están documentados por [Cloudflare Turnstile Testing](https://developers.cloudflare.com/turnstile/troubleshooting/testing/).

## KV opcional

Configura un binding llamado exactamente `LEADS`. La Function guarda identificador, fecha ISO, nombre, negocio, correo, WhatsApp, servicio, presupuesto, mensaje, origen, fuente y estado `nuevo`. Los registros caducan después de 180 días.

No se guardan token de Turnstile, IP completa, secretos ni cabeceras completas. Cloudflare documenta bindings de Pages en [Pages Functions Bindings](https://developers.cloudflare.com/pages/functions/bindings/) y `expirationTtl` en [Workers KV](https://developers.cloudflare.com/kv/api/write-key-value-pairs/).

## Webhook

`CONTACT_WEBHOOK_URL` debe ser HTTPS. Recibe JSON con:

- `event: "contact.created"`;
- `lead` con los campos validados;
- `html` con contenido escapado;
- `notificationEmail` cuando se configuró.

El receptor debe responder 2xx antes de siete segundos. Nunca coloques tokens del webhook en el código; si el proveedor usa una URL firmada, guárdala completa como secreto de Cloudflare.

## Sin destino o con fallos

Si no existe KV ni webhook, o ambos fallan, la Function responde `503`. El mensaje permanece en el formulario y la interfaz permite copiarlo; WhatsApp aparece solo cuando hay un número real configurado. No se usa `mailto:` como envío principal y nunca se simula éxito.

## Pruebas mínimas

- POST válido con clave de prueba y KV o webhook.
- JSON inválido, campos vacíos y Content-Type incorrecto.
- Origen fuera de `ALLOWED_ORIGINS`.
- Honeypot con contenido.
- Turnstile que aprueba, falla y token duplicado.
- Ausencia de destino, timeout de webhook y error de red.
- Doble clic: el botón debe quedar desactivado mientras se envía.
- Mensajes anunciados mediante `aria-live`.

Ejecuta las pruebas unitarias con `npm run test` y prueba la Function real con `npm run preview:cloudflare`.

# Guía de edición

## Cambios cotidianos

Edita primero `app/config/site.ts`. Desde allí se controlan nombre, eslogan,
contacto, ciudad, URL, servicios, precios, proyectos, proceso, preguntas frecuentes,
datos legales y reglas del cotizador. Los valores por entorno se documentan en
`docs/ENVIRONMENT_VARIABLES.md`.

## Reglas para conservar coherencia

1. Mantén títulos cortos y directos.
2. No prometas resultados garantizados.
3. Explica qué se entrega y qué queda fuera.
4. Conserva el español de México.
5. Actualiza una cifra en todos los documentos comerciales relacionados.

## Agregar un paquete

Duplica un objeto dentro de `packages`, asigna nombre, precio, tipo, frecuencia e
incluidos. La lista de precios se adapta automáticamente.

## Agregar una pregunta

Incluye un objeto `{ q, a }` al final de `faqs`. Usa una respuesta concreta y evita
condiciones legales que aún no estén confirmadas.

## Cambiar un recurso de marca

Sustituye el SVG conservando el nombre y el `viewBox` para no romper la interfaz.
Revisa versión clara, oscura, tamaños móviles y favicon.

## Audio

El reproductor actual es una demostración visual, claramente identificada. Para
añadir audio real, usa sólo material original y autorizado, agrega controles HTML
accesibles y documenta la licencia y el tipo de uso.

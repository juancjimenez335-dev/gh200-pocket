# Study pocket

App para el móvil para preparar certificaciones, con un selector de guía arriba: **GH-200** y **KCNA**.
Cada guía tiene rondas de 2 minutos, tarjetas con ejemplos, arrastrar y soltar, simulador de examen
con cronómetro e historial de simulacros. El progreso de cada guía se guarda por separado.

- `https://<tu-app>.vercel.app/#gh200` abre GH-200
- `https://<tu-app>.vercel.app/#kcna` abre KCNA

## Ficheros

| Fichero | Qué es |
| --- | --- |
| `index.html`, `app.js` | La app (el motor, igual para todas las guías) |
| `guides/gh200.js`, `guides/kcna.js` | El contenido de cada guía: tarjetas, ejemplos, drag & drop, preguntas |
| `questions-ai.json`, `questions-kcna-ai.json` | Preguntas generadas con IA (ver `PROMPT.md`) |
| `api/progress.js` | Función de Vercel que guarda el progreso en Upstash Redis |
| `scripts/validate-questions.mjs` | Valida los ficheros de preguntas IA (lo ejecuta el workflow) |
| `.github/workflows/pages.yml` | Valida las preguntas en cada push y pull request |

## Dónde se guarda el progreso

1. **En el móvil** (IndexedDB), siempre. Funciona sin conexión.
2. **En Upstash Redis**, cuando pones tu PIN en *Settings & sync*. Así el móvil y el PC comparten el progreso.
   Cada guía es una clave: `progress:gh200` y `progress:kcna`.

Si abres la app en GitHub Pages (sin la función de Vercel), funciona igual pero solo guarda en el dispositivo.

## Desplegar en Vercel (una vez)

1. Sube todos estos ficheros a tu repositorio, en la raíz.
2. En Vercel: **Add New → Project**, importa el repositorio.
   - Framework Preset: **Other**. No hay comando de build ni carpeta de salida.
3. **Storage**: conecta tu base de datos Upstash (`upstash-kv-aqua-notebook`) al proyecto.
   Vercel añade solo las variables `UPSTASH_REDIS_REST_URL` y `UPSTASH_REDIS_REST_TOKEN`
   (o `KV_REST_API_URL` y `KV_REST_API_TOKEN`; la función acepta las dos).
4. **Settings → Environment Variables**: añade `APP_PIN` con el PIN que quieras
   (mejor 6 cifras o más). Marca Production y Preview.
5. **Deployments → Redeploy** para que la función lea las variables nuevas.
6. Abre la app en el móvil, ve a **Settings & sync**, escribe el PIN y pulsa **Save**.
   Debe aparecer `synced hh:mm`. Haz lo mismo en el PC.
7. En el móvil: menú del navegador → **Añadir a pantalla de inicio**.

Mensajes de *Settings & sync*:

| Mensaje | Qué hacer |
| --- | --- |
| `local only` | No has puesto PIN: solo se guarda en este dispositivo |
| `wrong PIN` | El PIN no coincide con `APP_PIN` |
| `sync not configured in Vercel` | Faltan las variables de Upstash o `APP_PIN`, o no has hecho Redeploy |
| `no sync API on this site` | Estás en GitHub Pages, no en Vercel |
| `too many wrong PINs, wait 15 min` | 10 intentos fallidos desde la misma conexión: espera 15 minutos |

## Seguridad

- El token de Upstash y el PIN solo existen como variables de entorno en Vercel. No están en el código.
- Sin el PIN correcto la API no lee ni escribe nada.
- *Export progress* descarga una copia de todas las guías; *Import* la restaura.

## Añadir otra certificación

Copia `guides/kcna.js` como `guides/<nueva>.js`, cambia `id`, nombre, dominios y contenido,
y añade `<script src="guides/<nueva>.js"></script>` en `index.html` antes de `app.js`.

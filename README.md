# Study pocket

App para el móvil para preparar certificaciones, con un selector de guía arriba: **GH-200**, **KCNA** y **1Z0-808** (Java SE 8 Programmer I).
Cada guía tiene rondas de 2 minutos, tarjetas con ejemplos, arrastrar y soltar, simulador de examen
con cronómetro e historial de simulacros. **New questions** trae solo preguntas que no has visto y **Missed summary** lista las falladas con su respuesta. El progreso de cada guía se guarda por separado.

- `https://<tu-app>.vercel.app/#gh200` abre GH-200
- `https://<tu-app>.vercel.app/#kcna` abre KCNA
- `https://<tu-app>.vercel.app/#oca808` abre 1Z0-808

## Ficheros

| Fichero | Qué es |
| --- | --- |
| `index.html`, `app.js` | La app (el motor, igual para todas las guías) |
| `guides/gh200.js`, `guides/kcna.js`, `guides/oca808.js` | El contenido de cada guía: tarjetas, ejemplos, drag & drop, preguntas |
| `api/progress.js` | Función de Vercel que guarda el progreso en Upstash Redis |

## Dónde se guarda el progreso

1. **En el móvil** (IndexedDB), siempre. Funciona sin conexión.
2. **En Upstash Redis**, cuando pones tu PIN en *Settings & sync*. Así el móvil y el PC comparten el progreso.
   Cada guía es una clave: `progress:gh200`, `progress:kcna` y `progress:oca808`.

Vercel despliega solo cada vez que subes cambios a `main`.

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
| `too many wrong PINs, wait 15 min` | 10 intentos fallidos desde la misma conexión: espera 15 minutos |

## Seguridad

- El token de Upstash y el PIN solo existen como variables de entorno en Vercel. No están en el código.
- Sin el PIN correcto la API no lee ni escribe nada.
- *Export progress* descarga una copia de todas las guías; *Import* la restaura.

## Añadir otra certificación

Los simulacros reparten las preguntas según `weights` (el peso oficial de cada dominio). Si el examen no publica pesos,
quita `weights` y se reparten según cuántas preguntas tiene cada tema.

Copia `guides/kcna.js` como `guides/<nueva>.js`, cambia `id`, nombre, dominios y contenido,
y añade `<script src="guides/<nueva>.js"></script>` en `index.html` antes de `app.js`.

## Audio para el coche

`podcast/` tiene seis episodios de GH-200 con preguntas, pausa y respuesta, en español con los términos en inglés (`/podcast/feed.xml`) y en inglés (`/podcast/feed-en.xml`).
Los guiones son `podcast/src/gh200-es.txt` y `gh200-en.txt`; `pron-es.txt` indica cómo lee la voz española cada término inglés. `build.ps1` genera los MP3 en Windows con Piper y `ffmpeg`, y después `feeds.sh` escribe los feeds y la página.
Las voces inglesas solo permiten uso no comercial (CC BY-NC-SA 4.0).

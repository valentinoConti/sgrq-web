# Cuestionario SGRQ — versión web (PWA)

Port web del cuestionario SGRQ (la app de React Native vive en la raíz del repo y
sigue siendo la de iOS — **no se toca**). Esta carpeta es una app independiente
hecha con Vite + React, instalable como PWA y sin backend: los resultados se
guardan en `localStorage` del navegador (igual que AsyncStorage en la app nativa,
por dispositivo).

La fórmula de puntaje y todos los textos se portaron verbatim, así que los
resultados coinciden con la app de iOS.

## Desarrollo

```bash
cd web
npm install
npm run dev      # http://localhost:5173
```

## Build de producción

```bash
npm run build    # genera web/dist (estático)
npm run preview  # sirve el build localmente
```

## Deploy (Netlify o Vercel)

El repo ya trae `netlify.toml`. En Netlify/Vercel, conectá el repo y usá:

- **Base directory:** `web`
- **Build command:** `npm run build`
- **Publish directory:** `web/dist` (Netlify: `dist`, con base `web`)

Ambos detectan Vite automáticamente. Al terminar tenés una URL pública que podés
pasarle a los usuarios de Android; desde el navegador pueden usar
"Agregar a pantalla de inicio" para instalarla como app (funciona offline).

## Estructura

- `src/questions.js` — contenido del cuestionario + pesos (no modificar los valores).
- `src/scoring.js` — fórmula de puntaje, portada de `QuizFormFinish.js`.
- `src/storage.js` — persistencia en `localStorage`.
- `src/screens/` — pantallas (Home, Intro, Form1–4, Finish, Results).
- `src/components/` — controles reutilizables (radios, texto, botón).

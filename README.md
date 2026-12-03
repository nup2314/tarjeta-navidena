# 🎄 Tarjeta navideña pixel art

Tarjeta con nombre personalizado. Cada tarjeta se guarda en **Neon** (Postgres) y se comparte con un enlace tipo `/c/AbC12xY`.

## 1. Probar en Visual Studio Code
1. Instala [Node.js 18+](https://nodejs.org) y abre esta carpeta en VS Code (Archivo → Abrir carpeta).
2. Abre la terminal (Ctrl + ñ) y ejecuta: `npm install`
3. Copia `.env.example` a `.env` y pega tu cadena de Neon (paso 2).
4. Ejecuta: `npm run dev` y abre http://localhost:3000

> Sin `.env` la tarjeta funciona igual, pero no genera enlaces para compartir.

## 2. Crear la base de datos en Neon
1. Entra a https://neon.tech y crea un proyecto gratis.
2. En el panel pulsa **Connect** y copia la **connection string** (termina en `?sslmode=require`).
3. Pégala en `.env` como `DATABASE_URL=...`. La tabla `cards` se crea sola al iniciar.

## 3. Subir a GitHub
```bash
git init
git add .
git commit -m "Tarjeta navideña"
git branch -M main
git remote add origin https://github.com/TU_USUARIO/tarjeta-navidena.git
git push -u origin main
```

## 4. Publicar en Render
1. En https://render.com: **New → Web Service** y conecta tu repositorio.
2. Build Command: `npm install` · Start Command: `npm start`
3. En **Environment** agrega `DATABASE_URL` con la cadena de Neon.
4. **Create Web Service**. Al terminar te da una URL pública.

(También puedes usar **New → Blueprint** y Render leerá `render.yaml`.)
En el plan gratis, Render "duerme" la app tras un rato sin visitas; la primera carga puede tardar ~30 s.

## Cómo funciona
- Escribes un nombre → se guarda en Neon y la URL cambia a `/c/ID`.
- Pulsa **COPIAR ENLACE** y envíalo: quien lo abra verá la tarjeta ya con ese nombre.

## Música
Pon tu archivo en `public/musica.mp3` (mismo nombre). Suena en bucle al abrir la tarjeta y se apaga con el botón MÚSICA. Usa un MP3 liviano (menos de ~5 MB).

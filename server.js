require('dotenv').config();
const express = require('express');
const path = require('path');
const crypto = require('crypto');
const { Pool } = require('pg');

const app = express();
app.use(express.json({ limit: '10kb' }));

// Conexión a Neon (Postgres). Si no hay DATABASE_URL, la tarjeta funciona igual pero sin enlaces guardados.
const pool = process.env.DATABASE_URL
  ? new Pool({ connectionString: process.env.DATABASE_URL, ssl: { rejectUnauthorized: false } })
  : null;

async function initDb() {
  if (!pool) {
    console.warn('⚠️  Sin DATABASE_URL: no se guardarán tarjetas.');
    return;
  }
  await pool.query(`
    CREATE TABLE IF NOT EXISTS cards (
      id         TEXT PRIMARY KEY,
      name       TEXT NOT NULL,
      created_at TIMESTAMPTZ NOT NULL DEFAULT now()
    )
  `);
  console.log('✅ Base de datos lista (Neon)');
}

// Crear una tarjeta -> devuelve un id corto para compartir
app.post('/api/cards', async (req, res) => {
  if (!pool) return res.status(503).json({ error: 'Base de datos no configurada' });
  const name = String(req.body?.name || '').trim().slice(0, 20);
  if (!name) return res.status(400).json({ error: 'Nombre requerido' });
  try {
    const id = crypto.randomBytes(5).toString('base64url');
    await pool.query('INSERT INTO cards (id, name) VALUES ($1, $2)', [id, name]);
    res.status(201).json({ id, name });
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'No se pudo guardar' });
  }
});

// Leer una tarjeta por id
app.get('/api/cards/:id', async (req, res) => {
  if (!pool) return res.status(503).json({ error: 'Base de datos no configurada' });
  try {
    const { rows } = await pool.query('SELECT id, name FROM cards WHERE id = $1', [req.params.id]);
    if (!rows.length) return res.status(404).json({ error: 'No existe' });
    res.json(rows[0]);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Error al leer' });
  }
});

app.get('/healthz', (_req, res) => res.send('ok'));

app.use(express.static(path.join(__dirname, 'public')));
// Enlace compartido: /c/abc123 -> la misma página, que lee el id de la URL
app.get('/c/:id', (_req, res) => res.sendFile(path.join(__dirname, 'public', 'index.html')));

const PORT = process.env.PORT || 3000;
initDb()
  .catch((e) => console.error('Error iniciando la BD:', e.message))
  .finally(() => app.listen(PORT, () => console.log(`🎄 Tarjeta en http://localhost:${PORT}`)));

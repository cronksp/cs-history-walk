import express from 'express';
import cors from 'cors';
import fs from 'fs';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

const app = express();
const PORT = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());

// Load database
const dbPath = path.join(__dirname, 'db.json');
const getDb = () => {
  const data = fs.readFileSync(dbPath, 'utf8');
  return JSON.parse(data);
};

// Healthcheck
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'CS:LEGENDS Museum API', timestamp: new Date().toISOString() });
});

// GET all eras
app.get('/api/eras', (req, res) => {
  const db = getDb();
  res.json({ eras: db.eras });
});

// GET all exhibits
app.get('/api/exhibits', (req, res) => {
  const db = getDb();
  const { era } = req.query;
  if (era) {
    const filtered = db.exhibits.filter((e) => e.era === era);
    return res.json({ exhibits: filtered });
  }
  res.json({ exhibits: db.exhibits });
});

// GET single exhibit by id or star index
app.get('/api/exhibits/:id', (req, res) => {
  const db = getDb();
  const { id } = req.params;
  const exhibit = db.exhibits.find(
    (e) => e.id === id || String(e.starIndex) === id
  );

  if (!exhibit) {
    return res.status(404).json({ error: 'Exhibit not found' });
  }

  res.json({ exhibit });
});

// Search legends, players, and maps
app.get('/api/search', (req, res) => {
  const db = getDb();
  const query = (req.query.q || '').toString().toLowerCase();

  if (!query) {
    return res.json({ results: [] });
  }

  const results = db.exhibits.filter(
    (e) =>
      e.title.toLowerCase().includes(query) ||
      e.playerOrTeam.toLowerCase().includes(query) ||
      e.map.toLowerCase().includes(query) ||
      e.rosterWinner.players.some((p) =>
        p.nickname.toLowerCase().includes(query) ||
        p.realName.toLowerCase().includes(query)
      )
  );

  res.json({ count: results.length, results });
});

app.listen(PORT, () => {
  console.log(`[CS:LEGENDS API] Server running on http://localhost:${PORT}`);
});

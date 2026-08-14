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

const dbPath = path.join(__dirname, 'db.json');
const getDb = () => {
  const data = fs.readFileSync(dbPath, 'utf8');
  return JSON.parse(data);
};

// Healthcheck
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'CS Major Championship Archives API', timestamp: new Date().toISOString() });
});

// GET all eras
app.get('/api/eras', (req, res) => {
  const db = getDb();
  res.json({ eras: db.eras });
});

// GET all majors / exhibits
app.get('/api/majors', (req, res) => {
  const db = getDb();
  const { era } = req.query;
  if (era) {
    const filtered = db.majors.filter((m) => m.era === era);
    return res.json({ majors: filtered });
  }
  res.json({ majors: db.majors });
});

// Backward compatibility alias
app.get('/api/exhibits', (req, res) => {
  const db = getDb();
  res.json({ exhibits: db.majors });
});

// GET single major by id or star index
app.get('/api/majors/:id', (req, res) => {
  const db = getDb();
  const { id } = req.params;
  const major = db.majors.find(
    (m) => m.id === id || String(m.starIndex) === id || String(m.majorNumber) === id
  );

  if (!major) {
    return res.status(404).json({ error: 'Major Championship not found' });
  }

  res.json({ major });
});

app.listen(PORT, () => {
  console.log(`[CS:LEGENDS API] Server running on http://localhost:${PORT}`);
});

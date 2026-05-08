import express from 'express';
import cors from 'cors';
import dotenv from 'dotenv';
import configRoutes from './routes/configRoutes.js';
import votosRoutes from './routes/votosRoutes.js';
import chatRoutes from './routes/chatRoutes.js';

dotenv.config();

const app = express();
app.use(cors());
app.use(express.json({ limit: '1mb' }));

// Health check
app.get('/api/salud', (req, res) => {
  res.json({ ok: true, servicio: 'IA en Vivo - NOVA', timestamp: new Date().toISOString() });
});

app.use('/api/config', configRoutes);
app.use('/api/votos', votosRoutes);
app.use('/api/chat', chatRoutes);

// 404
app.use((req, res) => {
  res.status(404).json({ error: 'Ruta no encontrada' });
});

const PORT = process.env.PORT || 4000;
app.listen(PORT, () => {
  console.log(`\n╔════════════════════════════════════════════════╗`);
  console.log(`║   🤖  NOVA backend corriendo en puerto ${PORT}    ║`);
  console.log(`║   📡  http://localhost:${PORT}/api/salud           ║`);
  console.log(`╚════════════════════════════════════════════════╝\n`);
});

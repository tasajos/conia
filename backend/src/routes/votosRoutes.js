import { Router } from 'express';
import pool from '../config/database.js';

const router = Router();

const CATEGORIAS_VALIDAS = ['personalidad', 'nivel', 'objetivo', 'regla'];

// POST /api/votos -> registrar voto del estudiante
router.post('/', async (req, res) => {
  try {
    const { categoria, opcion, clienteId } = req.body;
    if (!CATEGORIAS_VALIDAS.includes(categoria)) {
      return res.status(400).json({ error: 'Categoría no válida' });
    }
    if (!opcion || !clienteId) {
      return res.status(400).json({ error: 'Faltan datos' });
    }

    // Upsert: un cliente solo puede tener un voto activo por categoría
    await pool.query(
      `INSERT INTO votos (categoria, opcion, cliente_id) VALUES (?, ?, ?)
       ON DUPLICATE KEY UPDATE opcion = VALUES(opcion), creado_en = CURRENT_TIMESTAMP`,
      [categoria, opcion, clienteId]
    );

    res.json({ ok: true, mensaje: '🗳️ Voto registrado' });
  } catch (err) {
    console.error('Error POST /votos', err);
    res.status(500).json({ error: 'Error al registrar voto' });
  }
});

// GET /api/votos/resumen -> conteo de votos por categoría/opción
router.get('/resumen', async (req, res) => {
  try {
    const [rows] = await pool.query(`
      SELECT categoria, opcion, COUNT(*) AS total
      FROM votos
      GROUP BY categoria, opcion
      ORDER BY categoria, total DESC
    `);

    const resumen = {};
    for (const row of rows) {
      if (!resumen[row.categoria]) resumen[row.categoria] = [];
      resumen[row.categoria].push({ opcion: row.opcion, total: row.total });
    }

    res.json(resumen);
  } catch (err) {
    console.error('Error GET /votos/resumen', err);
    res.status(500).json({ error: 'Error al obtener resumen' });
  }
});

// DELETE /api/votos -> reiniciar votos (solo desarrollador)
router.delete('/', async (req, res) => {
  try {
    await pool.query('DELETE FROM votos');
    res.json({ ok: true, mensaje: '🧹 Votos reiniciados' });
  } catch (err) {
    console.error('Error DELETE /votos', err);
    res.status(500).json({ error: 'Error al reiniciar votos' });
  }
});

export default router;

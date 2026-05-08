import { Router } from 'express';
import pool from '../config/database.js';
import { generarRespuesta } from '../controllers/iaEngine.js';

const router = Router();

// POST /api/chat -> enviar pregunta a NOVA con la config actual
router.post('/', async (req, res) => {
  try {
    const { pregunta, clienteId } = req.body;
    if (!pregunta || !clienteId) {
      return res.status(400).json({ error: 'Falta pregunta o clienteId' });
    }

    // Obtener configuración activa
    const [rows] = await pool.query('SELECT * FROM configuracion_ia ORDER BY id DESC LIMIT 1');
    const cfg = rows[0] || {
      personalidad: 'amigable',
      nivel: 'basico',
      objetivo: 'ayudar_estudiantes',
      reglas: '["explicar_paso_a_paso"]'
    };
    let reglas = cfg.reglas;
    if (typeof reglas === 'string') {
      try { reglas = JSON.parse(reglas); } catch { reglas = []; }
    }

    const respuesta = generarRespuesta(pregunta, {
      personalidad: cfg.personalidad,
      nivel: cfg.nivel,
      objetivo: cfg.objetivo,
      reglas: reglas || []
    });

    // Guardar interacción
    await pool.query(
      `INSERT INTO interacciones (cliente_id, pregunta, respuesta, personalidad, nivel, objetivo)
       VALUES (?, ?, ?, ?, ?, ?)`,
      [clienteId, pregunta, respuesta, cfg.personalidad, cfg.nivel, cfg.objetivo]
    );

    res.json({
      respuesta,
      configUsada: {
        personalidad: cfg.personalidad,
        nivel: cfg.nivel,
        objetivo: cfg.objetivo,
        reglas: reglas || []
      }
    });
  } catch (err) {
    console.error('Error POST /chat', err);
    res.status(500).json({ error: 'Error procesando pregunta' });
  }
});

// GET /api/chat/historial?clienteId=xxx -> historial reciente
router.get('/historial', async (req, res) => {
  try {
    const { clienteId } = req.query;
    if (!clienteId) return res.json([]);
    const [rows] = await pool.query(
      `SELECT pregunta, respuesta, personalidad, nivel, objetivo, creado_en
       FROM interacciones WHERE cliente_id = ? ORDER BY creado_en DESC LIMIT 20`,
      [clienteId]
    );
    res.json(rows.reverse());
  } catch (err) {
    console.error('Error GET /chat/historial', err);
    res.status(500).json({ error: 'Error al obtener historial' });
  }
});

export default router;

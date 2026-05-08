import { Router } from 'express';
import pool from '../config/database.js';
import { generarPromptSistema } from '../controllers/iaEngine.js';

const router = Router();

// GET /api/config -> última configuración activa
router.get('/', async (req, res) => {
  try {
    const [rows] = await pool.query(
      'SELECT * FROM configuracion_ia ORDER BY id DESC LIMIT 1'
    );
    if (rows.length === 0) {
      return res.json({
        personalidad: 'amigable',
        nivel: 'basico',
        objetivo: 'ayudar_estudiantes',
        reglas: ['explicar_paso_a_paso']
      });
    }
    const cfg = rows[0];
    let reglas = cfg.reglas;
    if (typeof reglas === 'string') {
      try { reglas = JSON.parse(reglas); } catch { reglas = []; }
    }
    res.json({
      id: cfg.id,
      personalidad: cfg.personalidad,
      nivel: cfg.nivel,
      objetivo: cfg.objetivo,
      reglas: reglas || [],
      actualizado_en: cfg.actualizado_en,
      promptSistema: generarPromptSistema({
        personalidad: cfg.personalidad,
        nivel: cfg.nivel,
        objetivo: cfg.objetivo,
        reglas: reglas || []
      })
    });
  } catch (err) {
    console.error('Error GET /config', err);
    res.status(500).json({ error: 'Error al obtener configuración' });
  }
});

// PUT /api/config -> aplicar nueva configuración (solo el desarrollador)
router.put('/', async (req, res) => {
  try {
    const { personalidad, nivel, objetivo, reglas } = req.body;

    const personalidadesValidas = ['amigable', 'seria', 'divertida', 'motivadora', 'cientifica'];
    const nivelesValidos = ['basico', 'intermedio', 'experto'];
    const objetivosValidos = ['ayudar_estudiantes', 'resolver_emergencias', 'consejos_vocacionales', 'ideas_innovadoras', 'detectar_problemas'];

    if (!personalidadesValidas.includes(personalidad)) {
      return res.status(400).json({ error: 'Personalidad no válida' });
    }
    if (!nivelesValidos.includes(nivel)) {
      return res.status(400).json({ error: 'Nivel no válido' });
    }
    if (!objetivosValidos.includes(objetivo)) {
      return res.status(400).json({ error: 'Objetivo no válido' });
    }

    const reglasArray = Array.isArray(reglas) ? reglas : [];

    await pool.query(
      `INSERT INTO configuracion_ia (personalidad, nivel, objetivo, reglas) VALUES (?, ?, ?, ?)`,
      [personalidad, nivel, objetivo, JSON.stringify(reglasArray)]
    );

    const [rows] = await pool.query('SELECT * FROM configuracion_ia ORDER BY id DESC LIMIT 1');
    const cfg = rows[0];
    let reglasOut = cfg.reglas;
    if (typeof reglasOut === 'string') {
      try { reglasOut = JSON.parse(reglasOut); } catch { reglasOut = []; }
    }

    res.json({
      mensaje: '✅ Configuración aplicada en vivo',
      config: {
        id: cfg.id,
        personalidad: cfg.personalidad,
        nivel: cfg.nivel,
        objetivo: cfg.objetivo,
        reglas: reglasOut || [],
        promptSistema: generarPromptSistema({
          personalidad: cfg.personalidad,
          nivel: cfg.nivel,
          objetivo: cfg.objetivo,
          reglas: reglasOut || []
        })
      }
    });
  } catch (err) {
    console.error('Error PUT /config', err);
    res.status(500).json({ error: 'Error al actualizar configuración' });
  }
});

export default router;

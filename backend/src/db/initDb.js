import mysql from 'mysql2/promise';
import dotenv from 'dotenv';
dotenv.config();

async function initDb() {
  const connection = await mysql.createConnection({
    host: process.env.DB_HOST || 'localhost',
    port: process.env.DB_PORT || 3306,
    user: process.env.DB_USER || 'root',
    password: process.env.DB_PASSWORD || ''
  });

  const dbName = process.env.DB_NAME || 'ia_en_vivo';
  console.log(`📦 Creando base de datos "${dbName}"...`);
  await connection.query(`CREATE DATABASE IF NOT EXISTS \`${dbName}\` CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci`);
  await connection.query(`USE \`${dbName}\``);

  console.log('🔧 Creando tabla configuracion_ia...');
  await connection.query(`
    CREATE TABLE IF NOT EXISTS configuracion_ia (
      id INT AUTO_INCREMENT PRIMARY KEY,
      personalidad VARCHAR(50) NOT NULL DEFAULT 'amigable',
      nivel VARCHAR(50) NOT NULL DEFAULT 'basico',
      objetivo VARCHAR(50) NOT NULL DEFAULT 'ayudar_estudiantes',
      reglas JSON NOT NULL,
      actualizado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  console.log('🗳️  Creando tabla votos...');
  await connection.query(`
    CREATE TABLE IF NOT EXISTS votos (
      id INT AUTO_INCREMENT PRIMARY KEY,
      categoria VARCHAR(50) NOT NULL,
      opcion VARCHAR(100) NOT NULL,
      cliente_id VARCHAR(100) NOT NULL,
      creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      UNIQUE KEY uniq_voto (categoria, cliente_id),
      INDEX idx_categoria (categoria)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  console.log('💬 Creando tabla interacciones...');
  await connection.query(`
    CREATE TABLE IF NOT EXISTS interacciones (
      id INT AUTO_INCREMENT PRIMARY KEY,
      cliente_id VARCHAR(100) NOT NULL,
      pregunta TEXT NOT NULL,
      respuesta TEXT NOT NULL,
      personalidad VARCHAR(50),
      nivel VARCHAR(50),
      objetivo VARCHAR(50),
      creado_en TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
      INDEX idx_cliente (cliente_id),
      INDEX idx_creado (creado_en)
    ) ENGINE=InnoDB DEFAULT CHARSET=utf8mb4 COLLATE=utf8mb4_unicode_ci
  `);

  // Insertar configuración inicial si no existe
  const [rows] = await connection.query('SELECT COUNT(*) as total FROM configuracion_ia');
  if (rows[0].total === 0) {
    console.log('🌱 Insertando configuración inicial de NOVA...');
    await connection.query(
      `INSERT INTO configuracion_ia (personalidad, nivel, objetivo, reglas) VALUES (?, ?, ?, ?)`,
      ['amigable', 'basico', 'ayudar_estudiantes', JSON.stringify(['explicar_paso_a_paso'])]
    );
  }

  console.log('✅ Base de datos inicializada correctamente.');
  await connection.end();
}

initDb().catch(err => {
  console.error('❌ Error inicializando base de datos:', err);
  process.exit(1);
});

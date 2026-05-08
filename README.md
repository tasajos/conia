# 🤖 NOVA · Construye una IA en vivo

Sistema interactivo donde los estudiantes participan, desde sus celulares, en la configuración de una IA llamada **NOVA**. El desarrollador presenta una IA base, los estudiantes votan personalidad, nivel, objetivo y reglas, y el desarrollador aplica los cambios en vivo. Después todos prueban cómo cambió el comportamiento de NOVA.

> 🎯 **Mensaje de la experiencia:** una IA no aparece mágicamente. Se diseña, se entrena, se configura y se mejora con decisiones humanas.

---

## 🧱 Tecnologías

| Capa     | Stack                                    |
|----------|-------------------------------------------|
| Frontend | React 18 + Vite + React Router            |
| Backend  | Node.js + Express                         |
| BD       | MySQL 8                                   |
| IA       | Motor de simulación local (sin API externa) |

---

## 📁 Estructura

```
ia-en-vivo/
├── backend/         # API Node + Express + MySQL
│   ├── src/
│   │   ├── config/        (conexión MySQL)
│   │   ├── controllers/   (motor de IA NOVA)
│   │   ├── routes/        (config, votos, chat)
│   │   ├── db/            (init de la base de datos)
│   │   └── index.js       (servidor)
│   └── package.json
└── frontend/        # React + Vite (mobile-first responsive)
    ├── src/
    │   ├── components/    (Header, Avatar)
    │   ├── pages/         (Inicio, Votar, Chat, Admin)
    │   ├── services/      (API + opciones)
    │   └── App.jsx
    └── package.json
```

---

## 🚀 Cómo ejecutarlo (paso a paso)

### 1. Requisitos previos

- **Node.js 18+** → https://nodejs.org
- **MySQL 8+** corriendo localmente (o XAMPP / WAMP / Laragon en Windows; MAMP o Homebrew en Mac)
- **npm** (viene con Node)

### 2. Configurar y arrancar el BACKEND

Abre una terminal:

```bash
cd backend
npm install
cp .env.example .env
```

Edita el archivo `.env` y pon tus credenciales de MySQL:

```env
PORT=4000
DB_HOST=localhost
DB_PORT=3306
DB_USER=root
DB_PASSWORD=tu_password
DB_NAME=ia_en_vivo
```

Inicializa la base de datos (crea la BD y todas las tablas):

```bash
npm run init-db
```

Arranca el servidor:

```bash
npm start
```

Verás en consola:

```
╔════════════════════════════════════════════════╗
║   🤖  NOVA backend corriendo en puerto 4000    ║
║   📡  http://localhost:4000/api/salud           ║
╚════════════════════════════════════════════════╝
```

### 3. Configurar y arrancar el FRONTEND

En **otra** terminal:

```bash
cd frontend
npm install
cp .env.example .env
npm run dev
```

Verás algo así:

```
  ➜  Local:   http://localhost:5173/
  ➜  Network: http://192.168.x.x:5173/   ← ESTA es la URL para los celulares
```

### 4. ¡A usarlo!

- **El desarrollador (tú)** abres el panel: `http://localhost:5173/admin`
- **Los estudiantes** entran desde sus celulares conectados a la misma red WiFi:
  - Para **votar** → `http://192.168.x.x:5173/votar` (sustituye por la IP que apareció en `Network`)
  - Para **chatear con NOVA** → `http://192.168.x.x:5173/chat`

> ⚠️ **Importante:** Si los estudiantes están en otra red, también debes ajustar `VITE_API_URL` en el `.env` del frontend con la IP del PC en la red local. Ejemplo: `VITE_API_URL=http://192.168.1.50:4000/api`

---

## 🎬 Guion sugerido para la presentación

### 1️⃣ Presenta a NOVA (2 min)
Abre `/` o `/chat` en una pantalla grande. Escribe: *"Hola"* y *"¿Quién eres?"*.
NOVA responde en modo **amigable / básico** (la configuración inicial).

### 2️⃣ Los estudiantes votan (5 min)
Comparte la URL de `/votar`. Que cada estudiante vote en su celular:
- 🎭 **Personalidad** (5 opciones)
- 📊 **Nivel** (3 opciones)
- 🎯 **Objetivo** (5 opciones)
- 📜 **Reglas** (puede elegir varias)

### 3️⃣ Tú aplicas los cambios (1 min)
Abre `/admin` en tu pantalla:
- Ves los votos en vivo (barras de porcentaje)
- Pulsa **🏆 Cargar ganadores** → se completa el borrador
- Pulsa **🚀 APLICAR CAMBIOS A NOVA**

### 4️⃣ Vuelven a interactuar (5 min)
Los estudiantes entran a `/chat` y prueban con la **misma pregunta**. NOVA responde **muy diferente**.

> 💡 Repite el ciclo 2 o 3 veces con configuraciones extremas (ej.: divertida + experta + ideas innovadoras + estilo mentor) para mostrar cómo cambia la "personalidad" de la IA.

---

## 🎨 Vistas del proyecto

| Ruta       | Quién la usa        | Para qué                                                  |
|------------|---------------------|-----------------------------------------------------------|
| `/`        | Todos               | Presentación de NOVA y estado actual                      |
| `/votar`   | Estudiantes         | Votar parámetros desde el celular                         |
| `/chat`    | Estudiantes         | Hacer preguntas a NOVA y ver cómo responde                |
| `/admin`   | Desarrollador (tú)  | Ver votos en vivo, aplicar cambios, ver el prompt sistema |

---

## 🧠 ¿Cómo funciona la "IA" NOVA?

NOVA **no llama a una API de IA externa**. Es un motor de simulación local construido en Node (`backend/src/controllers/iaEngine.js`) que:

1. Detecta el tema de la pregunta por palabras clave
2. Construye una respuesta combinando:
   - Saludo según **personalidad**
   - Cuerpo temático
   - Enfoque según **objetivo**
   - Estructura según **reglas activas** (paso a paso, ejemplos, etc.)
   - Profundidad según **nivel**
   - Cierre con tono propio

Así demuestras pedagógicamente que **una IA es la suma de decisiones humanas**, no magia.

> ¿Quieres conectar una IA real (Claude, GPT, Gemini)? Solo reemplaza la función `generarRespuesta()` por una llamada a tu API preferida. La estructura ya está lista para recibir esos parámetros.

---

## 🔌 Endpoints de la API

```
GET    /api/salud                  → health check
GET    /api/config                 → config actual de NOVA
PUT    /api/config                 → aplicar nueva config (admin)

POST   /api/votos                  → registrar voto
GET    /api/votos/resumen          → conteo de votos
DELETE /api/votos                  → reiniciar votos

POST   /api/chat                   → preguntar a NOVA
GET    /api/chat/historial         → historial del cliente
```

---

## 🛠️ Solución de problemas

- **"Cannot connect to MySQL"** → revisa `.env` del backend, usuario y contraseña.
- **"CORS error"** → asegúrate de tener el backend corriendo en el puerto 4000.
- **Los celulares no cargan** → verifica que estén en la misma red WiFi y que el firewall del PC no bloquee los puertos 5173 y 4000.
- **`VITE_API_URL` no se aplica** → reinicia `npm run dev` después de modificar `.env`.

---

## 📜 Licencia

Libre para uso educativo. Adáptalo a tu colegio o materia.

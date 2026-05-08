// URL del backend. Cambia VITE_API_URL en .env si tu backend corre en otro host.
const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:4000/api';

// Identificador único por dispositivo (persistente en localStorage)
export function getClienteId() {
  let id = localStorage.getItem('nova_cliente_id');
  if (!id) {
    id = 'estudiante_' + Math.random().toString(36).slice(2, 10) + Date.now().toString(36);
    localStorage.setItem('nova_cliente_id', id);
  }
  return id;
}

async function pedir(ruta, opciones = {}) {
  const res = await fetch(`${API_URL}${ruta}`, {
    headers: { 'Content-Type': 'application/json' },
    ...opciones
  });
  if (!res.ok) {
    const err = await res.json().catch(() => ({ error: 'Error de red' }));
    throw new Error(err.error || 'Error de red');
  }
  return res.json();
}

export const api = {
  // Configuración
  obtenerConfig: () => pedir('/config'),
  aplicarConfig: (config) => pedir('/config', {
    method: 'PUT',
    body: JSON.stringify(config)
  }),

  // Votos
  votar: (categoria, opcion) => pedir('/votos', {
    method: 'POST',
    body: JSON.stringify({ categoria, opcion, clienteId: getClienteId() })
  }),
  resumenVotos: () => pedir('/votos/resumen'),
  reiniciarVotos: () => pedir('/votos', { method: 'DELETE' }),

  // Chat
  preguntar: (pregunta) => pedir('/chat', {
    method: 'POST',
    body: JSON.stringify({ pregunta, clienteId: getClienteId() })
  }),
  historial: () => pedir(`/chat/historial?clienteId=${getClienteId()}`)
};

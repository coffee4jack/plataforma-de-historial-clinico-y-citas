import AsyncStorage from '@react-native-async-storage/async-storage';
import expedienteLocal from './expediente.json';

// ÚNICA capa de datos. Hoy: archivo local expediente.json + AsyncStorage.
// Mañana: cada función hará fetch() a la API (Django). El JSON ya tiene la forma de la respuesta.
let uid = 'anon';
export const setUser = (id) => { uid = id; };
const key = (k) => `${uid}:${k}`;
const read = async (k, d) => JSON.parse((await AsyncStorage.getItem(key(k))) ?? 'null') ?? d;
const write = (k, v) => AsyncStorage.setItem(key(k), JSON.stringify(v));
const porFecha = (a, b) => (b.fecha + b.hora).localeCompare(a.fecha + a.hora);

export const api = {
  login: async ({ identidad, rol }) => ({ identidad, rol, nombre: rol === 'medico' ? 'Dr. de prueba' : expedienteLocal.paciente.nombre }),
  getExpediente: async () => expedienteLocal, // TODO: GET /api/pacientes/me/expediente
  listCitas: async () => [...(await read('citas', [])), ...expedienteLocal.citas].sort(porFecha), // TODO: GET /api/citas
  addCita: async (cita) => write('citas', [cita, ...(await read('citas', []))]), // TODO: POST /api/citas
  getPasos: () => read('pasos', {}), // TODO: GET /api/actividad/pasos
  setPasosDia: async (fecha, n) => write('pasos', { ...(await read('pasos', {})), [fecha]: n }), // TODO: PUT /api/actividad/pasos/{fecha}
  listDocs: () => read('docs', []),
  saveDoc: async (d) => {
    const n = { id: Date.now().toString(), creado: new Date().toISOString(), ...d };
    await write('docs', [n, ...(await read('docs', []))]);
    return n;
  },
  deleteDoc: async (id) => write('docs', (await read('docs', [])).filter((d) => d.id !== id)),
};

import AsyncStorage from '@react-native-async-storage/async-storage';
import { consultas, interconsultas } from './mock';
// Única capa de datos. Hoy: AsyncStorage local. Mañana: reemplazar el interior por fetch() a la API (Django).
let uid = 'anon';
export const setUser = (id) => { uid = id; };
const key = (k) => `${uid}:${k}`;
const read = async (k, d) => JSON.parse((await AsyncStorage.getItem(key(k))) ?? 'null') ?? d;
const write = (k, v) => AsyncStorage.setItem(key(k), JSON.stringify(v));

export const api = {
  login: async ({ identidad, rol }) => ({ identidad, rol, nombre: rol === 'medico' ? 'Dr. de prueba' : 'Paciente de prueba' }),
  getExpediente: async () => ({ consultas, interconsultas }), // TODO: GET /api/pacientes/me/expediente
  listCitas: () => read('citas', []),
  addCita: async (c) => write('citas', [c, ...(await read('citas', []))]),
  listDocs: () => read('docs', []),
  saveDoc: async (d) => {
    const n = { id: Date.now().toString(), creado: new Date().toISOString(), ...d };
    await write('docs', [n, ...(await read('docs', []))]);
    return n;
  },
  deleteDoc: async (id) => write('docs', (await read('docs', [])).filter((d) => d.id !== id)),
};

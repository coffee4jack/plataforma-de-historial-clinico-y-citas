import AsyncStorage from '@react-native-async-storage/async-storage';
import expedienteLocal from './expediente.json';

// ÚNICA capa de datos. Hoy: archivo local expediente.json + AsyncStorage (solo datos ficticios).
// Mañana: cada función hará fetch() a la API (Django). El JSON ya tiene la forma de la respuesta.
let uid = 'anon';
export const setUser = (id) => { uid = id; };
const key = (k) => `${uid}:${k}`;
const read = async (k, d) => JSON.parse((await AsyncStorage.getItem(key(k))) ?? 'null') ?? d;
const write = (k, v) => AsyncStorage.setItem(key(k), JSON.stringify(v));
const global = async (k, d) => JSON.parse((await AsyncStorage.getItem(k)) ?? 'null') ?? d;
const porFecha = (a, b) => (b.fecha + (b.hora ?? '')).localeCompare(a.fecha + (a.hora ?? ''));
export const nuevoId = (p) => `${p}-${Date.now().toString(36)}${Math.random().toString(36).slice(2, 6)}`;
export const AJUSTES = { metaPasos: 6000, notifMedicamentos: true, notifCitas: true, notifActividad: false };

export const api = {
  // --- Cuenta y sesión (demostración: no valida contraseñas) ---
  onboardingVisto: () => global('onboarding', false),
  marcarOnboarding: () => AsyncStorage.setItem('onboarding', 'true'),
  login: async ({ identidad, rol }) => {
    const cuentas = await global('cuentas', []);
    const c = cuentas.find((x) => x.identidad === identidad);
    if (c) return { ...c, rol };
    const medico = rol === 'medico';
    return { id: medico ? 'med-0001' : 'pac-0001', identidad, rol, nombre: medico ? 'Dr. de prueba' : expedienteLocal.paciente.nombre }; // TODO: POST /api/auth/login
  },
  register: async (datos) => {
    const cuenta = { id: nuevoId('pac'), rol: 'paciente', identidad: datos.identidad, nombre: datos.nombre };
    await AsyncStorage.setItem('cuentas', JSON.stringify([cuenta, ...(await global('cuentas', []))]));
    uid = cuenta.id;
    await write('perfil', { nombre: datos.nombre, identidad: datos.identidad, nacimiento: datos.nacimiento, sexo: datos.sexo, telefono: datos.telefono, correo: datos.correo }); // La contraseña nunca se guarda.
    return cuenta; // TODO: POST /api/auth/registro
  },

  // --- Expediente (archivo local + cambios del usuario) ---
  getExpediente: async () => {
    const [perfil, medidas, consent] = await Promise.all([read('perfil', {}), read('medidas', []), read('consentimientos', {})]);
    const base = expedienteLocal.paciente;
    return {
      ...expedienteLocal,
      paciente: { ...base, ...perfil, contactoEmergencia: { ...base.contactoEmergencia, ...(perfil.contactoEmergencia ?? {}) } },
      medidas: [...medidas, ...expedienteLocal.medidas].sort(porFecha),
      consentimientos: expedienteLocal.consentimientos.map((x) => ({ ...x, acceso: consent[x.id] ?? x.acceso })),
    }; // TODO: GET /api/pacientes/me/expediente
  },
  setPerfil: async (patch) => write('perfil', { ...(await read('perfil', {})), ...patch }), // TODO: PATCH /api/pacientes/me
  setConsentimiento: async (id, acceso) => write('consentimientos', { ...(await read('consentimientos', {})), [id]: acceso }), // TODO: PUT /api/consentimientos/{id}
  addMedida: async (m) => write('medidas', [{ id: nuevoId('med'), origen: 'paciente', ...m }, ...(await read('medidas', []))]), // TODO: POST /api/medidas

  // --- Citas ---
  listCitas: async () => [...(await read('citas', [])), ...expedienteLocal.citas].sort(porFecha), // TODO: GET /api/citas
  addCita: async (cita) => write('citas', [cita, ...(await read('citas', []))]), // TODO: POST /api/citas

  // --- Documentos escaneados (la imagen vive en el almacenamiento privado de la app) ---
  listDocs: () => read('docs', []),
  saveDoc: async (d) => {
    const n = { id: nuevoId('doc'), creado: new Date().toISOString(), ...d };
    await write('docs', [n, ...(await read('docs', []))]);
    return n; // TODO: POST /api/documentos (subida cifrada)
  },
  updateDoc: async (id, patch) => write('docs', (await read('docs', [])).map((d) => (d.id === id ? { ...d, ...patch } : d))),
  deleteDoc: async (id) => write('docs', (await read('docs', [])).filter((d) => d.id !== id)),

  // --- Salud diaria ---
  getPasos: () => read('pasos', {}), // TODO: GET /api/actividad/pasos
  setPasosDia: async (fecha, n) => write('pasos', { ...(await read('pasos', {})), [fecha]: n }),
  getTomas: () => read('tomas', {}),
  setToma: async (clave, valor) => write('tomas', { ...(await read('tomas', {})), [clave]: valor }),
  listComidas: () => read('comidas', []),
  addComida: async (c) => write('comidas', [{ id: nuevoId('com'), ...c }, ...(await read('comidas', []))]), // TODO: POST /api/comidas
  deleteComida: async (id) => write('comidas', (await read('comidas', [])).filter((c) => c.id !== id)),

  // --- Ajustes ---
  getAjustes: async () => ({ ...AJUSTES, ...(await read('ajustes', {})) }),
  setAjustes: async (patch) => write('ajustes', { ...(await read('ajustes', {})), ...patch }),

  // --- Personal de salud ---
  listConsultasMedico: async (pacienteId) => (await read('consultasMedico', [])).filter((c) => c.pacienteId === pacienteId),
  addConsultaMedico: async (c) => write('consultasMedico', [{ id: nuevoId('con'), ...c }, ...(await read('consultasMedico', []))]), // TODO: POST /api/consultas

  // --- Privacidad ---
  limpiarLocal: async () => {
    const ks = (await AsyncStorage.getAllKeys()).filter((k) => k.startsWith(`${uid}:`));
    await AsyncStorage.multiRemove(ks);
    await AsyncStorage.setItem('cuentas', JSON.stringify((await global('cuentas', [])).filter((c) => c.id !== uid)));
  },
};

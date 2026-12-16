import * as ImagePicker from 'expo-image-picker';

// OCR real (ML Kit) solo existe en un build de desarrollo. En Expo Go se usa texto simulado.
let MLKit = null;
try { MLKit = require('@react-native-ml-kit/text-recognition').default; } catch {}

const MUESTRA = 'Receta médica\nAcetaminofén 500 mg tomar cada 8 horas por 3 días\nIbuprofeno 400 mg cada 12 horas por 5 días';

// Extrae tipo, título y medicamentos del texto. Se puede sustituir luego por un endpoint del backend.
export function analizar(texto) {
  const recordatorios = [...texto.matchAll(/([A-Za-zÁÉÍÓÚáéíóúñ]+)\s+(\d+\s?(?:mg|ml|g))[^\n]*?cada\s+(\d+)\s+horas?(?:\s+por\s+(\d+)\s+d[ií]as?)?/gi)]
    .map((m) => ({ medicamento: m[1], dosis: m[2], cadaHoras: +m[3], dias: m[4] ? +m[4] : null }));
  const tipo = recordatorios.length || /receta/i.test(texto) ? 'receta' : /laboratorio|hemograma|resultado/i.test(texto) ? 'laboratorio' : 'documento';
  const primera = texto.split('\n').find((l) => l.trim()) ?? 'Documento';
  const titulo = tipo === 'receta' && recordatorios.length ? `Receta: ${recordatorios.map((r) => r.medicamento).join(', ')}` : primera.trim().slice(0, 50);
  return { tipo, titulo, recordatorios };
}

export async function escanear(fuente = 'camara') {
  const permiso = fuente === 'camara' ? await ImagePicker.requestCameraPermissionsAsync() : await ImagePicker.requestMediaLibraryPermissionsAsync();
  if (!permiso.granted) throw new Error('Permiso denegado');
  const opts = { quality: 0.8 };
  const r = fuente === 'camara' ? await ImagePicker.launchCameraAsync(opts) : await ImagePicker.launchImageLibraryAsync(opts);
  if (r.canceled) return null;
  const uri = r.assets[0].uri;
  const texto = MLKit ? (await MLKit.recognize(uri)).text : MUESTRA;
  return { uri, texto, simulado: !MLKit, ...analizar(texto) };
}

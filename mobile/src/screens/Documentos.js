import { useEffect, useState } from 'react';
import { View, Image, Alert, ActivityIndicator } from 'react-native';
import { useTema } from '../theme';
import { Enter, Tap } from '../ui/Motion';
import { Pantalla, T, Tarjeta, Boton, Campo, Vacio } from '../ui/kit';
import { api } from '../data/repo';
import { escanear } from '../services/ocr';
import { programarRecordatorios } from '../services/notify';

// Pantalla compartida por pacientes y personal de salud.
export default function Documentos() {
  const { c } = useTema();
  const [docs, setDocs] = useState([]);
  const [b, setB] = useState(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => { api.listDocs().then(setDocs); }, []);

  const scan = async (fuente) => {
    setBusy(true);
    try { const r = await escanear(fuente); if (r) setB(r); } catch (err) { Alert.alert('No se pudo escanear', String(err.message ?? err)); }
    setBusy(false);
  };
  const guardar = async () => {
    const n = await api.saveDoc({ titulo: b.titulo, tipo: b.tipo, texto: b.texto, uri: b.uri, recordatorios: b.recordatorios });
    const k = await programarRecordatorios(b.recordatorios);
    setDocs([n, ...docs]); setB(null);
    if (k) Alert.alert('Recordatorios activados', `${k} medicamento(s) programados.`);
  };
  const borrar = async (id) => { await api.deleteDoc(id); setDocs(docs.filter((d) => d.id !== id)); };

  return (
    <Pantalla>
      <Enter>
        <View style={{ flexDirection: 'row', gap: 10 }}>
          <Boton onPress={() => scan('camara')} style={{ flex: 1 }}>Escanear</Boton>
          <Boton suave onPress={() => scan('galeria')}>Galería</Boton>
        </View>
      </Enter>
      {busy && <ActivityIndicator color={c.accent} style={{ margin: 16 }} />}

      {b && (
        <Tarjeta i={1}>
          <Image source={{ uri: b.uri }} style={{ width: '100%', height: 160, borderRadius: 12, marginBottom: 10 }} />
          {b.simulado && <T v="mute" style={{ marginBottom: 8 }}>OCR simulado (Expo Go). Con un build de desarrollo se lee el texto real.</T>}
          <T v="etq">TÍTULO</T>
          <Campo value={b.titulo} onChangeText={(t) => setB({ ...b, titulo: t })} style={{ marginTop: 6 }} />
          <T v="etq">TIPO: {b.tipo.toUpperCase()}</T>
          {b.recordatorios.map((r) => <T key={r.medicamento} style={{ fontWeight: '600', marginTop: 4 }}>{r.medicamento} {r.dosis} · cada {r.cadaHoras} h{r.dias ? ` · ${r.dias} días` : ''}</T>)}
          <View style={{ flexDirection: 'row', gap: 10, marginTop: 14 }}>
            <Boton onPress={guardar} style={{ flex: 1 }}>Guardar</Boton>
            <Boton suave onPress={() => setB(null)}>Descartar</Boton>
          </View>
        </Tarjeta>
      )}

      {docs.length === 0 && !b && <Vacio>Aún no hay documentos. Escanea una receta o un resultado.</Vacio>}
      {docs.map((d, i) => (
        <Tarjeta key={d.id} i={i} style={{ flexDirection: 'row', alignItems: 'center' }}>
          <View style={{ flex: 1 }}>
            <T v="h3">{d.titulo}</T>
            <T v="mute">{d.tipo} · {d.creado.slice(0, 10)}</T>
          </View>
          <Tap onPress={() => borrar(d.id)}><T style={{ color: c.alert, fontWeight: '600' }}>Borrar</T></Tap>
        </Tarjeta>
      ))}
    </Pantalla>
  );
}

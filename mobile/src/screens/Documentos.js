import { useEffect, useState } from 'react';
import { ScrollView, View, Text, TextInput, Image, Alert, ActivityIndicator, StyleSheet } from 'react-native';
import { c } from '../theme';
import { Enter, Tap } from '../ui/Motion';
import { api } from '../data/repo';
import { escanear } from '../services/ocr';
import { programarRecordatorios } from '../services/notify';

// Pantalla compartida por pacientes y personal de salud.
export default function Documentos() {
  const [docs, setDocs] = useState([]);
  const [b, setB] = useState(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => { api.listDocs().then(setDocs); }, []);

  const scan = async (fuente) => {
    setBusy(true);
    try { const r = await escanear(fuente); if (r) setB(r); } catch (e) { Alert.alert('No se pudo escanear', String(e.message ?? e)); }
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
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Enter style={s.fila}>
        <Tap style={[s.btn, { flex: 1 }]} onPress={() => scan('camara')}><Text style={s.btnTxt}>Escanear</Text></Tap>
        <Tap style={[s.btn, s.sec]} onPress={() => scan('galeria')}><Text style={[s.btnTxt, { color: c.jade }]}>Galería</Text></Tap>
      </Enter>
      {busy && <ActivityIndicator color={c.jade} style={{ margin: 16 }} />}

      {b && (
        <Enter style={s.card}>
          <Image source={{ uri: b.uri }} style={s.img} />
          {b.simulado && <Text style={s.aviso}>OCR simulado (Expo Go). Con un build de desarrollo se lee el texto real.</Text>}
          <Text style={s.lbl}>Título</Text>
          <TextInput style={s.input} value={b.titulo} onChangeText={(t) => setB({ ...b, titulo: t })} />
          <Text style={s.lbl}>Tipo: {b.tipo}</Text>
          {b.recordatorios.map((r, i) => (
            <Text key={i} style={s.med}>{r.medicamento} {r.dosis} · cada {r.cadaHoras} h{r.dias ? ` · ${r.dias} días` : ''}</Text>
          ))}
          <View style={s.fila}>
            <Tap style={[s.btn, { flex: 1 }]} onPress={guardar}><Text style={s.btnTxt}>Guardar</Text></Tap>
            <Tap style={[s.btn, s.sec]} onPress={() => setB(null)}><Text style={[s.btnTxt, { color: c.jade }]}>Descartar</Text></Tap>
          </View>
        </Enter>
      )}

      {docs.length === 0 && !b && <Enter i={1}><Text style={{ color: c.mute, marginTop: 20 }}>Aún no tienes documentos. Escanea una receta o un resultado.</Text></Enter>}
      {docs.map((d, i) => (
        <Enter key={d.id} i={i} style={s.item}>
          <View style={{ flex: 1 }}>
            <Text style={s.tit}>{d.titulo}</Text>
            <Text style={{ color: c.mute }}>{d.tipo} · {d.creado.slice(0, 10)}</Text>
          </View>
          <Tap onPress={() => borrar(d.id)}><Text style={{ color: c.alert, fontWeight: '600' }}>Borrar</Text></Tap>
        </Enter>
      ))}
    </ScrollView>
  );
}
const s = StyleSheet.create({
  fila: { flexDirection: 'row', gap: 10, marginTop: 4 },
  btn: { backgroundColor: c.jade, padding: 14, borderRadius: 14, alignItems: 'center', paddingHorizontal: 20 }, btnTxt: { color: c.white, fontWeight: '700' },
  sec: { backgroundColor: c.mist },
  card: { backgroundColor: c.glass, borderRadius: 14, padding: 14, marginTop: 14 },
  img: { width: '100%', height: 160, borderRadius: 10, marginBottom: 10 },
  aviso: { color: c.mute, fontSize: 12, marginBottom: 8 }, lbl: { color: c.mute, marginTop: 6, marginBottom: 4 },
  input: { backgroundColor: c.white, borderWidth: 1, borderColor: c.line, borderRadius: 10, padding: 10, color: c.ink },
  med: { color: c.ink, fontWeight: '600', marginTop: 4 },
  item: { flexDirection: 'row', alignItems: 'center', backgroundColor: c.glass, borderRadius: 14, padding: 14, marginTop: 10 }, tit: { fontWeight: '700', color: c.ink },
});

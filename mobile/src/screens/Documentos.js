import { useEffect, useState } from 'react';
import { View, Image, Alert, ScrollView } from 'react-native';
import { useIsFocused } from '@react-navigation/native';
import { useTema } from '../theme';
import { Enter, Tap } from '../ui/Motion';
import { T, Tarjeta, Boton, Campo, Vacio } from '../ui/kit';
import BotonEscanear from '../ui/BotonEscanear';
import { api } from '../data/repo';
import { escanear } from '../services/ocr';
import { programarRecordatorios } from '../services/notify';
import { borrarImagen, guardarImagen } from '../services/docs';

// Pantalla compartida por pacientes y personal de salud.
export default function Documentos({ navigation }) {
  const { c } = useTema();
  const isFocused = useIsFocused();
  const [docs, setDocs] = useState([]);
  const [b, setB] = useState(null);
  const [busy, setBusy] = useState(false);
  useEffect(() => { api.listDocs().then(setDocs); }, []);

  const scan = async (fuente) => {
    setBusy(true);
    try { const r = await escanear(fuente); if (r) setB(r); } catch (err) { Alert.alert('No se pudo escanear', String(err.message ?? err)); } finally { setBusy(false); }
  };
  // La imagen se guarda de forma permanente en el almacenamiento privado de la app solo al pulsar Guardar.
  const guardar = async () => {
    try {
      const img = await guardarImagen(b.uri, b.ancho);
      const n = await api.saveDoc({ titulo: b.titulo.trim() || 'Documento', tipo: b.tipo, texto: b.texto, uri: img.uri, ancho: img.ancho, alto: img.alto, recordatorios: b.recordatorios });
      const k = await programarRecordatorios(b.recordatorios);
      setDocs([n, ...docs]); setB(null);
      if (k) Alert.alert('Recordatorios activados', `${k} medicamento(s) programados.`);
    } catch (err) {
      Alert.alert('No se pudo guardar', String(err.message ?? err));
    }
  };
  const borrar = (d) => Alert.alert('Eliminar documento', `¿Borrar "${d.titulo}" de este teléfono?`, [
    { text: 'Cancelar', style: 'cancel' },
    { text: 'Eliminar', style: 'destructive', onPress: async () => { borrarImagen(d.uri); await api.deleteDoc(d.id); setDocs(docs.filter((x) => x.id !== d.id)); } },
  ]);

  return (
    <View style={{ flex: 1 }}>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 16 }} showsVerticalScrollIndicator={false}>
        <Enter><T v="h1">Documentos</T></Enter>
        <Enter i={1}><T v="mute">Digitaliza tus recetas y resultados de forma sencilla.</T></Enter>
        <Enter>
          <View style={{ flexDirection: 'row', gap: 10 }}>
            <Boton suave onPress={() => scan('galeria')} style={{ flex: 1, marginTop: 10 }}>Elegir de galería</Boton>
          </View>
        </Enter>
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
          <Tarjeta key={d.id} i={i} onPress={() => navigation.navigate('VerDocumento', { id: d.id })} style={{ flexDirection: 'row', alignItems: 'center' }}>
            {d.uri ? <Image source={{ uri: d.uri }} accessibilityLabel={`Miniatura de ${d.titulo}`} style={{ width: 52, height: 64, borderRadius: 10, marginRight: 12, backgroundColor: 'rgba(255,255,255,0.1)' }} /> : null}
            <View style={{ flex: 1 }}>
              <T v="h3">{d.titulo}</T>
              <T v="mute">{d.tipo} · {d.creado.slice(0, 10)}</T>
            </View>
            <Tap onPress={() => borrar(d)} accessibilityRole="button"><T style={{ color: c.alert, fontWeight: '600' }}>Borrar</T></Tap>
          </Tarjeta>
        ))}
      </ScrollView>
      <View style={{ paddingHorizontal: 20, paddingTop: 8, paddingBottom: 12, backgroundColor: c.bg }}>
        <BotonEscanear key={isFocused ? 'focused' : 'blurred'} onPress={() => scan('camara')} busy={busy} />
      </View>
    </View>
  );
}

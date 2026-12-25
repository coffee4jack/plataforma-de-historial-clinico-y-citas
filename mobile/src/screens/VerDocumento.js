import { useEffect, useState } from 'react';
import { Alert, Image, View } from 'react-native';
import { Enter } from '../ui/Motion';
import { Pantalla, T, Tarjeta, Boton, Campo, Insignia, Vacio } from '../ui/kit';
import { api } from '../data/repo';
import { borrarImagen } from '../services/docs';
import { larga } from '../utils/fechas';

export default function VerDocumento({ route, navigation }) {
  const [doc, setDoc] = useState(undefined);
  const [titulo, setTitulo] = useState('');
  useEffect(() => { api.listDocs().then((l) => { const d = l.find((x) => x.id === route.params.id) ?? null; setDoc(d); setTitulo(d?.titulo ?? ''); }); }, [route.params.id]);
  if (doc === undefined) return null;
  if (doc === null) return <Pantalla><Vacio>No se encontró el documento.</Vacio></Pantalla>;

  const guardar = async () => {
    if (!titulo.trim()) return Alert.alert('Falta el título', 'Escribe un título para el documento.');
    await api.updateDoc(doc.id, { titulo: titulo.trim() });
    Alert.alert('Título guardado');
  };
  const eliminar = () => Alert.alert('Eliminar documento', 'Se borrará la imagen de este teléfono.', [
    { text: 'Cancelar', style: 'cancel' },
    { text: 'Eliminar', style: 'destructive', onPress: async () => { borrarImagen(doc.uri); await api.deleteDoc(doc.id); navigation.goBack(); } },
  ]);

  return (
    <Pantalla>
      <Enter>
        <Image source={{ uri: doc.uri }} resizeMode="contain" accessibilityLabel={`Imagen de ${doc.titulo}`} style={{ width: '100%', aspectRatio: doc.ancho && doc.alto ? doc.ancho / doc.alto : 0.75, borderRadius: 16, backgroundColor: '#F5F5F7' }} />
      </Enter>
      <Enter i={1}><T v="mute" style={{ marginTop: 10 }}>{doc.tipo} · {larga(doc.creado.slice(0, 10))}</T></Enter>
      <Enter i={2}>
        <T v="etq" style={{ marginTop: 14, marginBottom: 6 }}>TÍTULO</T>
        <Campo value={titulo} onChangeText={setTitulo} />
        <Boton suave onPress={guardar}>Guardar título</Boton>
      </Enter>
      {doc.recordatorios?.length > 0 && (
        <Tarjeta i={3}>
          <T v="h3">Medicamentos detectados</T>
          {doc.recordatorios.map((r) => <T key={r.medicamento} style={{ marginTop: 6 }}>{r.medicamento} {r.dosis} · cada {r.cadaHoras} h{r.dias ? ` · ${r.dias} días` : ''}</T>)}
        </Tarjeta>
      )}
      {!!doc.texto && (
        <Tarjeta i={4}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}><T v="h3">Texto leído</T><Insignia tono="accent">OCR</Insignia></View>
          <T selectable style={{ marginTop: 8 }}>{doc.texto}</T>
        </Tarjeta>
      )}
      <Enter i={5}><Boton suave onPress={eliminar} style={{ marginTop: 20, backgroundColor: '#FFE5E5' }}>Eliminar documento</Boton></Enter>
    </Pantalla>
  );
}

import { useCallback, useState } from 'react';
import { Alert, Image, View } from 'react-native';
import * as ImagePicker from 'expo-image-picker';
import { useFocusEffect } from '@react-navigation/native';
import { useTema } from '../../theme';
import { Enter, Tap } from '../../ui/Motion';
import { Pantalla, T, Tarjeta, Boton, Campo, Segmentos, Insignia, Vacio } from '../../ui/kit';
import { api } from '../../data/repo';
import { borrarImagen, guardarImagen } from '../../services/docs';
import { aISO } from '../../utils/fechas';

const MOMENTOS = ['Desayuno', 'Almuerzo', 'Cena', 'Merienda'];

export default function Nutricion() {
  const { c } = useTema();
  const hoy = aISO(new Date());
  const [lista, setLista] = useState([]);
  const [abierto, setAbierto] = useState(false);
  const [momento, setMomento] = useState('Almuerzo');
  const [nombre, setNombre] = useState('');
  const [kcal, setKcal] = useState('');
  const [foto, setFoto] = useState(null);
  const cargar = useCallback(() => api.listComidas().then(setLista), []);
  useFocusEffect(useCallback(() => { cargar(); }, [cargar]));

  const delDia = lista.filter((x) => x.fecha === hoy);
  const total = delDia.reduce((n, x) => n + (x.kcal ?? 0), 0);

  const tomarFoto = async () => {
    const p = await ImagePicker.requestCameraPermissionsAsync();
    if (!p.granted) return Alert.alert('Permiso necesario', 'Permite el acceso a la cámara para fotografiar tu comida.');
    const r = await ImagePicker.launchCameraAsync({ mediaTypes: ['images'], quality: 0.7 });
    if (!r.canceled) setFoto({ uri: r.assets[0].uri, ancho: r.assets[0].width });
  };
  const guardar = async () => {
    if (!nombre.trim()) return Alert.alert('Falta el nombre', 'Escribe qué comiste.');
    const k = kcal ? Number(kcal) : null;
    if (k !== null && (!Number.isFinite(k) || k < 0 || k > 5000)) return Alert.alert('Revisa las calorías', 'Escribe un número entre 0 y 5000, o déjalo vacío.');
    const img = foto ? await guardarImagen(foto.uri, foto.ancho, 'comidas') : null;
    await api.addComida({ fecha: hoy, hora: new Date().toTimeString().slice(0, 5), momento, nombre: nombre.trim(), kcal: k, foto: img?.uri ?? null });
    setNombre(''); setKcal(''); setFoto(null); setAbierto(false); cargar();
  };
  const borrar = (x) => Alert.alert('Eliminar comida', `¿Quitar "${x.nombre}"?`, [
    { text: 'Cancelar', style: 'cancel' },
    { text: 'Eliminar', style: 'destructive', onPress: async () => { if (x.foto) borrarImagen(x.foto); await api.deleteComida(x.id); cargar(); } },
  ]);

  return (
    <Pantalla>
      <Tarjeta i={0} style={{ marginTop: 0 }}>
        <T v="etq">HOY</T>
        <T v="h1" style={{ fontSize: 32 }}>{total} kcal <T v="mute">registradas</T></T>
        <T v="mute">{delDia.length} comida(s). Las calorías las escribes tú.</T>
      </Tarjeta>
      <Tarjeta i={1}>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between' }}>
          <T v="h3">Análisis con IA de tu foto</T><Insignia tono="warn">Pronto</Insignia>
        </View>
        <T v="mute" style={{ marginTop: 6 }}>Más adelante la foto del plato estimará calorías y nutrientes. Hoy puedes guardar la foto y escribir los datos.</T>
      </Tarjeta>

      <Enter i={2}>
        {abierto ? (
          <View style={{ marginTop: 18 }}>
            <T v="h3" style={{ marginBottom: 10 }}>Nueva comida</T>
            <Segmentos opciones={MOMENTOS} valor={momento} onChange={setMomento} estilo={{ marginBottom: 12 }} />
            <Campo placeholder="¿Qué comiste?" value={nombre} onChangeText={setNombre} />
            <Campo placeholder="Calorías (opcional)" keyboardType="number-pad" value={kcal} onChangeText={setKcal} />
            {foto && <Image source={{ uri: foto.uri }} style={{ width: '100%', height: 150, borderRadius: 14, marginBottom: 12 }} />}
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <Boton suave onPress={tomarFoto} style={{ flex: 1 }}>{foto ? 'Repetir foto' : 'Tomar foto'}</Boton>
              <Boton onPress={guardar} style={{ flex: 1 }}>Guardar</Boton>
            </View>
            <Tap onPress={() => { setAbierto(false); setFoto(null); }} style={{ padding: 14, alignItems: 'center' }}><T style={{ color: c.accent, fontWeight: '600' }}>Cancelar</T></Tap>
          </View>
        ) : <Boton onPress={() => setAbierto(true)} style={{ marginTop: 18 }}>Agregar comida</Boton>}
      </Enter>

      <Enter i={3}><T v="h3" style={{ marginTop: 24 }}>Comidas de hoy</T></Enter>
      {delDia.length === 0 && <Vacio>Aún no registras comidas hoy.</Vacio>}
      {delDia.map((x, i) => (
        <Tarjeta key={x.id} i={i + 4} style={{ flexDirection: 'row', alignItems: 'center' }}>
          {x.foto ? <Image source={{ uri: x.foto }} style={{ width: 56, height: 56, borderRadius: 12, marginRight: 12 }} /> : null}
          <View style={{ flex: 1 }}>
            <T v="etq">{x.momento.toUpperCase()} · {x.hora}</T>
            <T v="h3">{x.nombre}</T>
            {x.kcal !== null && <T v="mute">{x.kcal} kcal</T>}
          </View>
          <Tap onPress={() => borrar(x)} accessibilityRole="button"><T style={{ color: c.alert, fontWeight: '600' }}>Quitar</T></Tap>
        </Tarjeta>
      ))}
    </Pantalla>
  );
}

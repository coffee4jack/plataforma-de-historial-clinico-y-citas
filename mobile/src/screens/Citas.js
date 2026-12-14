import { useState } from 'react';
import { ScrollView, View, Text, Pressable, Alert, StyleSheet } from 'react-native';
import { c } from '../theme';
import { doctores } from '../mock';

export default function Citas({ onAgendar }) {
  const [doc, setDoc] = useState(null);
  const [hora, setHora] = useState(null);

  const confirmar = () => {
    // TODO: POST /api/citas y /api/pagos (Django) con pasarela de pago
    onAgendar({ doctor: doc.nombre, especialidad: doc.especialidad, hora });
    Alert.alert('Cita confirmada', `${doc.nombre} a las ${hora}. Pago de L ${doc.precio} registrado.`);
    setDoc(null); setHora(null);
  };

  return (
    <ScrollView style={{ backgroundColor: c.bg }} contentContainerStyle={{ padding: 20 }}>
      <Text style={s.t}>1. Elige un médico</Text>
      {doctores.map((d) => (
        <Pressable key={d.id} onPress={() => { setDoc(d); setHora(null); }} style={[s.card, doc?.id === d.id && s.sel]}>
          <Text style={s.nom}>{d.nombre}</Text>
          <Text style={{ color: c.mute }}>{d.especialidad} · L {d.precio}</Text>
        </Pressable>
      ))}
      {doc && (<>
        <Text style={s.t}>2. Elige la hora</Text>
        <View style={s.horas}>
          {doc.horas.map((h) => (
            <Pressable key={h} onPress={() => setHora(h)} style={[s.hora, hora === h && s.horaSel]}>
              <Text style={{ color: hora === h ? c.white : c.ink, fontWeight: '600' }}>{h}</Text>
            </Pressable>
          ))}
        </View>
      </>)}
      {doc && hora && <Pressable style={s.btn} onPress={confirmar}><Text style={s.btnTxt}>Pagar L {doc.precio} y confirmar</Text></Pressable>}
    </ScrollView>
  );
}
const s = StyleSheet.create({
  t: { fontSize: 16, fontWeight: '700', color: c.ink, marginVertical: 12 },
  card: { backgroundColor: c.white, padding: 14, borderRadius: 12, marginBottom: 8, borderWidth: 1, borderColor: c.line },
  sel: { borderColor: c.jade, borderWidth: 2 }, nom: { fontSize: 16, fontWeight: '700', color: c.ink },
  horas: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  hora: { paddingVertical: 10, paddingHorizontal: 16, borderRadius: 10, backgroundColor: c.mist }, horaSel: { backgroundColor: c.jade },
  btn: { backgroundColor: c.jade, padding: 16, borderRadius: 12, alignItems: 'center', marginTop: 20 }, btnTxt: { color: c.white, fontWeight: '700', fontSize: 16 },
});

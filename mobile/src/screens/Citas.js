import { useState } from 'react';
import { ScrollView, View, Text, Alert, StyleSheet } from 'react-native';
import { c } from '../theme';
import { Enter, Tap } from '../ui/Motion';
import { doctores } from '../data/mock';

export default function Citas({ onAgendar }) {
  const [doc, setDoc] = useState(null);
  const [hora, setHora] = useState(null);
  const confirmar = () => {
    onAgendar({ doctor: doc.nombre, especialidad: doc.especialidad, hora }); // TODO: POST /api/citas y /api/pagos
    Alert.alert('Cita confirmada', `${doc.nombre} a las ${hora}. Pago de L ${doc.precio} registrado.`);
    setDoc(null); setHora(null);
  };
  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Enter><Text style={s.t}>1. Elige un médico</Text></Enter>
      {doctores.map((d, i) => (
        <Enter key={d.id} i={i + 1}>
          <Tap onPress={() => { setDoc(d); setHora(null); }} style={[s.card, doc?.id === d.id && s.sel]}>
            <Text style={s.nom}>{d.nombre}</Text>
            <Text style={{ color: c.mute }}>{d.especialidad} · L {d.precio}</Text>
          </Tap>
        </Enter>
      ))}
      {doc && (
        <Enter>
          <Text style={s.t}>2. Elige la hora</Text>
          <View style={s.horas}>
            {doc.horas.map((h) => (
              <Tap key={h} onPress={() => setHora(h)} style={[s.hora, hora === h && s.horaSel]}>
                <Text style={{ color: hora === h ? c.white : c.ink, fontWeight: '600' }}>{h}</Text>
              </Tap>
            ))}
          </View>
        </Enter>
      )}
      {doc && hora && <Enter><Tap style={s.btn} onPress={confirmar}><Text style={s.btnTxt}>Pagar L {doc.precio} y confirmar</Text></Tap></Enter>}
    </ScrollView>
  );
}
const s = StyleSheet.create({
  t: { fontSize: 16, fontWeight: '700', color: c.ink, marginVertical: 12 },
  card: { backgroundColor: c.glass, padding: 14, borderRadius: 14, marginBottom: 8, borderWidth: 1, borderColor: c.line },
  sel: { borderColor: c.jade, borderWidth: 2 }, nom: { fontSize: 16, fontWeight: '700', color: c.ink },
  horas: { flexDirection: 'row', flexWrap: 'wrap', gap: 8 },
  hora: { paddingVertical: 10, paddingHorizontal: 16, borderRadius: 10, backgroundColor: c.mist }, horaSel: { backgroundColor: c.jade },
  btn: { backgroundColor: c.jade, padding: 16, borderRadius: 14, alignItems: 'center', marginTop: 20 }, btnTxt: { color: c.white, fontWeight: '700', fontSize: 16 },
});

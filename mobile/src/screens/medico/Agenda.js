import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { c } from '../../theme';
import { Enter } from '../../ui/Motion';
import { agenda } from '../../data/mock';

export default function Agenda({ usuario }) {
  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Enter><Text style={s.h}>Hola, {usuario.nombre}</Text></Enter>
      <Enter i={1}><Text style={{ color: c.mute, marginBottom: 16 }}>Tienes {agenda.length} citas hoy</Text></Enter>
      {agenda.map((a, i) => (
        <Enter key={a.hora} i={i + 2} style={s.row}>
          <Text style={s.hora}>{a.hora}</Text>
          <View style={{ flex: 1 }}>
            <Text style={s.nom}>{a.paciente}</Text>
            <Text style={{ color: c.mute }}>{a.motivo}</Text>
          </View>
          <Text style={[s.estado, a.estado === 'En sala' && { color: c.jade }]}>{a.estado}</Text>
        </Enter>
      ))}
    </ScrollView>
  );
}
const s = StyleSheet.create({
  h: { fontSize: 26, fontWeight: '800', color: c.ink },
  row: { flexDirection: 'row', alignItems: 'center', gap: 12, backgroundColor: c.glass, borderRadius: 14, padding: 14, marginBottom: 10 },
  hora: { fontWeight: '800', color: c.jade, width: 50 }, nom: { fontWeight: '700', color: c.ink, fontSize: 16 }, estado: { color: c.mute, fontSize: 12, fontWeight: '600' },
});

import { ScrollView, Text, View, StyleSheet } from 'react-native';
import { c } from '../theme';
import { Enter } from '../ui/Motion';
import { historial } from '../data/mock';

export default function Historial() {
  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      {historial.map((h, i) => (
        <Enter key={h.id} i={i} style={s.row}>
          <Text style={s.fecha}>{h.fecha}</Text>
          <View style={s.body}>
            <Text style={s.tit}>{h.titulo}</Text>
            <Text style={{ color: c.ink }}>{h.detalle}</Text>
            <Text style={{ color: c.mute, marginTop: 4 }}>{h.lugar}</Text>
          </View>
        </Enter>
      ))}
    </ScrollView>
  );
}
const s = StyleSheet.create({
  row: { flexDirection: 'row', marginBottom: 16 }, fecha: { width: 84, color: c.mute, fontSize: 13 },
  body: { flex: 1, paddingLeft: 12, borderLeftWidth: 2, borderLeftColor: c.jade }, tit: { fontWeight: '700', color: c.ink, fontSize: 16 },
});

import { FlatList, View, Text, StyleSheet } from 'react-native';
import { c } from '../theme';
import { historial } from '../mock';

export default function Historial() {
  return (
    <FlatList style={{ backgroundColor: c.bg }} contentContainerStyle={{ padding: 20 }} data={historial} keyExtractor={(i) => String(i.id)}
      renderItem={({ item }) => (
        <View style={s.row}>
          <Text style={s.fecha}>{item.fecha}</Text>
          <View style={s.body}>
            <Text style={s.tit}>{item.titulo}</Text>
            <Text style={{ color: c.ink }}>{item.detalle}</Text>
            <Text style={{ color: c.mute, marginTop: 4 }}>{item.lugar}</Text>
          </View>
        </View>
      )} />
  );
}
const s = StyleSheet.create({
  row: { flexDirection: 'row', marginBottom: 16 }, fecha: { width: 84, color: c.mute, fontSize: 13 },
  body: { flex: 1, paddingLeft: 12, borderLeftWidth: 2, borderLeftColor: c.line }, tit: { fontWeight: '700', color: c.ink, fontSize: 16 },
});

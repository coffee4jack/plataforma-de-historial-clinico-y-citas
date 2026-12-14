import { ScrollView, View, Text, StyleSheet } from 'react-native';
import { c } from '../theme';

export default function Inicio({ usuario, citas }) {
  return (
    <ScrollView style={{ backgroundColor: c.bg }} contentContainerStyle={{ padding: 20 }}>
      <Text style={s.hola}>Hola, {usuario.nombre}</Text>
      <Text style={s.titulo}>Próxima cita</Text>
      {citas.length === 0 ? (
        <View style={s.vacio}><Text style={{ color: c.mute }}>No tienes citas. Ve a la pestaña Citas para agendar una.</Text></View>
      ) : citas.map((x, i) => (
        <View key={i} style={s.cita}>
          <Text style={s.doc}>{x.doctor}</Text>
          <Text style={{ color: c.mute }}>{x.especialidad}</Text>
          <Text style={s.hora}>{x.hora} · Pagada</Text>
        </View>
      ))}
    </ScrollView>
  );
}
const s = StyleSheet.create({
  hola: { fontSize: 24, fontWeight: '700', color: c.ink, marginBottom: 20 }, titulo: { fontSize: 16, fontWeight: '600', color: c.ink, marginBottom: 10 },
  vacio: { backgroundColor: c.mist, padding: 16, borderRadius: 12 },
  cita: { backgroundColor: c.white, borderLeftWidth: 4, borderLeftColor: c.jade, padding: 16, borderRadius: 12, marginBottom: 10 },
  doc: { fontSize: 17, fontWeight: '700', color: c.ink }, hora: { marginTop: 6, color: c.jade, fontWeight: '600' },
});

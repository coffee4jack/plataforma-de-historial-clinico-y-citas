import { ScrollView, Text, StyleSheet } from 'react-native';
import { c } from '../theme';
import { Enter } from '../ui/Motion';

export default function Inicio({ usuario, citas }) {
  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Enter><Text style={s.hola}>Hola, {usuario.nombre}</Text></Enter>
      <Enter i={1}><Text style={s.titulo}>Próximas citas</Text></Enter>
      {citas.length === 0 ? (
        <Enter i={2} style={s.vacio}><Text style={{ color: c.mute }}>No tienes citas. Ve a la pestaña Citas para agendar una.</Text></Enter>
      ) : citas.map((x, i) => (
        <Enter key={i} i={i + 2} style={s.cita}>
          <Text style={s.doc}>{x.doctor}</Text>
          <Text style={{ color: c.mute }}>{x.especialidad}</Text>
          <Text style={s.hora}>{x.hora} · Pagada</Text>
        </Enter>
      ))}
    </ScrollView>
  );
}
const s = StyleSheet.create({
  hola: { fontSize: 26, fontWeight: '800', color: c.ink, marginBottom: 20 }, titulo: { fontSize: 16, fontWeight: '600', color: c.ink, marginBottom: 10 },
  vacio: { backgroundColor: c.glass, padding: 16, borderRadius: 14 },
  cita: { backgroundColor: c.glass, borderLeftWidth: 4, borderLeftColor: c.jade, padding: 16, borderRadius: 14, marginBottom: 10 },
  doc: { fontSize: 17, fontWeight: '700', color: c.ink }, hora: { marginTop: 6, color: c.jade, fontWeight: '600' },
});

import { Text, ScrollView, StyleSheet } from 'react-native';
import { c } from '../theme';
import { Enter, Tap } from '../ui/Motion';

export default function Perfil({ usuario, onSalir }) {
  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Enter><Text style={s.nom}>{usuario.nombre}</Text></Enter>
      <Enter i={1}><Text style={{ color: c.mute, marginBottom: 20 }}>{usuario.rol === 'medico' ? 'Personal de salud' : 'Paciente'} · ID {usuario.identidad}</Text></Enter>
      {usuario.rol !== 'medico' && (
        <Enter i={2} style={s.emerg}>
          <Text style={s.eT}>Ficha de emergencia</Text>
          <Text style={s.eL}>Tipo de sangre: completar</Text>
          <Text style={s.eL}>Alergias: completar</Text>
          <Text style={s.eL}>Medicamentos: completar</Text>
        </Enter>
      )}
      <Enter i={3}><Tap onPress={onSalir} style={s.salir}><Text style={{ color: c.alert, fontWeight: '700' }}>Cerrar sesión</Text></Tap></Enter>
    </ScrollView>
  );
}
const s = StyleSheet.create({
  nom: { fontSize: 26, fontWeight: '800', color: c.ink },
  emerg: { backgroundColor: c.glass, borderLeftWidth: 4, borderLeftColor: c.alert, padding: 16, borderRadius: 14 },
  eT: { fontWeight: '700', color: c.alert, fontSize: 16, marginBottom: 8 }, eL: { color: c.ink, marginBottom: 4 },
  salir: { marginTop: 24, padding: 14, alignItems: 'center' },
});

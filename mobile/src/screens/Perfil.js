import { View, Text, Pressable, StyleSheet } from 'react-native';
import { c } from '../theme';

export default function Perfil({ usuario, onSalir }) {
  return (
    <View style={{ flex: 1, backgroundColor: c.bg, padding: 20 }}>
      <Text style={s.nom}>{usuario.nombre}</Text>
      <Text style={{ color: c.mute, marginBottom: 20 }}>ID {usuario.identidad}</Text>
      <View style={s.emerg}>
        <Text style={s.eT}>Ficha de emergencia</Text>
        <Text style={s.eL}>Tipo de sangre: completar</Text>
        <Text style={s.eL}>Alergias: completar</Text>
        <Text style={s.eL}>Medicamentos: completar</Text>
      </View>
      <Pressable onPress={onSalir} style={s.salir}><Text style={{ color: c.alert, fontWeight: '700' }}>Cerrar sesión</Text></Pressable>
    </View>
  );
}
const s = StyleSheet.create({
  nom: { fontSize: 24, fontWeight: '700', color: c.ink },
  emerg: { backgroundColor: c.white, borderLeftWidth: 4, borderLeftColor: c.alert, padding: 16, borderRadius: 12 },
  eT: { fontWeight: '700', color: c.alert, fontSize: 16, marginBottom: 8 }, eL: { color: c.ink, marginBottom: 4 },
  salir: { marginTop: 24, padding: 14, alignItems: 'center' },
});

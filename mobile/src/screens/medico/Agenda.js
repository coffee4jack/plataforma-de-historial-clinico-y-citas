import { View } from 'react-native';
import { useNavigation } from '@react-navigation/native';
import { useTema } from '../../theme';
import { Enter } from '../../ui/Motion';
import { Pantalla, T, Tarjeta, Insignia } from '../../ui/kit';
import { agenda } from '../../data/mock';

export default function Agenda({ usuario }) {
  const { c } = useTema();
  const navigation = useNavigation();
  return (
    <Pantalla>
      <Enter><T v="h1">{usuario.nombre}</T></Enter>
      <Enter i={1}><T v="mute">Tienes {agenda.length} citas hoy</T></Enter>
      {agenda.map((a, i) => (
        <Tarjeta key={a.hora} i={i + 2} onPress={() => navigation.navigate('PacienteDetalle', { id: a.pacienteId })} style={{ flexDirection: 'row', alignItems: 'center', gap: 12 }}>
          <T v="h3" style={{ color: c.accent, width: 52 }}>{a.hora}</T>
          <View style={{ flex: 1 }}><T v="h3">{a.paciente}</T><T v="mute">{a.motivo}</T></View>
          <Insignia tono={a.estado === 'En sala' ? 'ok' : a.estado === 'Pendiente' ? 'warn' : 'accent'}>{a.estado}</Insignia>
        </Tarjeta>
      ))}
    </Pantalla>
  );
}

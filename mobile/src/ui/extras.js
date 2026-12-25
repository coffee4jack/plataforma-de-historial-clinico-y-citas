import { Switch, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTema } from '../theme';
import { Tap } from './Motion';
import { T } from './kit';

// Fila de menú para usar dentro de una Tarjeta (texto claro sobre fondo oscuro).
export function FilaMenu({ icono, titulo, detalle, onPress, separador = true }) {
  const { c } = useTema();
  return (
    <Tap onPress={onPress} accessibilityRole="button" style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 14, borderTopWidth: separador ? 1 : 0, borderTopColor: c.line }}>
      <View style={{ width: 36, height: 36, borderRadius: 12, backgroundColor: 'rgba(255,255,255,0.10)', alignItems: 'center', justifyContent: 'center' }}>
        <Ionicons name={icono} size={19} color={c.ink} />
      </View>
      <View style={{ flex: 1, marginLeft: 12 }}>
        <T v="h3" style={{ fontSize: 15 }}>{titulo}</T>
        {detalle ? <T v="mute" style={{ fontSize: 12 }}>{detalle}</T> : null}
      </View>
      <Ionicons name="chevron-forward" size={18} color={c.mute} />
    </Tap>
  );
}

export function Interruptor({ valor, onChange, titulo, detalle, disabled = false, separador = true }) {
  const { c } = useTema();
  return (
    <View style={{ flexDirection: 'row', alignItems: 'center', paddingVertical: 12, borderTopWidth: separador ? 1 : 0, borderTopColor: c.line, opacity: disabled ? 0.5 : 1 }}>
      <View style={{ flex: 1, marginRight: 12 }}>
        <T v="h3" style={{ fontSize: 15 }}>{titulo}</T>
        {detalle ? <T v="mute" style={{ fontSize: 12 }}>{detalle}</T> : null}
      </View>
      <Switch value={valor} onValueChange={onChange} disabled={disabled} trackColor={{ false: 'rgba(255,255,255,0.22)', true: c.accent }} thumbColor="#FFFFFF" accessibilityLabel={titulo} />
    </View>
  );
}

// Indicador de pasos de un asistente (paso actual / total).
export function Pasos({ total, actual }) {
  const { c } = useTema();
  return (
    <View style={{ flexDirection: 'row', gap: 6, marginVertical: 14 }} accessibilityLabel={`Paso ${actual + 1} de ${total}`}>
      {Array.from({ length: total }, (_, i) => <View key={i} style={{ flex: 1, height: 4, borderRadius: 2, backgroundColor: i <= actual ? c.accent : c.line }} />)}
    </View>
  );
}

// Colores de Chip/Segmentos para usarlos DENTRO de una Tarjeta (fondo oscuro).
export const COL_TARJETA = { inactivoFondo: 'rgba(255,255,255,0.12)', inactivoTexto: '#F5F5F7' };

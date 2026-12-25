import { ScrollView, View, Text, TextInput } from 'react-native';
import { useTema, CardTema } from '../theme';
import { Enter, Tap } from './Motion';
import { dia, mesCorto } from '../utils/fechas';

export const Pantalla = ({ children }) => (
  <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 48 }} showsVerticalScrollIndicator={false} keyboardShouldPersistTaps="handled" automaticallyAdjustKeyboardInsets>{children}</ScrollView>
);

const TAM = { h1: [28, '800'], h2: [18, '700'], h3: [16, '700'], p: [15, '400'], mute: [13, '400'], etq: [12, '600'] };
export function T({ v = 'p', style, children, ...p }) {
  const { c } = useTema();
  const [fontSize, fontWeight] = TAM[v];
  return <Text style={[{ fontSize, fontWeight, color: v === 'mute' || v === 'etq' ? c.mute : c.ink }, style]} {...p}>{children}</Text>;
}

export function Tarjeta({ children, style, i, onPress }) {
  const { c } = useTema();
  const base = { backgroundColor: c.card, borderColor: c.line, borderWidth: 0, borderRadius: 24, padding: 18, marginTop: 12 };
  const cuerpo = onPress
    ? <Tap onPress={onPress} style={[base, style]}><CardTema>{children}</CardTema></Tap>
    : <View style={[base, style]}><CardTema>{children}</CardTema></View>;
  return i === undefined ? cuerpo : <Enter i={i}>{cuerpo}</Enter>;
}

export function Boton({ children, onPress, suave, style }) {
  const { c } = useTema();
  return (
    <Tap onPress={onPress} style={[{ backgroundColor: suave ? `${c.accent}22` : c.accent, borderRadius: 999, paddingVertical: 14, paddingHorizontal: 24, alignItems: 'center' }, style]}>
      <Text style={{ color: suave ? c.accent : '#FFFFFF', fontWeight: '700', fontSize: 15 }}>{children}</Text>
    </Tap>
  );
}

export function Chip({ activo, children, onPress, colores, disabled = false }) {
  const { c } = useTema();
  const fondo = activo ? colores?.activoFondo ?? c.accent : colores?.inactivoFondo ?? c.soft;
  const texto = activo ? colores?.activoTexto ?? '#FFFFFF' : colores?.inactivoTexto ?? c.ink;
  return (
    <Tap disabled={disabled} onPress={onPress} style={{ paddingVertical: 8, paddingHorizontal: 16, borderRadius: 999, marginRight: 8, backgroundColor: fondo }}>
      <Text style={{ color: texto, fontWeight: '600', fontSize: 13 }}>{children}</Text>
    </Tap>
  );
}

export const Segmentos = ({ opciones, valor, onChange, estilo, colores, disabled = false }) => (
  <ScrollView horizontal showsHorizontalScrollIndicator={false} style={estilo}>
    {opciones.map((o) => <Chip key={o} activo={valor === o} onPress={() => onChange(o)} colores={colores} disabled={disabled}>{o}</Chip>)}
  </ScrollView>
);

export function Insignia({ tono = 'accent', children }) {
  const { c } = useTema();
  const col = c[tono];
  return (
    <View style={{ alignSelf: 'flex-start', backgroundColor: `${col}22`, borderRadius: 999, paddingHorizontal: 10, paddingVertical: 3 }}>
      <Text style={{ color: col, fontSize: 12, fontWeight: '700' }}>{children}</Text>
    </View>
  );
}

export function BloqueFecha({ iso }) {
  const { c } = useTema();
  return (
    <View style={{ width: 52, alignItems: 'center', paddingVertical: 8, borderRadius: 12, backgroundColor: `${c.accent}1F`, marginRight: 12 }}>
      <Text style={{ color: c.ink, fontWeight: '800', fontSize: 20 }}>{dia(iso)}</Text>
      <Text style={{ color: c.accent, fontWeight: '700', fontSize: 11 }}>{mesCorto(iso).toUpperCase()}</Text>
    </View>
  );
}

export function Campo(props) {
  const { c } = useTema();
  return <TextInput placeholderTextColor={c.mute} {...props} style={[{ backgroundColor: c.field, borderRadius: 14, padding: 14, marginBottom: 12, fontSize: 16, color: c.ink }, props.style]} />;
}

export const Vacio = ({ children }) => <Enter><T v="mute" style={{ marginTop: 24, textAlign: 'center' }}>{children}</T></Enter>;

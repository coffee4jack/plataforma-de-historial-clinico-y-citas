import { useState } from 'react';
import { View, Text, TextInput, Pressable, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { c } from '../theme';

export default function Login({ onLogin }) {
  const [identidad, setIdentidad] = useState('');
  const [clave, setClave] = useState('');
  const [error, setError] = useState('');

  const entrar = () => {
    if (identidad.length < 8 || clave.length < 4) return setError('Escribe tu número de identidad y tu contraseña.');
    // TODO: POST /api/auth/login (Django) y guardar el token con expo-secure-store
    onLogin({ nombre: 'Paciente de prueba', identidad });
  };

  return (
    <SafeAreaView style={s.wrap}>
      <Text style={s.logo}>SaludHN</Text>
      <Text style={s.sub}>Tu historial y tus citas, sin filas.</Text>
      <TextInput style={s.input} placeholder="Número de identidad" placeholderTextColor={c.mute} keyboardType="number-pad" value={identidad} onChangeText={setIdentidad} />
      <TextInput style={s.input} placeholder="Contraseña" placeholderTextColor={c.mute} secureTextEntry value={clave} onChangeText={setClave} />
      {!!error && <Text style={s.error}>{error}</Text>}
      <Pressable style={s.btn} onPress={entrar}><Text style={s.btnTxt}>Entrar</Text></Pressable>
    </SafeAreaView>
  );
}
const s = StyleSheet.create({
  wrap: { flex: 1, backgroundColor: c.bg, padding: 24, justifyContent: 'center' },
  logo: { fontSize: 36, fontWeight: '800', color: c.ink }, sub: { color: c.mute, marginBottom: 28, fontSize: 16 },
  input: { backgroundColor: c.white, borderWidth: 1, borderColor: c.line, borderRadius: 12, padding: 14, marginBottom: 12, fontSize: 16, color: c.ink },
  error: { color: c.alert, marginBottom: 10 },
  btn: { backgroundColor: c.jade, borderRadius: 12, padding: 16, alignItems: 'center', marginTop: 4 }, btnTxt: { color: c.white, fontWeight: '700', fontSize: 16 },
});

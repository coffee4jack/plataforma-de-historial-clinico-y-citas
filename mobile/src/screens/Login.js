import { useState } from 'react';
import { Text, TextInput, StyleSheet } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { c } from '../theme';
import { Enter, Tap } from '../ui/Motion';
import { api } from '../data/repo';

export default function Login({ onLogin }) {
  const [medico, setMedico] = useState(false);
  const [identidad, setIdentidad] = useState('');
  const [clave, setClave] = useState('');
  const [error, setError] = useState('');

  const entrar = async () => {
    if (identidad.length < 8 || clave.length < 4) return setError('Escribe tu número de identidad y tu contraseña.');
    onLogin(await api.login({ identidad, rol: medico ? 'medico' : 'paciente' })); // TODO: POST /api/auth/login
  };

  return (
    <SafeAreaView style={s.wrap}>
      <Enter><Text style={s.logo}>SaludHN</Text></Enter>
      <Enter i={1}><Text style={s.sub}>{medico ? 'Acceso para personal de salud' : 'Tu historial y tus citas, sin filas.'}</Text></Enter>
      <Enter i={2}><TextInput style={s.input} placeholder="Número de identidad" placeholderTextColor={c.mute} keyboardType="number-pad" value={identidad} onChangeText={setIdentidad} /></Enter>
      <Enter i={3}><TextInput style={s.input} placeholder="Contraseña" placeholderTextColor={c.mute} secureTextEntry value={clave} onChangeText={setClave} /></Enter>
      {!!error && <Enter><Text style={s.error}>{error}</Text></Enter>}
      <Enter i={4}><Tap style={s.btn} onPress={entrar}><Text style={s.btnTxt}>Entrar</Text></Tap></Enter>
      <Enter i={5}>
        <Tap style={s.link} onPress={() => setMedico(!medico)}>
          <Text style={s.linkTxt}>{medico ? 'Volver al acceso de pacientes' : 'Iniciar sesión como personal de salud'}</Text>
        </Tap>
      </Enter>
    </SafeAreaView>
  );
}
const s = StyleSheet.create({
  wrap: { flex: 1, padding: 24, justifyContent: 'center' },
  logo: { fontSize: 38, fontWeight: '800', color: c.ink }, sub: { color: c.mute, marginBottom: 28, fontSize: 16 },
  input: { backgroundColor: c.glass, borderWidth: 1, borderColor: c.line, borderRadius: 14, padding: 14, marginBottom: 12, fontSize: 16, color: c.ink },
  error: { color: c.alert, marginBottom: 10 },
  btn: { backgroundColor: c.jade, borderRadius: 14, padding: 16, alignItems: 'center', marginTop: 4 }, btnTxt: { color: c.white, fontWeight: '700', fontSize: 16 },
  link: { padding: 16, alignItems: 'center' }, linkTxt: { color: c.jade, fontWeight: '600' },
});

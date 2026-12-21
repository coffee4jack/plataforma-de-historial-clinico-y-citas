import { useState } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTema } from '../theme';
import { Enter, Tap } from '../ui/Motion';
import { T, Boton, Campo } from '../ui/kit';
import { api } from '../data/repo';

export default function Login({ onLogin }) {
  const { c, modo, setModo } = useTema();
  const [medico, setMedico] = useState(false);
  const [identidad, setIdentidad] = useState('');
  const [clave, setClave] = useState('');
  const [error, setError] = useState('');

  const entrar = async () => {
    if (identidad.length < 8 || clave.length < 4) return setError('Escribe tu número de identidad y tu contraseña.');
    onLogin(await api.login({ identidad, rol: medico ? 'medico' : 'paciente' })); // TODO: POST /api/auth/login
  };

  return (
    <SafeAreaView style={{ flex: 1, padding: 24, justifyContent: 'center' }}>
      <View style={{ position: 'absolute', top: 48, right: 24 }}>
        <Tap onPress={() => setModo(modo === 'dark' ? 'light' : 'dark')} accessibilityLabel="Cambiar tema">
          <Ionicons name={modo === 'dark' ? 'sunny-outline' : 'moon-outline'} size={24} color={c.ink} />
        </Tap>
      </View>
      <Enter><T v="h1" style={{ fontSize: 38 }}>SaludHN</T></Enter>
      <Enter i={1}><T v="mute" style={{ marginBottom: 28, fontSize: 16 }}>{medico ? 'Acceso para personal de salud' : 'Tu expediente y tus citas, sin filas.'}</T></Enter>
      <Enter i={2}><Campo placeholder="Número de identidad" keyboardType="number-pad" value={identidad} onChangeText={setIdentidad} /></Enter>
      <Enter i={3}><Campo placeholder="Contraseña" secureTextEntry value={clave} onChangeText={setClave} /></Enter>
      {!!error && <Enter><T style={{ color: c.alert, marginBottom: 10 }}>{error}</T></Enter>}
      <Enter i={4}><Boton onPress={entrar}>Entrar</Boton></Enter>
      <Enter i={5}>
        <Tap onPress={() => setMedico(!medico)} style={{ padding: 16, alignItems: 'center' }}>
          <T style={{ color: c.accent, fontWeight: '600' }}>{medico ? 'Volver al acceso de pacientes' : 'Iniciar sesión como personal de salud'}</T>
        </Tap>
      </Enter>
    </SafeAreaView>
  );
}

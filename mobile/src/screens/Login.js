import { useState } from 'react';
import { View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTema } from '../theme';
import { Enter, Tap } from '../ui/Motion';
import { T, Boton, Campo, Pantalla } from '../ui/kit';
import { api } from '../data/repo';

export default function Login({ onLogin, onRegistro, onRecuperar }) {
  const { c } = useTema();
  const [medico, setMedico] = useState(false);
  const [identidad, setIdentidad] = useState('');
  const [clave, setClave] = useState('');
  const [error, setError] = useState('');

  const entrar = async () => {
    if (identidad.length < 8 || clave.length < 4) return setError('Escribe tu número de identidad y tu contraseña.');
    onLogin(await api.login({ identidad, rol: medico ? 'medico' : 'paciente' })); // TODO: POST /api/auth/login
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Pantalla>
        <View style={{ minHeight: 560, justifyContent: 'center' }}>
          <Enter><T v="h1" style={{ fontSize: 38 }}>SaludHN</T></Enter>
          <Enter i={1}><T v="mute" style={{ marginBottom: 28, fontSize: 16 }}>{medico ? 'Acceso para personal de salud' : 'Tu expediente y tus citas, sin filas.'}</T></Enter>
          <Enter i={2}><Campo placeholder="Número de identidad" keyboardType="number-pad" value={identidad} onChangeText={setIdentidad} /></Enter>
          <Enter i={3}><Campo placeholder="Contraseña" secureTextEntry value={clave} onChangeText={setClave} /></Enter>
          {!!error && <Enter><T style={{ color: c.alert, marginBottom: 10 }}>{error}</T></Enter>}
          <Enter i={4}><Boton onPress={entrar}>Entrar</Boton></Enter>
          <Enter i={5}>
            <Tap onPress={onRecuperar} style={{ padding: 14, alignItems: 'center' }}><T style={{ color: c.accent, fontWeight: '600' }}>¿Olvidaste tu contraseña?</T></Tap>
            {!medico && <Tap onPress={onRegistro} style={{ padding: 6, alignItems: 'center' }}><T style={{ color: c.accent, fontWeight: '600' }}>Crear cuenta</T></Tap>}
            <Tap onPress={() => setMedico(!medico)} style={{ padding: 14, alignItems: 'center' }}>
              <T style={{ color: c.accent, fontWeight: '600' }}>{medico ? 'Volver al acceso de pacientes' : 'Iniciar sesión como personal de salud'}</T>
            </Tap>
          </Enter>
          <Enter i={6}><T v="mute" style={{ textAlign: 'center', fontSize: 12, marginTop: 8 }}>Modo demostración: con datos ficticios, cualquier identidad de 8 o más dígitos entra.</T></Enter>
        </View>
      </Pantalla>
    </SafeAreaView>
  );
}

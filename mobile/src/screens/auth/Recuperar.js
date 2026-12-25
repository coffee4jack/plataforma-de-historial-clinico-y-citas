import { useState } from 'react';
import { Alert, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTema } from '../../theme';
import { Enter, Tap } from '../../ui/Motion';
import { Pantalla, T, Boton, Campo } from '../../ui/kit';
import { Pasos } from '../../ui/extras';

// Recuperación de contraseña (solo interfaz): identidad → código de 6 dígitos → nueva contraseña.
export default function Recuperar({ onVolver }) {
  const { c } = useTema();
  const [paso, setPaso] = useState(0);
  const [dato, setDato] = useState('');
  const [codigo, setCodigo] = useState('');
  const [clave, setClave] = useState('');
  const [clave2, setClave2] = useState('');
  const [error, setError] = useState('');

  const siguiente = () => {
    let e = '';
    if (paso === 0 && dato.trim().length < 6) e = 'Escribe tu identidad o tu correo.';
    if (paso === 1 && !/^\d{6}$/.test(codigo)) e = 'El código tiene 6 dígitos.';
    if (paso === 2 && (clave.length < 8 || !/\d/.test(clave) || !/[A-Za-z]/.test(clave))) e = 'La contraseña necesita 8 caracteres, letras y números.';
    if (paso === 2 && !e && clave !== clave2) e = 'Las contraseñas no coinciden.';
    setError(e);
    if (e) return;
    if (paso < 2) return setPaso(paso + 1);
    Alert.alert('Contraseña actualizada', 'En la versión real se enviará un código por correo o SMS. Esto es una demostración.');
    onVolver();
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Pantalla>
        <Enter><T v="h1">Recuperar contraseña</T></Enter>
        <Enter i={1}><T v="mute">{['Te enviaremos un código', 'Escribe el código recibido', 'Crea una contraseña nueva'][paso]}</T></Enter>
        <Pasos total={3} actual={paso} />
        <Enter>
          {paso === 0 && <Campo placeholder="Número de identidad o correo" autoCapitalize="none" value={dato} onChangeText={setDato} />}
          {paso === 1 && <Campo placeholder="Código de 6 dígitos" keyboardType="number-pad" maxLength={6} value={codigo} onChangeText={setCodigo} />}
          {paso === 2 && (<>
            <Campo placeholder="Contraseña nueva" secureTextEntry value={clave} onChangeText={setClave} />
            <Campo placeholder="Repite la contraseña" secureTextEntry value={clave2} onChangeText={setClave2} />
          </>)}
        </Enter>
        {!!error && <T style={{ color: c.alert }}>{error}</T>}
        <View style={{ marginTop: 20 }}>
          <Boton onPress={siguiente}>{['Enviar código', 'Verificar', 'Guardar contraseña'][paso]}</Boton>
          <Tap onPress={() => (paso ? setPaso(paso - 1) : onVolver())} style={{ padding: 14, alignItems: 'center' }}>
            <T style={{ color: c.accent, fontWeight: '600' }}>{paso ? 'Atrás' : 'Volver al inicio de sesión'}</T>
          </Tap>
        </View>
      </Pantalla>
    </SafeAreaView>
  );
}

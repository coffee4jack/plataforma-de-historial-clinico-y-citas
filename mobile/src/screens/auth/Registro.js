import { useState } from 'react';
import { Alert, View } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { useTema } from '../../theme';
import { Enter, Tap } from '../../ui/Motion';
import { Pantalla, T, Tarjeta, Boton, Campo, Segmentos } from '../../ui/kit';
import { Interruptor, Pasos } from '../../ui/extras';
import { api } from '../../data/repo';
import { aISO } from '../../utils/fechas';

const correoValido = (s) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(s);
const fechaValida = (s) => /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s)) && s <= aISO(new Date()) && s > '1900-01-01';

export default function Registro({ onTerminar, onVolver }) {
  const { c } = useTema();
  const [paso, setPaso] = useState(0);
  const [f, setF] = useState({ nombre: '', identidad: '', nacimiento: '', sexo: 'Femenino', telefono: '', correo: '', clave: '', clave2: '', terminos: false, datos: false, avisos: true });
  const [error, setError] = useState('');
  const set = (k) => (v) => setF((p) => ({ ...p, [k]: v }));

  const validar = () => {
    if (paso === 0) {
      if (f.nombre.trim().split(/\s+/).length < 2) return 'Escribe tu nombre y apellido.';
      if (!/^\d{13}$/.test(f.identidad)) return 'La identidad tiene 13 dígitos, sin guiones.';
      if (!fechaValida(f.nacimiento)) return 'Escribe tu fecha de nacimiento como AAAA-MM-DD.';
    }
    if (paso === 1) {
      if (!/^\+?\d{8,15}$/.test(f.telefono.replace(/[\s-]/g, ''))) return 'Escribe un teléfono válido.';
      if (!correoValido(f.correo)) return 'Escribe un correo válido.';
      if (f.clave.length < 8 || !/\d/.test(f.clave) || !/[A-Za-z]/.test(f.clave)) return 'La contraseña necesita 8 caracteres, letras y números.';
      if (f.clave !== f.clave2) return 'Las contraseñas no coinciden.';
    }
    if (paso === 2 && !(f.terminos && f.datos)) return 'Acepta los términos y el uso de tus datos para continuar.';
    return '';
  };

  const siguiente = async () => {
    const e = validar();
    setError(e);
    if (e) return;
    if (paso < 2) return setPaso(paso + 1);
    const cuenta = await api.register(f);
    Alert.alert('Cuenta creada', 'Esta es una demostración: tus datos solo se guardan en este teléfono.');
    onTerminar(cuenta);
  };

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <Pantalla>
        <Enter><T v="h1">Crear cuenta</T></Enter>
        <Enter i={1}><T v="mute">{['Tus datos personales', 'Contacto y seguridad', 'Consentimiento'][paso]}</T></Enter>
        <Pasos total={3} actual={paso} />

        {paso === 0 && (
          <Enter>
            <Campo placeholder="Nombre completo" value={f.nombre} onChangeText={set('nombre')} autoCapitalize="words" />
            <Campo placeholder="Número de identidad (13 dígitos)" keyboardType="number-pad" maxLength={13} value={f.identidad} onChangeText={set('identidad')} />
            <Campo placeholder="Fecha de nacimiento (AAAA-MM-DD)" keyboardType="numbers-and-punctuation" maxLength={10} value={f.nacimiento} onChangeText={set('nacimiento')} />
            <T v="etq" style={{ marginBottom: 8 }}>SEXO</T>
            <Segmentos opciones={['Femenino', 'Masculino', 'Prefiero no decir']} valor={f.sexo} onChange={set('sexo')} />
          </Enter>
        )}
        {paso === 1 && (
          <Enter>
            <Campo placeholder="Teléfono" keyboardType="phone-pad" value={f.telefono} onChangeText={set('telefono')} />
            <Campo placeholder="Correo electrónico" keyboardType="email-address" autoCapitalize="none" value={f.correo} onChangeText={set('correo')} />
            <Campo placeholder="Contraseña (8+ caracteres, letras y números)" secureTextEntry value={f.clave} onChangeText={set('clave')} />
            <Campo placeholder="Repite la contraseña" secureTextEntry value={f.clave2} onChangeText={set('clave2')} />
          </Enter>
        )}
        {paso === 2 && (
          <Tarjeta i={0} style={{ marginTop: 0 }}>
            <T v="h3">Tu información de salud es tuya</T>
            <T v="mute" style={{ marginTop: 6 }}>Tú decides qué instituciones ven tu expediente y puedes revisar quién lo consultó.</T>
            <Interruptor valor={f.terminos} onChange={set('terminos')} titulo="Acepto los términos y la política de privacidad" detalle="Obligatorio" />
            <Interruptor valor={f.datos} onChange={set('datos')} titulo="Autorizo el uso de mis datos para mi expediente" detalle="Obligatorio" />
            <Interruptor valor={f.avisos} onChange={set('avisos')} titulo="Quiero recibir recordatorios" detalle="Opcional" />
          </Tarjeta>
        )}

        {!!error && <Enter><T style={{ color: c.alert, marginTop: 12 }}>{error}</T></Enter>}
        <View style={{ marginTop: 20, gap: 4 }}>
          <Boton onPress={siguiente}>{paso < 2 ? 'Continuar' : 'Crear cuenta'}</Boton>
          <Tap onPress={() => (paso ? setPaso(paso - 1) : onVolver())} style={{ padding: 14, alignItems: 'center' }}>
            <T style={{ color: c.accent, fontWeight: '600' }}>{paso ? 'Atrás' : 'Ya tengo cuenta'}</T>
          </Tap>
        </View>
      </Pantalla>
    </SafeAreaView>
  );
}

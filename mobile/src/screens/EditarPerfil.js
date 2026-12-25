import { useEffect, useState } from 'react';
import { Alert, View } from 'react-native';
import { useTema } from '../theme';
import { Enter } from '../ui/Motion';
import { Pantalla, T, Boton, Campo } from '../ui/kit';
import { api } from '../data/repo';

export default function EditarPerfil({ navigation }) {
  const { c } = useTema();
  const [f, setF] = useState(null);
  const [error, setError] = useState('');
  useEffect(() => {
    api.getExpediente().then((e) => { const p = e.paciente; setF({ nombre: p.nombre, telefono: p.telefono ?? '', correo: p.correo ?? '', direccion: p.direccion ?? '', cNombre: p.contactoEmergencia.nombre, cParentesco: p.contactoEmergencia.parentesco, cTelefono: p.contactoEmergencia.telefono }); });
  }, []);
  if (!f) return null;
  const set = (k) => (v) => setF((x) => ({ ...x, [k]: v }));

  const guardar = async () => {
    if (f.nombre.trim().split(/\s+/).length < 2) return setError('Escribe tu nombre y apellido.');
    if (!/^\+?\d{8,15}$/.test(f.telefono.replace(/[\s-]/g, ''))) return setError('Escribe un teléfono válido.');
    if (f.correo && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(f.correo)) return setError('El correo no es válido.');
    setError('');
    await api.setPerfil({ nombre: f.nombre.trim(), telefono: f.telefono, correo: f.correo, direccion: f.direccion, contactoEmergencia: { nombre: f.cNombre, parentesco: f.cParentesco, telefono: f.cTelefono } });
    Alert.alert('Perfil actualizado', 'Tus cambios se guardaron en este teléfono.');
    navigation.goBack();
  };

  return (
    <Pantalla>
      <Enter><T v="h3" style={{ marginBottom: 10 }}>Tus datos</T></Enter>
      <Campo placeholder="Nombre completo" value={f.nombre} onChangeText={set('nombre')} autoCapitalize="words" />
      <Campo placeholder="Teléfono" keyboardType="phone-pad" value={f.telefono} onChangeText={set('telefono')} />
      <Campo placeholder="Correo electrónico" keyboardType="email-address" autoCapitalize="none" value={f.correo} onChangeText={set('correo')} />
      <Campo placeholder="Dirección" value={f.direccion} onChangeText={set('direccion')} />
      <T v="h3" style={{ marginVertical: 10 }}>Contacto de emergencia</T>
      <Campo placeholder="Nombre" value={f.cNombre} onChangeText={set('cNombre')} />
      <Campo placeholder="Parentesco" value={f.cParentesco} onChangeText={set('cParentesco')} />
      <Campo placeholder="Teléfono" keyboardType="phone-pad" value={f.cTelefono} onChangeText={set('cTelefono')} />
      {!!error && <T style={{ color: c.alert, marginBottom: 10 }}>{error}</T>}
      <View style={{ marginTop: 6 }}><Boton onPress={guardar}>Guardar cambios</Boton></View>
    </Pantalla>
  );
}

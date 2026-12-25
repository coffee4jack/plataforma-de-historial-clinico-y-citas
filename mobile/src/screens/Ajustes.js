import { useEffect, useState } from 'react';
import { Alert, View } from 'react-native';
import Constants from 'expo-constants';
import { Enter, Tap } from '../ui/Motion';
import { Pantalla, T, Tarjeta, Boton } from '../ui/kit';
import { Interruptor } from '../ui/extras';
import { api } from '../data/repo';
import { borrarImagen } from '../services/docs';
import { useTema } from '../theme';

export default function Ajustes({ onSalir }) {
  const { c } = useTema();
  const [a, setA] = useState(null);
  useEffect(() => { api.getAjustes().then(setA); }, []);
  if (!a) return null;
  const cambiar = (patch) => { setA((x) => ({ ...x, ...patch })); api.setAjustes(patch); };
  const meta = (d) => cambiar({ metaPasos: Math.min(20000, Math.max(2000, a.metaPasos + d)) });

  const borrarTodo = () => Alert.alert('Borrar datos de este teléfono', 'Se eliminarán tus documentos escaneados, comidas, medidas y ajustes guardados aquí. No se puede deshacer.', [
    { text: 'Cancelar', style: 'cancel' },
    { text: 'Borrar', style: 'destructive', onPress: async () => {
      const [docs, comidas] = await Promise.all([api.listDocs(), api.listComidas()]);
      docs.forEach((d) => borrarImagen(d.uri));
      comidas.forEach((x) => x.foto && borrarImagen(x.foto));
      await api.limpiarLocal();
      onSalir();
    } },
  ]);

  return (
    <Pantalla>
      <Tarjeta i={0} style={{ marginTop: 0 }}>
        <T v="h3">Notificaciones</T>
        <Interruptor separador={false} valor={a.notifMedicamentos} onChange={(v) => cambiar({ notifMedicamentos: v })} titulo="Medicamentos" detalle="Avisos para tus tomas" />
        <Interruptor valor={a.notifCitas} onChange={(v) => cambiar({ notifCitas: v })} titulo="Citas" detalle="Recordatorio antes de tu cita" />
        <Interruptor valor={a.notifActividad} onChange={(v) => cambiar({ notifActividad: v })} titulo="Actividad" detalle="Avisos sobre tu meta de pasos" />
      </Tarjeta>

      <Tarjeta i={1}>
        <T v="h3">Meta diaria de pasos</T>
        <View style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', marginTop: 10 }}>
          <Tap onPress={() => meta(-500)} accessibilityLabel="Bajar la meta" style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: 'rgba(255,255,255,0.12)', alignItems: 'center', justifyContent: 'center' }}><T v="h2">−</T></Tap>
          <T v="h1" style={{ fontSize: 30 }}>{String(a.metaPasos).replace(/\B(?=(\d{3})+(?!\d))/g, ',')}</T>
          <Tap onPress={() => meta(500)} accessibilityLabel="Subir la meta" style={{ width: 44, height: 44, borderRadius: 22, backgroundColor: c.accent, alignItems: 'center', justifyContent: 'center' }}><T v="h2" style={{ color: '#fff' }}>+</T></Tap>
        </View>
      </Tarjeta>

      <Tarjeta i={2}>
        <T v="h3">Seguridad</T>
        <Interruptor separador={false} disabled valor={false} onChange={() => {}} titulo="Bloqueo con huella o rostro" detalle="Próximamente" />
        <T v="mute" style={{ fontSize: 12 }}>Tus documentos e imágenes se guardan en un espacio privado de la app, que otras aplicaciones no pueden leer.</T>
      </Tarjeta>

      <Enter i={3}><Boton suave onPress={borrarTodo} style={{ marginTop: 20, backgroundColor: '#FFE5E5' }}>Borrar mis datos de este teléfono</Boton></Enter>
      <Enter i={4}><T v="mute" style={{ marginTop: 20, textAlign: 'center', fontSize: 12 }}>SaludHN {Constants.expoConfig?.version ?? ''} · Modo demostración con datos ficticios</T></Enter>
    </Pantalla>
  );
}

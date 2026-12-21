import { useEffect, useState } from 'react';
import { View, ScrollView } from 'react-native';
import { LinearGradient } from 'expo-linear-gradient';
import { Ionicons } from '@expo/vector-icons';
import { useTema } from '../theme';
import { Enter, Tap } from '../ui/Motion';
import { Pantalla, T, Tarjeta, Boton } from '../ui/kit';
import { api } from '../data/repo';
import { larga } from '../utils/fechas';

const ESPECIALIDADES = [['Medicina general', 'medkit'], ['Pediatría', 'happy'], ['Cardiología', 'heart'], ['Dermatología', 'water'], ['Ginecología', 'flower']];

export default function Inicio({ usuario, citas, navigation }) {
  const { c } = useTema();
  const [e, setE] = useState(null);
  useEffect(() => { api.getExpediente().then(setE); }, []);
  const prox = citas.filter((x) => x.estado === 'Programada').sort((a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora))[0];
  const accesos = e ? [
    ['Expediente', 'folder-open', `${e.consultas.length} consultas`],
    ['Expediente', 'medical', `${e.recetas.filter((r) => r.estado === 'Vigente').length} recetas vigentes`],
    ['Expediente', 'flask', `${e.resultados.filter((r) => r.estado === 'Alterado').length} resultado(s) alterado(s)`],
    ['Documentos', 'scan', 'Escanear receta'],
  ] : [];

  return (
    <Pantalla>
      <Enter><T v="mute">Bienvenida</T><T v="h1">{usuario.nombre}</T></Enter>

      <Enter i={1}>
        <LinearGradient colors={[c.accent, '#5B5BFF']} start={{ x: 0, y: 0 }} end={{ x: 1, y: 1 }} style={{ borderRadius: 22, padding: 20, marginTop: 18 }}>
          <T v="etq" style={{ color: 'rgba(255,255,255,0.8)' }}>{prox ? 'Tu próxima cita' : 'Sin citas programadas'}</T>
          {prox ? (
            <>
              <T v="h2" style={{ color: '#fff', marginTop: 6 }}>{prox.doctor}</T>
              <T style={{ color: 'rgba(255,255,255,0.85)' }}>{prox.especialidad} · {prox.institucion}</T>
              <T v="h3" style={{ color: '#fff', marginTop: 10 }}>{larga(prox.fecha)} · {prox.hora}</T>
            </>
          ) : (
            <>
              <T v="h2" style={{ color: '#fff', marginTop: 6 }}>Agenda sin hacer fila</T>
              <Boton onPress={() => navigation.navigate('Citas')} style={{ marginTop: 14, backgroundColor: '#fff' }}>Agendar ahora</Boton>
            </>
          )}
        </LinearGradient>
      </Enter>

      <Enter i={2}><T v="h3" style={{ marginTop: 24 }}>Especialidades</T></Enter>
      <Enter i={3}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 12 }}>
          {ESPECIALIDADES.map(([n, ic]) => (
            <Tap key={n} onPress={() => navigation.navigate('Citas')} style={{ alignItems: 'center', marginRight: 18, width: 78 }}>
              <View style={{ width: 58, height: 58, borderRadius: 29, backgroundColor: `${c.accent}1F`, alignItems: 'center', justifyContent: 'center' }}>
                <Ionicons name={ic} size={26} color={c.accent} />
              </View>
              <T v="mute" style={{ marginTop: 6, textAlign: 'center', fontSize: 12 }}>{n}</T>
            </Tap>
          ))}
        </ScrollView>
      </Enter>

      <Enter i={4}><T v="h3" style={{ marginTop: 24 }}>Accesos rápidos</T></Enter>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
        {accesos.map(([ir, ic, txt], i) => (
          <View key={txt} style={{ width: '47.5%' }}>
            <Tarjeta i={i + 5} onPress={() => navigation.navigate(ir)}>
              <Ionicons name={ic} size={22} color={c.accent} />
              <T v="mute" style={{ marginTop: 8 }}>{ir === 'Documentos' ? 'Documentos' : ir}</T>
              <T v="h3" style={{ fontSize: 14 }}>{txt}</T>
            </Tarjeta>
          </View>
        ))}
      </View>
    </Pantalla>
  );
}

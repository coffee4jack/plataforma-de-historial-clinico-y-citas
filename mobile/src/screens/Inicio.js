import { useCallback, useEffect, useState } from 'react';
import { useFocusEffect } from '@react-navigation/native';
import { View, ScrollView, ActivityIndicator } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTema } from '../theme';
import { Enter } from '../ui/Motion';
import { Pantalla, T, Tarjeta, Boton } from '../ui/kit';
import Anillo from '../ui/Anillo';
import { api } from '../data/repo';
import { usePasos, META_PASOS, metrosPorPaso, kcalPorPaso } from '../services/pasos';
import { larga, ultimosDias } from '../utils/fechas';

const SALUD = [['Medidas', 'analytics', 'Mis medidas', 'Peso, presión y más'], ['Medicacion', 'medical', 'Medicación', 'Tus tomas de hoy'], ['Nutricion', 'restaurant', 'Alimentación', 'Fotos y calorías'], ['RecetasSaludables', 'leaf', 'Recetas', 'Para comer mejor']];
const ESPECIALIDADES = [['Medicina general', 'medkit'], ['Pediatría', 'happy'], ['Cardiología', 'heart'], ['Dermatología', 'water'], ['Ginecología', 'flower']];

export default function Inicio({ usuario, citas, navigation }) {
  const { c } = useTema();
  const [e, setE] = useState(null);
  const p = usePasos();
  const [meta, setMeta] = useState(META_PASOS);
  useEffect(() => { api.getExpediente().then(setE); }, []);
  useFocusEffect(useCallback(() => { api.getAjustes().then((a) => setMeta(a.metaPasos)); }, []));

  const prox = citas.filter((x) => x.estado === 'Programada').sort((a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora))[0];
  const vitales = e?.signosVitales[0];
  const km = (p.hoy * metrosPorPaso(vitales?.talla)) / 1000;
  const kcal = Math.round(p.hoy * kcalPorPaso(vitales?.peso));
  const dias = ultimosDias(7).map((d, k, arr) => ({ ...d, n: k === arr.length - 1 ? p.hoy : p.hist[d.iso] || 0 }));
  const tope = Math.max(meta, ...dias.map((d) => d.n));
  const demo = __DEV__ && p.estado === 'no_disponible';

  const accesos = e ? [
    ['Expediente', 'folder-open', `${e.consultas.length} consultas`],
    ['Expediente', 'medical', `${e.recetas.filter((r) => r.estado === 'Vigente').length} recetas vigentes`],
    ['Expediente', 'flask', `${e.resultados.filter((r) => r.estado === 'Alterado').length} resultado(s) alterado(s)`],
    ['Documentos', 'scan', 'Escanear receta'],
  ] : [];

  return (
    <Pantalla>
      <Enter><T v="mute">Bienvenida</T><T v="h1" style={{ fontSize: 32 }}>{usuario.nombre}</T></Enter>

      <Tarjeta i={1} style={{ marginTop: 18, paddingBottom: 34 }}>
        <T v="etq">{prox ? 'Tu próxima cita' : 'Sin citas programadas'}</T>
        {prox ? (
          <>
            <T v="h2" style={{ marginTop: 6 }}>{prox.doctor}</T>
            <T v="mute">{prox.especialidad} · {prox.institucion}</T>
            <T v="h3" style={{ marginTop: 10 }}>{larga(prox.fecha)} · {prox.hora}</T>
          </>
        ) : <T v="h2" style={{ marginTop: 6 }}>Agenda sin hacer fila</T>}
      </Tarjeta>
      <View style={{ alignItems: 'center', marginTop: -22, marginBottom: 12 }}><Boton onPress={() => navigation.navigate('Citas')}>{prox ? 'Ver citas' : 'Agendar ahora'}</Boton></View>

      <Tarjeta i={2} style={{ alignItems: 'center', paddingVertical: 20 }}>
        <T v="etq" style={{ alignSelf: 'flex-start' }}>ACTIVIDAD DE HOY</T>
        {p.estado === 'cargando' && <ActivityIndicator color={c.accent} style={{ margin: 30 }} />}
        {p.estado === 'sin_permiso' && (
          <>
            <T v="mute" style={{ marginVertical: 14, textAlign: 'center' }}>Permite el acceso a la actividad física para contar tus pasos.</T>
            <Boton onPress={p.reintentar}>Permitir</Boton>
          </>
        )}
        {(p.estado === 'listo' || demo) && (
          <>
            <View style={{ marginTop: 14 }}><Anillo valor={p.hoy} meta={meta} etiqueta={`de ${meta} pasos`} /></View>
            <View style={{ flexDirection: 'row', gap: 28, marginTop: 14 }}>
              <View style={{ alignItems: 'center' }}><T v="h3">{km.toFixed(2)} km</T><T v="mute">distancia aprox.</T></View>
              <View style={{ alignItems: 'center' }}><T v="h3">{kcal} kcal</T><T v="mute">gasto aprox.</T></View>
            </View>
            <View style={{ flexDirection: 'row', alignItems: 'flex-end', gap: 10, marginTop: 18, height: 56 }}>
              {dias.map((d) => (
                <View key={d.iso} style={{ alignItems: 'center', gap: 4 }}>
                  <View style={{ width: 14, height: 4 + 44 * (d.n / tope), borderRadius: 7, backgroundColor: d.n >= meta ? c.ok : c.accent, opacity: d.n ? 1 : 0.25 }} />
                  <T v="mute" style={{ fontSize: 10 }}>{d.letra}</T>
                </View>
              ))}
            </View>
            {demo && <Boton suave onPress={() => p.simular(250)} style={{ marginTop: 16 }}>Modo demostración: +250 pasos</Boton>}
            <T v="mute" style={{ marginTop: 14, fontSize: 11, textAlign: 'center' }}>Pasos aproximados medidos con el sensor del teléfono.</T>
          </>
        )}
        {p.estado === 'no_disponible' && !demo && <T v="mute" style={{ marginVertical: 14, textAlign: 'center' }}>Este dispositivo no tiene contador de pasos.</T>}
      </Tarjeta>

      <Enter i={3}><T v="h3" style={{ marginTop: 24 }}>Mi salud</T></Enter>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
        {SALUD.map(([ir, ic, titulo, texto], i) => (
          <View key={ir} style={{ width: '47.5%' }}>
            <Tarjeta i={i + 4} onPress={() => navigation.navigate(ir)}>
              <Ionicons name={ic} size={22} color={c.accent} />
              <T v="h3" style={{ marginTop: 8, fontSize: 15 }}>{titulo}</T>
              <T v="mute" style={{ fontSize: 12 }}>{texto}</T>
            </Tarjeta>
          </View>
        ))}
      </View>

      <Enter i={3}><T v="h3" style={{ marginTop: 24 }}>Especialidades</T></Enter>
      <Enter i={4}>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 4 }}>
          {ESPECIALIDADES.map(([n, ic]) => (
            <Tarjeta key={n} onPress={() => navigation.navigate('Citas')} style={{ width: 108, alignItems: 'center', padding: 14, marginRight: 12 }}>
              <Ionicons name={ic} size={26} color="#F5F5F7" />
              <T style={{ marginTop: 8, textAlign: 'center', fontSize: 12 }}>{n}</T>
            </Tarjeta>
          ))}
        </ScrollView>
      </Enter>

      <Enter i={5}><T v="h3" style={{ marginTop: 24 }}>Accesos rápidos</T></Enter>
      <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 12 }}>
        {accesos.map(([ir, ic, txt], i) => (
          <View key={txt} style={{ width: '47.5%' }}>
            <Tarjeta i={i + 6} onPress={() => navigation.navigate(ir)}>
              <Ionicons name={ic} size={22} color={c.accent} />
              <T v="mute" style={{ marginTop: 8 }}>{ir}</T>
              <T v="h3" style={{ fontSize: 14 }}>{txt}</T>
            </Tarjeta>
          </View>
        ))}
      </View>
    </Pantalla>
  );
}

import { useRef, useState } from 'react';
import { ScrollView, View, useWindowDimensions } from 'react-native';
import { SafeAreaView } from 'react-native-safe-area-context';
import { Ionicons } from '@expo/vector-icons';
import { useTema } from '../../theme';
import { Enter, Tap } from '../../ui/Motion';
import { T, Boton, Tarjeta } from '../../ui/kit';

const SLIDES = [
  { icono: 'calendar', titulo: 'Citas sin filas', texto: 'Agenda, paga y revisa tus citas desde el teléfono.' },
  { icono: 'folder-open', titulo: 'Tu expediente, ordenado', texto: 'Consultas, recetas, resultados e interconsultas en un solo lugar.' },
  { icono: 'scan', titulo: 'Escanea y recuerda', texto: 'Digitaliza tus recetas y recibe avisos para tomar tus medicamentos.' },
];

export default function Onboarding({ onTerminar }) {
  const { c } = useTema();
  const { width } = useWindowDimensions();
  const ref = useRef(null);
  const [i, setI] = useState(0);
  const ultimo = i === SLIDES.length - 1;
  const siguiente = () => (ultimo ? onTerminar() : ref.current?.scrollTo({ x: (i + 1) * width, animated: true }));

  return (
    <SafeAreaView style={{ flex: 1 }}>
      <View style={{ alignItems: 'flex-end', paddingHorizontal: 24, paddingTop: 12, minHeight: 44 }}>
        {!ultimo && <Tap onPress={onTerminar} accessibilityRole="button"><T v="mute" style={{ fontSize: 15 }}>Omitir</T></Tap>}
      </View>
      <ScrollView ref={ref} horizontal pagingEnabled showsHorizontalScrollIndicator={false} onMomentumScrollEnd={(e) => setI(Math.round(e.nativeEvent.contentOffset.x / width))} style={{ flex: 1 }}>
        {SLIDES.map((s) => (
          <View key={s.titulo} style={{ width, padding: 24, justifyContent: 'center' }}>
            <Tarjeta style={{ alignItems: 'center', paddingVertical: 44, borderRadius: 32 }}>
              <View style={{ width: 96, height: 96, borderRadius: 32, backgroundColor: 'rgba(255,255,255,0.10)', alignItems: 'center', justifyContent: 'center' }}>
                <Ionicons name={s.icono} size={48} color="#F5F5F7" />
              </View>
              <T v="h1" style={{ marginTop: 28, textAlign: 'center' }}>{s.titulo}</T>
              <T v="mute" style={{ marginTop: 10, textAlign: 'center', fontSize: 16 }}>{s.texto}</T>
            </Tarjeta>
          </View>
        ))}
      </ScrollView>
      <View style={{ padding: 24 }}>
        <View style={{ flexDirection: 'row', justifyContent: 'center', gap: 8, marginBottom: 20 }}>
          {SLIDES.map((s, k) => <View key={s.titulo} style={{ width: k === i ? 24 : 8, height: 8, borderRadius: 4, backgroundColor: k === i ? c.accent : c.line }} />)}
        </View>
        <Enter><Boton onPress={siguiente}>{ultimo ? 'Comenzar' : 'Siguiente'}</Boton></Enter>
      </View>
    </SafeAreaView>
  );
}

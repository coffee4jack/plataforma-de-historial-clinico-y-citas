import { ActivityIndicator, Text, View } from 'react-native';
import { Ionicons } from '@expo/vector-icons';
import { useTema } from '../theme';
import { Enter, Tap } from './Motion';

export default function BotonEscanear({ onPress, busy }) {
  const { c } = useTema();

  return (
    <Enter>
      <Tap
        accessibilityRole="button"
        accessibilityLabel={busy ? 'Escaneando documento' : 'Escanear documento con la cámara'}
        disabled={busy}
        onPress={onPress}
        style={{
          marginTop: 12,
          padding: 18,
          borderRadius: 24,
          backgroundColor: c.accent,
          shadowColor: c.accent,
          shadowOpacity: 0.28,
          shadowRadius: 16,
          shadowOffset: { width: 0, height: 8 },
          elevation: 7,
        }}
      >
        <View style={{ flexDirection: 'row', alignItems: 'center' }}>
          <View style={{ width: 58, height: 58, borderRadius: 19, backgroundColor: 'rgba(255,255,255,0.18)', alignItems: 'center', justifyContent: 'center' }}>
            <Ionicons name="scan-outline" size={34} color="#FFFFFF" />
          </View>
          <View style={{ flex: 1, marginLeft: 14, marginRight: 8 }}>
            <Text style={{ color: '#FFFFFF', fontSize: 19, fontWeight: '800' }}>Escanear documento</Text>
            <Text style={{ color: 'rgba(255,255,255,0.82)', fontSize: 13, marginTop: 4 }}>Captura una receta o resultado</Text>
          </View>
          {busy
            ? <ActivityIndicator color="#FFFFFF" />
            : <Ionicons name="arrow-forward-circle" size={30} color="#FFFFFF" />}
        </View>
        <View style={{ flexDirection: 'row', alignItems: 'center', alignSelf: 'flex-start', marginTop: 16, paddingHorizontal: 10, paddingVertical: 6, borderRadius: 999, backgroundColor: 'rgba(255,255,255,0.16)' }}>
          <Ionicons name="sparkles-outline" size={14} color="#FFFFFF" />
          <Text style={{ color: '#FFFFFF', fontSize: 11, fontWeight: '700', marginLeft: 6 }}>Cámara · Lectura de texto</Text>
        </View>
      </Tap>
    </Enter>
  );
}

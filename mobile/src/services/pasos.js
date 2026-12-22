import { useCallback, useEffect, useRef, useState } from 'react';
import { Platform } from 'react-native';
import { Pedometer } from 'expo-sensors';
import { api } from '../data/repo';
import { aISO } from '../utils/fechas';

export const META_PASOS = 6000;
// Valores aproximados: longitud de paso ≈ 0.415 × estatura; gasto ≈ 0.04 kcal por paso para 70 kg.
export const metrosPorPaso = (tallaCm) => (tallaCm ? tallaCm * 0.00415 : 0.7);
export const kcalPorPaso = (pesoKg) => 0.04 * ((pesoKg || 70) / 70);

// Cuenta pasos con el sensor del teléfono.
// Android: el sensor cuenta desde que se abre la app; el total del día se acumula y se guarda.
// iOS: consulta el historial real del día y suma los pasos nuevos.
export function usePasos() {
  const [estado, setEstado] = useState('cargando'); // cargando | listo | sin_permiso | no_disponible
  const [hoy, setHoy] = useState(0);
  const [hist, setHist] = useState({});
  const sub = useRef(null);
  const ultimoGuardado = useRef(0);

  const iniciar = useCallback(async () => {
    sub.current?.remove();
    if (!(await Pedometer.isAvailableAsync())) return setEstado('no_disponible');
    const permiso = await Pedometer.requestPermissionsAsync();
    if (!permiso.granted) return setEstado('sin_permiso');

    const fecha = aISO(new Date());
    const guardados = await api.getPasos(); // TODO: GET /api/actividad/pasos
    let base = guardados[fecha] || 0;
    if (Platform.OS === 'ios') {
      const inicio = new Date(); inicio.setHours(0, 0, 0, 0);
      base = (await Pedometer.getStepCountAsync(inicio, new Date())).steps;
    }
    setHist(guardados); setHoy(base); setEstado('listo');
    sub.current = Pedometer.watchStepCount(({ steps }) => {
      const total = base + steps;
      setHoy(total);
      if (Date.now() - ultimoGuardado.current > 5000) { ultimoGuardado.current = Date.now(); api.setPasosDia(fecha, total); }
    });
  }, []);

  useEffect(() => {
    const t = setTimeout(iniciar, 0); // arranca fuera del render del efecto
    return () => { clearTimeout(t); sub.current?.remove(); };
  }, [iniciar]);
  const simular = (n) => setHoy((h) => h + n); // solo para demostración en emuladores
  return { estado, hoy, hist, reintentar: iniciar, simular };
}

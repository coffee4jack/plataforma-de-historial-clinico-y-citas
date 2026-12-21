import { createContext, createElement, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// ===== VARIABLES DE TEMA: edita aquí colores, luz de fondo y movimiento =====
export const paletas = {
  dark: { bg: '#070B14', card: 'rgba(17,26,46,0.80)', line: 'rgba(255,255,255,0.09)', ink: '#F2F6FF', mute: '#8EA0BF', accent: '#0A8BFF', ok: '#2DD4A7', warn: '#F5B84B', alert: '#FF5C6C', tab: 'rgba(9,14,27,0.94)' },
  light: { bg: '#F3F7FC', card: 'rgba(255,255,255,0.88)', line: 'rgba(10,30,70,0.10)', ink: '#0B1630', mute: '#5B6B87', accent: '#0A7BEA', ok: '#0E9F7E', warn: '#B7791F', alert: '#D6334A', tab: 'rgba(255,255,255,0.95)' },
};

// Degradado base: de arriba-izquierda hacia abajo-derecha.
export const fondo = {
  colores: { dark: ['#070B14', '#0B1428', '#0A1020'], light: ['#F3F7FC', '#E9F1FB', '#F6F3FF'] },
  start: { x: 0, y: 0 },
  end: { x: 1, y: 1 },
};

// Luz animada: cada color del grupo entra y sale con un fundido lento, cambiando de posición y altura.
export const luz = {
  colores: { dark: ['#0A8BFF', '#7C5CFF', '#22D3EE', '#2DD4A7'], light: ['#7DB8FF', '#B7A6FF', '#8FE3F2', '#9BE8CF'] },
  opacidad: { dark: 0.5, light: 0.55 },
  cicloMs: 56000, // duración de un ciclo completo por todos los colores (más alto = más lento)
  altura: [0.08, 0.7], // rango vertical de la luz (fracción del alto de pantalla)
  tamano: 1.15, // diámetro respecto al ancho de pantalla
};

// Animaciones: sobrias, sin rebote.
export const motion = { duracion: 280, escalonado: 45 };

const Ctx = createContext(null);

export function TemaProvider({ children }) {
  const [modo, setModo] = useState('dark');
  useEffect(() => { AsyncStorage.getItem('tema').then((m) => { if (m === 'dark' || m === 'light') setModo(m); }); }, []);
  const cambiar = useCallback((m) => { setModo(m); AsyncStorage.setItem('tema', m); }, []);
  const valor = useMemo(() => ({ c: paletas[modo], modo, setModo: cambiar }), [modo, cambiar]);
  return createElement(Ctx.Provider, { value: valor }, children);
}
export const useTema = () => useContext(Ctx);

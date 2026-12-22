import { createContext, createElement, useCallback, useContext, useEffect, useMemo, useState } from 'react';
import AsyncStorage from '@react-native-async-storage/async-storage';

// ===== VARIABLES DE TEMA =====
// Claro: página blanca + cards negras + botones azules. Oscuro: negro #0A0A0A + cards grafito + botones azules.
export const paletas = {
  dark: { bg: '#0A0A0A', soft: '#1C1C1E', field: '#1C1C1E', card: '#1C1C1E', line: 'rgba(255,255,255,0.12)', ink: '#F5F5F7', mute: '#A1A1A6', accent: '#0A84FF', ok: '#30D158', warn: '#FF9F0A', alert: '#FF453A', tab: 'rgba(28,28,30,0.94)' },
  light: { bg: '#FFFFFF', soft: '#F5F5F7', field: '#F5F5F7', card: '#0B0B0D', line: '#D2D2D7', ink: '#1D1D1F', mute: '#6E6E73', accent: '#0071E3', ok: '#1E8E3E', warn: '#B7791F', alert: '#D70015', tab: 'rgba(255,255,255,0.94)' },
};
// Dentro de las cards el fondo es oscuro en ambos modos: el texto es claro.
export const enTarjeta = { ink: '#F5F5F7', mute: '#A1A1A6', line: 'rgba(255,255,255,0.14)', field: 'rgba(255,255,255,0.10)', ok: '#30D158', warn: '#FF9F0A', alert: '#FF453A' };

// Degradado base: de arriba-izquierda hacia abajo-derecha.
export const fondo = {
  colores: { dark: ['#0A0A0A', '#0E0E10', '#0A0A0A'], light: ['#FFFFFF', '#FFFFFF', '#F5F5F7'] },
  start: { x: 0, y: 0 },
  end: { x: 1, y: 1 },
};

// Luz animada: cada color entra y sale lentamente, cambiando de posición y altura.
// `activa` decide en qué modo se ve (en el claro se apaga para mantener la página blanca).
export const luz = {
  activa: { dark: true, light: false },
  colores: { dark: ['#0A84FF', '#7C5CFF', '#22D3EE', '#30D158'], light: ['#7DB8FF', '#B7A6FF', '#8FE3F2', '#9BE8CF'] },
  opacidad: { dark: 0.22, light: 0.35 },
  cicloMs: 56000, // más alto = más lento
  altura: [0.08, 0.7], // rango vertical (fracción del alto de pantalla)
  tamano: 1.15, // diámetro respecto al ancho de pantalla
};

// Animaciones: sobrias, sin rebote.
export const motion = { duracion: 280, escalonado: 45 };

const Ctx = createContext(null);

export function TemaProvider({ children }) {
  const [modo, setModo] = useState('light');
  useEffect(() => { AsyncStorage.getItem('tema').then((m) => { if (m === 'dark' || m === 'light') setModo(m); }); }, []);
  const cambiar = useCallback((m) => { setModo(m); AsyncStorage.setItem('tema', m); }, []);
  const valor = useMemo(() => ({ c: paletas[modo], modo, setModo: cambiar }), [modo, cambiar]);
  return createElement(Ctx.Provider, { value: valor }, children);
}
export const useTema = () => useContext(Ctx);

// Todo lo que va dentro de una card lee la paleta clara (texto blanco sobre fondo oscuro).
export function CardTema({ children }) {
  const v = useContext(Ctx);
  const dentro = useMemo(() => ({ ...v, c: { ...v.c, ...enTarjeta } }), [v]);
  return createElement(Ctx.Provider, { value: dentro }, children);
}

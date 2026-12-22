import { createContext, createElement, useContext, useMemo } from 'react';

// ===== VARIABLES DE TEMA =====
// La aplicación usa únicamente el tema claro.
export const paletas = {
  light: { bg: '#FFFFFF', soft: '#F5F5F7', field: '#F5F5F7', card: '#0B0B0D', line: '#D2D2D7', ink: '#1D1D1F', mute: '#6E6E73', accent: '#0071E3', ok: '#1E8E3E', warn: '#B7791F', alert: '#D70015', tab: 'rgba(255,255,255,0.94)' },
};
// Dentro de las cards el fondo es oscuro en ambos modos: el texto es claro.
export const enTarjeta = { ink: '#F5F5F7', mute: '#A1A1A6', line: 'rgba(255,255,255,0.14)', field: 'rgba(255,255,255,0.10)', ok: '#30D158', warn: '#FF9F0A', alert: '#783aff' };

// Degradado base: de arriba-izquierda hacia abajo-derecha.
export const fondo = {
  colores: ['#FFFFFF', '#FFFFFF', '#F5F5F7'],
  start: { x: 0, y: 0 },
  end: { x: 1, y: 1 },
};

// La luz animada permanece apagada para conservar el fondo claro.
export const luz = {
  activa: false,
  colores: ['#7DB8FF', '#B7A6FF', '#8FE3F2', '#9bc9e8'],
  opacidad: 0.35,
  cicloMs: 5600, // más alto = más lento
  altura: [0.08, 0.7], // rango vertical (fracción del alto de pantalla)
  tamano: 1.15, // diámetro respecto al ancho de pantalla
};

// Animaciones: sobrias, sin rebote.
export const motion = { duracion: 280, escalonado: 45 };

const Ctx = createContext(null);

export function TemaProvider({ children }) {
  const valor = useMemo(() => ({ c: paletas.light, modo: 'light' }), []);
  return createElement(Ctx.Provider, { value: valor }, children);
}
export const useTema = () => useContext(Ctx);

// Todo lo que va dentro de una card lee la paleta clara (texto blanco sobre fondo oscuro).
export function CardTema({ children }) {
  const v = useContext(Ctx);
  const dentro = useMemo(() => ({ ...v, c: { ...v.c, ...enTarjeta } }), [v]);
  return createElement(Ctx.Provider, { value: dentro }, children);
}

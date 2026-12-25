import { useWindowDimensions } from 'react-native';
import Svg, { Circle, Line, Path, Text as SvgText } from 'react-native-svg';
import { useTema } from '../theme';
import { dia, mesCorto } from '../utils/fechas';

// Gráfica de líneas (hasta 2 series) para usar dentro de una Tarjeta.
// series: [{ datos: [{ fecha: 'AAAA-MM-DD', valor: n }], color }]
export default function Grafica({ series, alto = 170 }) {
  const { c } = useTema();
  const { width } = useWindowDimensions();
  const W = width - 76; // padding de la pantalla (40) + de la tarjeta (36)
  const izq = 38; const der = 14; const arriba = 14; const abajo = 26;
  const todos = series.flatMap((s) => s.datos);
  if (!todos.length) return null;

  const t = todos.map((d) => new Date(d.fecha).getTime());
  const t0 = Math.min(...t); const t1 = Math.max(...t);
  const v = todos.map((d) => d.valor);
  const margen = (Math.max(...v) - Math.min(...v)) * 0.15 || 1;
  const v0 = Math.min(...v) - margen; const v1 = Math.max(...v) + margen;
  const x = (f) => (t1 === t0 ? izq + (W - izq - der) / 2 : izq + ((new Date(f).getTime() - t0) / (t1 - t0)) * (W - izq - der));
  const y = (val) => arriba + (1 - (val - v0) / (v1 - v0)) * (alto - arriba - abajo);
  const lineas = [0, 0.5, 1].map((p) => v0 + (v1 - v0) * p);
  const f0 = todos.find((d) => new Date(d.fecha).getTime() === t0).fecha;
  const f1 = todos.find((d) => new Date(d.fecha).getTime() === t1).fecha;

  return (
    <Svg width={W} height={alto} accessibilityLabel="Gráfica de evolución">
      {lineas.map((val) => (
        <Line key={val} x1={izq} x2={W - der} y1={y(val)} y2={y(val)} stroke={c.line} strokeWidth={1} />
      ))}
      {lineas.map((val) => (
        <SvgText key={`t${val}`} x={izq - 6} y={y(val) + 4} fontSize="10" fill={c.mute} textAnchor="end">{Math.round(val * 10) / 10}</SvgText>
      ))}
      {series.map((s, i) => {
        const color = s.color ?? (i === 0 ? c.accent : c.mute);
        const d = s.datos.map((p, k) => `${k ? 'L' : 'M'}${x(p.fecha)} ${y(p.valor)}`).join(' ');
        return (
          <Path key={i} d={d} stroke={color} strokeWidth={2.5} fill="none" strokeLinecap="round" strokeLinejoin="round" />
        );
      })}
      {series.map((s, i) => s.datos.map((p) => <Circle key={`${i}${p.fecha}`} cx={x(p.fecha)} cy={y(p.valor)} r={3.5} fill={s.color ?? (i === 0 ? c.accent : c.mute)} />))}
      <SvgText x={izq} y={alto - 6} fontSize="10" fill={c.mute} textAnchor="start">{dia(f0)} {mesCorto(f0)}</SvgText>
      <SvgText x={W - der} y={alto - 6} fontSize="10" fill={c.mute} textAnchor="end">{dia(f1)} {mesCorto(f1)}</SvgText>
    </Svg>
  );
}

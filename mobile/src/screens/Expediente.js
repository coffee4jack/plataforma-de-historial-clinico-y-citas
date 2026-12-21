import { useEffect, useState } from 'react';
import { View, ActivityIndicator } from 'react-native';
import { useTema } from '../theme';
import { Enter } from '../ui/Motion';
import { Pantalla, T, Tarjeta, Segmentos, Insignia, Vacio } from '../ui/kit';
import { api } from '../data/repo';
import { edad, larga } from '../utils/fechas';

const SEC = ['Resumen', 'Consultas', 'Interconsultas', 'Recetas', 'Resultados', 'Historia'];
const FILTRABLES = ['Consultas', 'Interconsultas', 'Recetas', 'Resultados'];

const Fila = ({ a, b }) => (
  <View style={{ flexDirection: 'row', justifyContent: 'space-between', marginTop: 6, gap: 12 }}>
    <T style={{ flex: 1 }}>{a}</T>{b ? <T v="mute">{b}</T> : null}
  </View>
);

export default function Expediente() {
  const { c } = useTema();
  const [e, setE] = useState(null);
  const [sec, setSec] = useState('Resumen');
  const [esp, setEsp] = useState('Todas');
  const [abierta, setAbierta] = useState(null);
  useEffect(() => { api.getExpediente().then(setE); }, []);
  if (!e) return <ActivityIndicator color={c.accent} style={{ marginTop: 40 }} />;

  const p = e.paciente;
  const espDe = (id) => e.consultas.find((x) => x.id === id)?.especialidad;
  const ok = (v) => esp === 'Todas' || v === esp;
  const especialidades = ['Todas', ...new Set(e.consultas.map((x) => x.especialidad))];
  const consultas = e.consultas.filter((x) => ok(x.especialidad));
  const inters = e.interconsultas.filter((x) => ok(x.destino) || ok(x.origen));
  const recetas = e.recetas.filter((x) => ok(espDe(x.consultaId)));
  const resultados = e.resultados.filter((x) => ok(espDe(x.consultaId)));
  const ult = e.signosVitales[0];

  return (
    <Pantalla>
      <Enter>
        <Tarjeta style={{ marginTop: 0 }}>
          <View style={{ flexDirection: 'row', alignItems: 'center', gap: 14 }}>
            <View style={{ width: 52, height: 52, borderRadius: 26, backgroundColor: `${c.accent}26`, alignItems: 'center', justifyContent: 'center' }}>
              <T v="h3" style={{ color: c.accent }}>{p.nombre.split(' ').map((n) => n[0]).slice(0, 2).join('')}</T>
            </View>
            <View style={{ flex: 1 }}>
              <T v="h2">{p.nombre}</T>
              <T v="mute">{p.expediente} · {edad(p.nacimiento)} años · {p.sexo} · {p.tipoSangre}</T>
            </View>
          </View>
          {e.alergias.map((a) => (
            <View key={a.id} style={{ marginTop: 12, padding: 10, borderRadius: 12, backgroundColor: `${c.alert}1F` }}>
              <T style={{ color: c.alert, fontWeight: '700' }}>Alergia: {a.sustancia}</T>
              <T v="mute">{a.reaccion} · {a.gravedad}</T>
            </View>
          ))}
        </Tarjeta>
      </Enter>

      <Enter i={1}><Segmentos opciones={SEC} valor={sec} onChange={setSec} estilo={{ marginTop: 16 }} /></Enter>
      {FILTRABLES.includes(sec) && <Enter i={2}><Segmentos opciones={especialidades} valor={esp} onChange={setEsp} estilo={{ marginTop: 10 }} /></Enter>}

      {sec === 'Resumen' && (
        <>
          <Tarjeta i={2}>
            <T v="h3">Condiciones</T>
            {e.condiciones.map((x) => <Fila key={x.id} a={`${x.nombre} (${x.cie10})`} b={x.estado} />)}
          </Tarjeta>
          <Tarjeta i={3}>
            <T v="h3">Medicación vigente</T>
            {e.recetas.filter((r) => r.estado === 'Vigente').map((r) => <Fila key={r.id} a={`${r.medicamento} ${r.dosis}`} b={r.indicacion} />)}
          </Tarjeta>
          <Tarjeta i={4}>
            <T v="h3">Últimos signos vitales · {larga(ult.fecha)}</T>
            <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 8 }}>
              {[['Presión', ult.pa], ['Pulso', `${ult.fc} lpm`], ['Temp.', `${ult.temp} °C`], ['Peso', `${ult.peso} kg`]].map(([k, v]) => (
                <View key={k} style={{ width: '50%', marginTop: 8 }}><T v="mute">{k}</T><T v="h3">{v}</T></View>
              ))}
            </View>
          </Tarjeta>
        </>
      )}

      {sec === 'Consultas' && (consultas.length ? consultas.map((x, i) => (
        <Tarjeta key={x.id} i={i} onPress={() => setAbierta(abierta === x.id ? null : x.id)}>
          <T v="etq">{larga(x.fecha)} · {x.especialidad}</T>
          <T v="h3">{x.motivo}</T>
          <T v="mute">{x.medico} · {x.institucion}</T>
          {abierta === x.id && (
            <Enter style={{ marginTop: 10 }}>
              <T v="etq">DIAGNÓSTICO ({x.cie10})</T><T>{x.diagnostico}</T>
              <T v="etq" style={{ marginTop: 8 }}>NOTAS</T><T>{x.notas}</T>
              {e.resultados.filter((r) => r.consultaId === x.id).map((r) => <Fila key={r.id} a={`${r.nombre}: ${r.valor}`} b={r.estado} />)}
              {e.recetas.filter((r) => r.consultaId === x.id).map((r) => <Fila key={r.id} a={`Receta: ${r.medicamento} ${r.dosis}`} b={r.estado} />)}
            </Enter>
          )}
        </Tarjeta>
      )) : <Vacio>No hay consultas para este filtro.</Vacio>)}

      {sec === 'Interconsultas' && (inters.length ? inters.map((x, i) => (
        <Tarjeta key={x.id} i={i}>
          <T v="etq">{larga(x.fecha)}</T>
          <T v="h3">{x.origen} → {x.destino}</T>
          <T v="mute">{x.motivo}</T>
          <View style={{ marginTop: 8 }}><Insignia tono={x.estado === 'Atendida' ? 'ok' : 'warn'}>{x.estado}</Insignia></View>
          {x.respuesta && <T style={{ marginTop: 8 }}>{x.respuesta}</T>}
        </Tarjeta>
      )) : <Vacio>No hay interconsultas para este filtro.</Vacio>)}

      {sec === 'Recetas' && (recetas.length ? recetas.map((x, i) => (
        <Tarjeta key={x.id} i={i}>
          <T v="etq">{larga(x.fecha)} · {espDe(x.consultaId)}</T>
          <T v="h3">{x.medicamento} {x.dosis}</T>
          <T v="mute">{x.indicacion} · {x.duracionDias} días · {x.medico}</T>
          <View style={{ marginTop: 8 }}><Insignia tono={x.estado === 'Vigente' ? 'ok' : 'accent'}>{x.estado}</Insignia></View>
        </Tarjeta>
      )) : <Vacio>No hay recetas para este filtro.</Vacio>)}

      {sec === 'Resultados' && (resultados.length ? resultados.map((x, i) => (
        <Tarjeta key={x.id} i={i}>
          <T v="etq">{larga(x.fecha)} · {x.tipo}</T>
          <T v="h3">{x.nombre}</T>
          <T>{x.valor}</T>
          <View style={{ flexDirection: 'row', gap: 8, marginTop: 8, alignItems: 'center' }}>
            <Insignia tono={x.estado === 'Normal' ? 'ok' : 'alert'}>{x.estado}</Insignia>
            {x.referencia && <T v="mute">Ref.: {x.referencia}</T>}
          </View>
        </Tarjeta>
      )) : <Vacio>No hay resultados para este filtro.</Vacio>)}

      {sec === 'Historia' && (
        <>
          <Tarjeta i={2}>
            <T v="h3">Antecedentes</T>
            {e.antecedentes.personales.map((a) => <Fila key={a} a={`Personal: ${a}`} />)}
            {e.antecedentes.familiares.map((a) => <Fila key={a} a={`Familiar · ${a}`} />)}
          </Tarjeta>
          <Tarjeta i={3}>
            <T v="h3">Vacunas</T>
            {e.vacunas.map((v) => <Fila key={v.nombre} a={v.nombre} b={larga(v.fecha)} />)}
          </Tarjeta>
          <Tarjeta i={4}>
            <T v="h3">Signos vitales</T>
            {e.signosVitales.map((s) => <Fila key={s.fecha} a={`${larga(s.fecha)}`} b={`${s.pa} · ${s.fc} lpm · ${s.peso} kg`} />)}
          </Tarjeta>
        </>
      )}
    </Pantalla>
  );
}

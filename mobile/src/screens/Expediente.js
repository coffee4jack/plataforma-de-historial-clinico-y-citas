import { useEffect, useState } from 'react';
import { ScrollView, Text, ActivityIndicator, StyleSheet } from 'react-native';
import { c } from '../theme';
import { Enter, Tap } from '../ui/Motion';
import { api } from '../data/repo';

const SECCIONES = ['Consultas', 'Interconsultas', 'Recetas', 'Resultados'];

const Chip = ({ activo, children, onPress }) => (
  <Tap onPress={onPress} style={[s.chip, activo && s.chipOn]}>
    <Text style={{ color: activo ? c.white : c.ink, fontWeight: '600', fontSize: 13 }}>{children}</Text>
  </Tap>
);

export default function Expediente() {
  const [exp, setExp] = useState(null);
  const [sec, setSec] = useState('Consultas');
  const [esp, setEsp] = useState('Todas');
  const [abierta, setAbierta] = useState(null);
  useEffect(() => { api.getExpediente().then(setExp); }, []);
  if (!exp) return <ActivityIndicator color={c.jade} style={{ marginTop: 40 }} />;

  const especialidades = ['Todas', ...new Set(exp.consultas.map((x) => x.especialidad))];
  const ok = (e) => esp === 'Todas' || e === esp;
  const consultas = exp.consultas.filter((x) => ok(x.especialidad));
  const inters = exp.interconsultas.filter((x) => ok(x.destino) || ok(x.origen));
  const recetas = consultas.flatMap((x) => x.recetas.map((r) => ({ ...r, fecha: x.fecha, especialidad: x.especialidad, medico: x.medico })));
  const resultados = consultas.flatMap((x) => x.resultados.map((r) => ({ ...r, fecha: x.fecha, especialidad: x.especialidad })));
  const vacio = <Enter><Text style={{ color: c.mute, marginTop: 20 }}>No hay registros para este filtro.</Text></Enter>;

  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Enter><ScrollView horizontal showsHorizontalScrollIndicator={false}>
        {SECCIONES.map((x) => <Chip key={x} activo={sec === x} onPress={() => setSec(x)}>{x}</Chip>)}
      </ScrollView></Enter>
      <Enter i={1}><ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 10 }}>
        {especialidades.map((x) => <Chip key={x} activo={esp === x} onPress={() => setEsp(x)}>{x}</Chip>)}
      </ScrollView></Enter>

      {sec === 'Consultas' && (consultas.length ? consultas.map((x, i) => (
        <Enter key={x.id} i={i}>
          <Tap style={s.card} onPress={() => setAbierta(abierta === x.id ? null : x.id)}>
            <Text style={s.meta}>{x.fecha} · {x.especialidad}</Text>
            <Text style={s.tit}>{x.motivo}</Text>
            <Text style={s.sub}>{x.medico} · {x.institucion}</Text>
            {abierta === x.id && (
              <Enter style={{ marginTop: 10 }}>
                <Text style={s.lbl}>Diagnóstico</Text><Text style={s.txt}>{x.diagnostico}</Text>
                <Text style={s.lbl}>Notas</Text><Text style={s.txt}>{x.notas}</Text>
                {x.resultados.length > 0 && <Text style={s.lbl}>Resultados</Text>}
                {x.resultados.map((r) => <Text key={r.id} style={s.txt}>• {r.nombre}: {r.valor}</Text>)}
                {x.recetas.length > 0 && <Text style={s.lbl}>Recetas</Text>}
                {x.recetas.map((r) => <Text key={r.id} style={s.txt}>• {r.medicamento} {r.dosis} · {r.indicacion}</Text>)}
              </Enter>
            )}
          </Tap>
        </Enter>
      )) : vacio)}

      {sec === 'Interconsultas' && (inters.length ? inters.map((x, i) => (
        <Enter key={x.id} i={i} style={s.card}>
          <Text style={s.meta}>{x.fecha}</Text>
          <Text style={s.tit}>{x.origen} → {x.destino}</Text>
          <Text style={s.sub}>{x.motivo}</Text>
          <Text style={[s.estado, x.estado === 'Atendida' && { color: c.jade }]}>{x.estado}</Text>
          {x.respuesta && <Text style={s.txt}>{x.respuesta}</Text>}
        </Enter>
      )) : vacio)}

      {sec === 'Recetas' && (recetas.length ? recetas.map((x, i) => (
        <Enter key={x.id} i={i} style={s.card}>
          <Text style={s.meta}>{x.fecha} · {x.especialidad}</Text>
          <Text style={s.tit}>{x.medicamento} {x.dosis}</Text>
          <Text style={s.sub}>{x.indicacion} · {x.medico}</Text>
        </Enter>
      )) : vacio)}

      {sec === 'Resultados' && (resultados.length ? resultados.map((x, i) => (
        <Enter key={x.id} i={i} style={s.card}>
          <Text style={s.meta}>{x.fecha} · {x.especialidad}</Text>
          <Text style={s.tit}>{x.nombre}</Text>
          <Text style={s.sub}>{x.valor}</Text>
        </Enter>
      )) : vacio)}
    </ScrollView>
  );
}
const s = StyleSheet.create({
  chip: { paddingVertical: 8, paddingHorizontal: 14, borderRadius: 20, backgroundColor: c.glass, marginRight: 8, borderWidth: 1, borderColor: c.line },
  chipOn: { backgroundColor: c.jade, borderColor: c.jade },
  card: { backgroundColor: c.glass, borderRadius: 14, padding: 14, marginTop: 12, borderLeftWidth: 4, borderLeftColor: c.jade },
  meta: { color: c.mute, fontSize: 12, marginBottom: 2 }, tit: { fontWeight: '700', color: c.ink, fontSize: 16 }, sub: { color: c.mute, marginTop: 2 },
  lbl: { color: c.jade, fontWeight: '700', marginTop: 8 }, txt: { color: c.ink, marginTop: 2 },
  estado: { marginTop: 6, color: c.alert, fontWeight: '700', fontSize: 12 },
});

import { useEffect, useState } from 'react';
import { View, Alert, ScrollView } from 'react-native';
import { useTema } from '../theme';
import { Enter } from '../ui/Motion';
import { Pantalla, T, Tarjeta, Boton, Chip, Segmentos, Insignia, BloqueFecha, Vacio } from '../ui/kit';
import { api } from '../data/repo';
import { doctores } from '../data/mock';
import { mesAnio, proximosDias } from '../utils/fechas';

const SEG = ['Próximas', 'Pasadas', 'Agendar'];
const TONO = { Programada: 'accent', Completada: 'ok', Cancelada: 'alert' };

export default function Citas({ citas, onAgendar }) {
  const { c } = useTema();
  const [seg, setSeg] = useState('Próximas');
  const [exp, setExp] = useState(null);
  const [esp, setEsp] = useState('Todas');
  const [doc, setDoc] = useState(null);
  const [dia, setDia] = useState(null);
  const [hora, setHora] = useState(null);
  useEffect(() => { api.getExpediente().then(setExp); }, []);

  const proximas = citas.filter((x) => x.estado === 'Programada').sort((a, b) => (a.fecha + a.hora).localeCompare(b.fecha + b.hora));
  const pasadas = citas.filter((x) => x.estado !== 'Programada');
  const grupos = pasadas.reduce((acc, x) => { const k = mesAnio(x.fecha); (acc[k] = acc[k] || []).push(x); return acc; }, {});
  const consulta = (id) => exp?.consultas.find((x) => x.id === id);
  const cuenta = (lista, id) => (exp ? exp[lista].filter((x) => x.consultaId === id).length : 0);

  const especialidades = ['Todas', ...new Set(doctores.map((d) => d.especialidad))];
  const medicos = doctores.filter((d) => esp === 'Todas' || d.especialidad === esp);

  const confirmar = async () => {
    await onAgendar({ id: `cita-${Date.now()}`, fecha: dia, hora, doctor: doc.nombre, especialidad: doc.especialidad, institucion: doc.institucion, estado: 'Programada', pagada: true, consultaId: null }); // TODO: POST /api/citas + /api/pagos
    Alert.alert('Cita confirmada', `${doc.nombre}, ${dia} a las ${hora}. Pago de L ${doc.precio} registrado.`);
    setDoc(null); setDia(null); setHora(null); setSeg('Próximas');
  };

  const Cita = ({ x, i, detalle }) => {
    const con = detalle ? consulta(x.consultaId) : null;
    return (
      <Tarjeta i={i}>
        <View style={{ flexDirection: 'row' }}>
          <BloqueFecha iso={x.fecha} />
          <View style={{ flex: 1 }}>
            <T v="h3">{x.doctor}</T>
            <T v="mute">{x.especialidad} · {x.institucion} · {x.hora}</T>
            <View style={{ flexDirection: 'row', gap: 6, marginTop: 8 }}>
              <Insignia tono={TONO[x.estado]}>{x.estado}</Insignia>
              {x.pagada && x.estado !== 'Cancelada' && <Insignia tono="ok">Pagada</Insignia>}
            </View>
          </View>
        </View>
        {con && (
          <View style={{ marginTop: 12, paddingTop: 12, borderTopWidth: 1, borderTopColor: c.line }}>
            <T v="etq">Consulta</T>
            <T>{con.motivo}</T>
            <T v="mute">Diagnóstico: {con.diagnostico}</T>
            <T v="mute" style={{ marginTop: 4 }}>{cuenta('recetas', con.id)} receta(s) · {cuenta('resultados', con.id)} resultado(s)</T>
          </View>
        )}
      </Tarjeta>
    );
  };

  return (
    <Pantalla>
      <Enter><Segmentos opciones={SEG} valor={seg} onChange={setSeg} /></Enter>

      {seg === 'Próximas' && (proximas.length ? proximas.map((x, i) => <Cita key={x.id} x={x} i={i} />) : <Vacio>No tienes citas próximas.</Vacio>)}

      {seg === 'Pasadas' && (pasadas.length ? Object.entries(grupos).map(([mes, lista], g) => (
        <View key={mes}>
          <Enter i={g}><T v="etq" style={{ marginTop: 20 }}>{mes.toUpperCase()}</T></Enter>
          {lista.map((x, i) => <Cita key={x.id} x={x} i={i} detalle />)}
        </View>
      )) : <Vacio>Aún no hay citas pasadas.</Vacio>)}

      {seg === 'Agendar' && (
        <>
          <Enter i={1}><T v="h3" style={{ marginTop: 18 }}>1. Especialidad y médico</T></Enter>
          <Segmentos opciones={especialidades} valor={esp} onChange={(v) => { setEsp(v); setDoc(null); }} estilo={{ marginTop: 10 }} />
          {medicos.map((d, i) => (
            <Tarjeta key={d.id} i={i + 2} onPress={() => { setDoc(d); setHora(null); }} style={doc?.id === d.id ? { borderColor: c.accent } : null}>
              <T v="h3">{d.nombre}</T>
              <T v="mute">{d.especialidad} · {d.institucion} · L {d.precio}</T>
            </Tarjeta>
          ))}
          {doc && (
            <Enter>
              <T v="h3" style={{ marginTop: 20 }}>2. Fecha</T>
              <ScrollView horizontal showsHorizontalScrollIndicator={false} style={{ marginTop: 10 }}>
                {proximosDias(7).map((d) => <Chip key={d.iso} activo={dia === d.iso} onPress={() => setDia(d.iso)}>{`${d.etiqueta} ${d.num}`}</Chip>)}
              </ScrollView>
              <T v="h3" style={{ marginTop: 20 }}>3. Hora</T>
              <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 10 }}>
                {doc.horas.map((h) => <Chip key={h} activo={hora === h} onPress={() => setHora(h)}>{h}</Chip>)}
              </View>
            </Enter>
          )}
          {doc && dia && hora && <Enter><Boton onPress={confirmar} style={{ marginTop: 24 }}>Pagar L {doc.precio} y confirmar</Boton></Enter>}
        </>
      )}
    </Pantalla>
  );
}

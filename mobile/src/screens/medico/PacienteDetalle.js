import { useCallback, useState } from 'react';
import { View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Enter } from '../../ui/Motion';
import { Pantalla, T, Tarjeta, Boton, Insignia } from '../../ui/kit';
import { api } from '../../data/repo';
import { pacientes } from '../../data/mock';
import { larga } from '../../utils/fechas';

export default function PacienteDetalle({ route, navigation }) {
  const { id } = route.params;
  const p = pacientes.find((x) => x.id === id);
  const [e, setE] = useState(null);
  const [propias, setPropias] = useState([]);
  useFocusEffect(useCallback(() => {
    api.listConsultasMedico(id).then(setPropias);
    if (id === 1) api.getExpediente().then(setE); // solo el paciente 1 tiene expediente de demostración
  }, [id]));
  if (!p) return null;

  return (
    <Pantalla>
      <Enter><T v="h1">{p.nombre}</T><T v="mute">{p.edad} años · Última consulta {larga(p.ultima)}</T></Enter>
      <Enter i={1}><Boton onPress={() => navigation.navigate('NuevaConsulta', { pacienteId: id })} style={{ marginTop: 16 }}>Nueva consulta</Boton></Enter>

      <Tarjeta i={2}>
        <T v="h3">Resumen clínico</T>
        <T style={{ marginTop: 6 }}>Alergias: {p.alergias}</T>
        <T>Condiciones: {p.condiciones}</T>
      </Tarjeta>

      {e && (
        <>
          <Tarjeta i={3}>
            <T v="h3">Medicación vigente</T>
            {e.recetas.filter((r) => r.estado === 'Vigente').map((r) => <T key={r.id} style={{ marginTop: 6 }}>{r.medicamento} {r.dosis} · {r.indicacion}</T>)}
          </Tarjeta>
          <Tarjeta i={4}>
            <T v="h3">Últimas consultas</T>
            {e.consultas.slice(0, 3).map((x) => (
              <View key={x.id} style={{ marginTop: 10 }}>
                <T v="etq">{larga(x.fecha)} · {x.especialidad}</T>
                <T>{x.motivo}</T>
                <T v="mute">{x.diagnostico}</T>
              </View>
            ))}
          </Tarjeta>
        </>
      )}
      {id !== 1 && <Tarjeta i={3}><T v="mute">Este paciente no tiene expediente de demostración.</T></Tarjeta>}

      {propias.length > 0 && <Enter i={5}><T v="h3" style={{ marginTop: 22 }}>Registradas por ti</T></Enter>}
      {propias.map((x, i) => (
        <Tarjeta key={x.id} i={i + 6}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between' }}><T v="etq">{larga(x.fecha)}</T><Insignia tono="accent">Local</Insignia></View>
          <T v="h3">{x.motivo}</T>
          <T v="mute">{x.diagnostico}{x.cie10 ? ` (${x.cie10})` : ''}</T>
          {x.receta?.medicamento ? <T style={{ marginTop: 6 }}>Receta: {x.receta.medicamento} {x.receta.dosis}</T> : null}
          {x.interconsulta?.especialidad ? <T>Interconsulta: {x.interconsulta.especialidad}</T> : null}
        </Tarjeta>
      ))}
    </Pantalla>
  );
}

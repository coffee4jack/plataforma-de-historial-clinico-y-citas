import { useCallback, useState } from 'react';
import { View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useTema } from '../../theme';
import { Enter } from '../../ui/Motion';
import { Pantalla, T, Tarjeta, Chip, Insignia, Vacio } from '../../ui/kit';
import { COL_TARJETA } from '../../ui/extras';
import { api } from '../../data/repo';
import { aISO } from '../../utils/fechas';

const horarios = (h) => (h >= 24 ? ['08:00'] : Array.from({ length: Math.floor(14 / h) + 1 }, (_, k) => `${String(8 + k * h).padStart(2, '0')}:00`));

export default function Medicacion() {
  const { c } = useTema();
  const [meds, setMeds] = useState([]);
  const [tomas, setTomas] = useState({});
  const hoy = aISO(new Date());

  const cargar = useCallback(async () => {
    const [e, docs, t] = await Promise.all([api.getExpediente(), api.listDocs(), api.getTomas()]);
    const recetas = e.recetas.filter((r) => r.estado === 'Vigente').map((r) => ({ id: r.id, medicamento: r.medicamento, dosis: r.dosis, indicacion: r.indicacion, cadaHoras: r.cadaHoras ?? 24, origen: `Receta de ${r.medico}` }));
    const escaneadas = docs.flatMap((d) => (d.recordatorios ?? []).map((r) => ({ id: `${d.id}-${r.medicamento}`, medicamento: r.medicamento, dosis: r.dosis, indicacion: `Cada ${r.cadaHoras} horas${r.dias ? ` por ${r.dias} días` : ''}`, cadaHoras: r.cadaHoras, origen: 'Documento escaneado' })));
    setMeds([...recetas, ...escaneadas]); setTomas(t);
  }, []);
  useFocusEffect(useCallback(() => { cargar(); }, [cargar]));

  const clave = (m, h) => `${hoy}|${m.id}|${h}`;
  const total = meds.reduce((n, m) => n + horarios(m.cadaHoras).length, 0);
  const tomadas = meds.reduce((n, m) => n + horarios(m.cadaHoras).filter((h) => tomas[clave(m, h)]).length, 0);
  const alternar = async (m, h) => { const k = clave(m, h); const v = !tomas[k]; setTomas((p) => ({ ...p, [k]: v })); await api.setToma(k, v); };

  return (
    <Pantalla>
      <Enter><T v="mute">Marca cada toma cuando la hagas.</T></Enter>
      <Tarjeta i={1}>
        <T v="etq">HOY</T>
        <T v="h1" style={{ fontSize: 32 }}>{tomadas} de {total} tomas</T>
        <View style={{ height: 8, borderRadius: 4, backgroundColor: c.line, marginTop: 10, overflow: 'hidden' }}>
          <View style={{ width: `${total ? (tomadas / total) * 100 : 0}%`, height: 8, backgroundColor: c.accent }} />
        </View>
      </Tarjeta>
      {meds.length === 0 && <Vacio>No tienes medicamentos vigentes. Escanea una receta en Documentos.</Vacio>}
      {meds.map((m, i) => (
        <Tarjeta key={m.id} i={i + 2}>
          <T v="h3">{m.medicamento} {m.dosis}</T>
          <T v="mute">{m.indicacion}</T>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', marginTop: 12 }}>
            {horarios(m.cadaHoras).map((h) => <Chip key={h} activo={!!tomas[clave(m, h)]} colores={COL_TARJETA} onPress={() => alternar(m, h)}>{`${tomas[clave(m, h)] ? '✓ ' : ''}${h}`}</Chip>)}
          </View>
          <View style={{ marginTop: 6 }}><Insignia tono="accent">{m.origen}</Insignia></View>
        </Tarjeta>
      ))}
    </Pantalla>
  );
}

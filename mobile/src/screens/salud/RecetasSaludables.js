import { useState } from 'react';
import { View } from 'react-native';
import { Enter } from '../../ui/Motion';
import { Pantalla, T, Tarjeta, Segmentos, Insignia } from '../../ui/kit';
import recetas from '../../data/recetas.json';

const ETIQUETAS = ['Todas', ...new Set(recetas.flatMap((r) => r.etiquetas))];

export default function RecetasSaludables() {
  const [tag, setTag] = useState('Todas');
  const [abierta, setAbierta] = useState(null);
  const lista = recetas.filter((r) => tag === 'Todas' || r.etiquetas.includes(tag));
  return (
    <Pantalla>
      <Enter><T v="mute">Ideas sencillas con ingredientes de la región. Si tienes una condición de salud, consulta a tu médico o nutricionista.</T></Enter>
      <Enter i={1}><Segmentos opciones={ETIQUETAS} valor={tag} onChange={setTag} estilo={{ marginTop: 14 }} /></Enter>
      {lista.map((r, i) => (
        <Tarjeta key={r.id} i={i + 2} onPress={() => setAbierta(abierta === r.id ? null : r.id)}>
          <T v="etq">{r.tiempo} · {r.porciones} porciones</T>
          <T v="h3">{r.titulo}</T>
          <View style={{ flexDirection: 'row', flexWrap: 'wrap', gap: 6, marginTop: 8 }}>{r.etiquetas.map((e) => <Insignia key={e}>{e}</Insignia>)}</View>
          {abierta === r.id && (
            <Enter style={{ marginTop: 12 }}>
              <T v="etq">INGREDIENTES</T>
              {r.ingredientes.map((x) => <T key={x} style={{ marginTop: 2 }}>• {x}</T>)}
              <T v="etq" style={{ marginTop: 10 }}>PREPARACIÓN</T>
              {r.pasos.map((x, k) => <T key={x} style={{ marginTop: 2 }}>{k + 1}. {x}</T>)}
            </Enter>
          )}
        </Tarjeta>
      ))}
    </Pantalla>
  );
}

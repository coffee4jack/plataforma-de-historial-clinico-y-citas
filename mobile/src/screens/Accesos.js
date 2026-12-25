import { useEffect, useState } from 'react';
import { Alert, View } from 'react-native';
import { Enter } from '../ui/Motion';
import { Pantalla, T, Tarjeta, Boton, Insignia } from '../ui/kit';
import { api } from '../data/repo';
import { larga } from '../utils/fechas';

export default function Accesos() {
  const [lista, setLista] = useState([]);
  useEffect(() => { api.getExpediente().then((e) => setLista([...e.accesos].sort((a, b) => (b.fecha + b.hora).localeCompare(a.fecha + a.hora)))); }, []);
  return (
    <Pantalla>
      <Enter><T v="mute">Cada vez que alguien abre tu expediente queda registrado aquí.</T></Enter>
      {lista.map((x, i) => (
        <Tarjeta key={x.id} i={i + 1}>
          <View style={{ flexDirection: 'row', justifyContent: 'space-between', alignItems: 'center' }}>
            <T v="etq">{larga(x.fecha)} · {x.hora}</T>
            <Insignia tono={x.rol === 'Médico' ? 'ok' : 'accent'}>{x.rol}</Insignia>
          </View>
          <T v="h3" style={{ marginTop: 4 }}>{x.quien}</T>
          <T v="mute">{x.institucion}</T>
          <T style={{ marginTop: 6 }}>{x.motivo}</T>
        </Tarjeta>
      ))}
      <Enter i={lista.length + 2}>
        <Boton suave style={{ marginTop: 20 }} onPress={() => Alert.alert('Reporte registrado', 'Demostración: en la versión real se avisará al equipo de seguridad de la institución.')}>¿No reconoces un acceso? Reportarlo</Boton>
      </Enter>
    </Pantalla>
  );
}

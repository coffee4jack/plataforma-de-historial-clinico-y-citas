import { useCallback, useState } from 'react';
import { Alert } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { Enter } from '../ui/Motion';
import { Pantalla, T, Tarjeta } from '../ui/kit';
import { Interruptor } from '../ui/extras';
import { api } from '../data/repo';
import { larga } from '../utils/fechas';

export default function Consentimientos() {
  const [lista, setLista] = useState([]);
  const cargar = useCallback(() => api.getExpediente().then((e) => setLista(e.consentimientos)), []);
  useFocusEffect(useCallback(() => { cargar(); }, [cargar]));

  const cambiar = (x, valor) => {
    const aplicar = async () => { await api.setConsentimiento(x.id, valor); cargar(); };
    if (valor) return aplicar();
    Alert.alert('Dejar de compartir', `${x.institucion} ya no podrá ver tu expediente. En emergencias solo se mostrará tu ficha crítica.`, [
      { text: 'Cancelar', style: 'cancel' },
      { text: 'Dejar de compartir', style: 'destructive', onPress: aplicar },
    ]);
  };

  return (
    <Pantalla>
      <Enter><T v="mute">Tú decides qué instituciones pueden ver tu expediente. Puedes cambiarlo cuando quieras.</T></Enter>
      <Tarjeta i={1}>
        {lista.map((x, i) => (
          <Interruptor key={x.id} separador={i > 0} valor={x.acceso} onChange={(v) => cambiar(x, v)} titulo={x.institucion} detalle={x.acceso ? `Comparte desde ${x.desde ? larga(x.desde) : 'hoy'}` : 'No comparte'} />
        ))}
      </Tarjeta>
      <Enter i={2}><T v="mute" style={{ marginTop: 14, fontSize: 12 }}>Demostración: estos permisos se guardan solo en este teléfono. En la versión real los aplicará el servidor.</T></Enter>
    </Pantalla>
  );
}

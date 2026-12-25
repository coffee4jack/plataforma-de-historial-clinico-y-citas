import { useState } from 'react';
import { useNavigation } from '@react-navigation/native';
import { Enter } from '../../ui/Motion';
import { Pantalla, T, Tarjeta, Campo, Boton } from '../../ui/kit';
import { pacientes } from '../../data/mock';

export default function Pacientes() {
  const navigation = useNavigation();
  const [q, setQ] = useState('');
  const [abierto, setAbierto] = useState(null);
  const lista = pacientes.filter((p) => p.nombre.toLowerCase().includes(q.toLowerCase())); // TODO: GET /api/pacientes?q=
  return (
    <Pantalla>
      <Enter><Campo placeholder="Buscar paciente" value={q} onChangeText={setQ} /></Enter>
      {lista.map((p, i) => (
        <Tarjeta key={p.id} i={i + 1} style={{ marginTop: 0, marginBottom: 12 }} onPress={() => setAbierto(abierto === p.id ? null : p.id)}>
          <T v="h3">{p.nombre} · {p.edad} años</T>
          {abierto === p.id && (
            <Enter style={{ marginTop: 8 }}>
              <T>Alergias: {p.alergias}</T>
              <T>Condiciones: {p.condiciones}</T>
              <T v="mute">Última consulta: {p.ultima}</T>
              <Boton onPress={() => navigation.navigate('PacienteDetalle', { id: p.id })} style={{ marginTop: 12 }}>Abrir ficha</Boton>
            </Enter>
          )}
        </Tarjeta>
      ))}
    </Pantalla>
  );
}

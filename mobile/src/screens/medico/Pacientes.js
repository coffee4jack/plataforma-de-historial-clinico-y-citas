import { useState } from 'react';
import { ScrollView, Text, TextInput, StyleSheet } from 'react-native';
import { c } from '../../theme';
import { Enter, Tap } from '../../ui/Motion';
import { pacientes } from '../../data/mock';

export default function Pacientes() {
  const [q, setQ] = useState('');
  const [abierto, setAbierto] = useState(null);
  const lista = pacientes.filter((p) => p.nombre.toLowerCase().includes(q.toLowerCase())); // TODO: GET /api/pacientes?q=
  return (
    <ScrollView contentContainerStyle={{ padding: 20 }}>
      <Enter><TextInput style={s.input} placeholder="Buscar paciente" placeholderTextColor={c.mute} value={q} onChangeText={setQ} /></Enter>
      {lista.map((p, i) => (
        <Enter key={p.id} i={i + 1}>
          <Tap style={s.card} onPress={() => setAbierto(abierto === p.id ? null : p.id)}>
            <Text style={s.nom}>{p.nombre} · {p.edad} años</Text>
            {abierto === p.id && (
              <Enter>
                <Text style={s.l}>Alergias: {p.alergias}</Text>
                <Text style={s.l}>Condiciones: {p.condiciones}</Text>
                <Text style={s.l}>Última consulta: {p.ultima}</Text>
              </Enter>
            )}
          </Tap>
        </Enter>
      ))}
    </ScrollView>
  );
}
const s = StyleSheet.create({
  input: { backgroundColor: c.glass, borderWidth: 1, borderColor: c.line, borderRadius: 14, padding: 14, marginBottom: 12, fontSize: 16, color: c.ink },
  card: { backgroundColor: c.glass, borderRadius: 14, padding: 14, marginBottom: 10 }, nom: { fontWeight: '700', color: c.ink, fontSize: 16 }, l: { color: c.ink, marginTop: 6 },
});

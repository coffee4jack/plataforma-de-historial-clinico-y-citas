import { useState } from 'react';
import { Alert, View } from 'react-native';
import { useTema } from '../../theme';
import { Enter } from '../../ui/Motion';
import { Pantalla, T, Boton, Campo, Segmentos } from '../../ui/kit';
import { api } from '../../data/repo';
import { aISO } from '../../utils/fechas';

const ESPECIALIDADES = ['Ninguna', 'Cardiología', 'Dermatología', 'Nutrición', 'Pediatría', 'Ginecología'];
const largo = { multiline: true, numberOfLines: 3, textAlignVertical: 'top', style: { minHeight: 84 } };

// Formulario estructurado: cada campo será una columna en la base de datos (gráficas y búsqueda futura).
export default function NuevaConsulta({ route, navigation }) {
  const { c } = useTema();
  const [f, setF] = useState({ motivo: '', sintomas: '', pa: '', fc: '', temp: '', peso: '', diagnostico: '', cie10: '', plan: '', medicamento: '', dosis: '', indicacion: '', dias: '', especialidad: 'Ninguna', motivoInter: '' });
  const [error, setError] = useState('');
  const set = (k) => (v) => setF((x) => ({ ...x, [k]: v }));

  const guardar = async () => {
    if (!f.motivo.trim() || !f.diagnostico.trim()) return setError('El motivo y el diagnóstico son obligatorios.');
    if (f.cie10 && !/^[A-Za-z]\d{2}(\.\d{1,2})?$/.test(f.cie10.trim())) return setError('El código CIE-10 tiene el formato I10 o L25.9.');
    if (f.pa && !/^\d{2,3}\/\d{2,3}$/.test(f.pa.trim())) return setError('La presión se escribe como 120/80.');
    setError('');
    await api.addConsultaMedico({
      pacienteId: route.params.pacienteId, fecha: aISO(new Date()), motivo: f.motivo.trim(), sintomas: f.sintomas.trim(),
      signos: { pa: f.pa.trim(), fc: f.fc, temp: f.temp, peso: f.peso },
      diagnostico: f.diagnostico.trim(), cie10: f.cie10.trim().toUpperCase(), plan: f.plan.trim(),
      receta: f.medicamento.trim() ? { medicamento: f.medicamento.trim(), dosis: f.dosis.trim(), indicacion: f.indicacion.trim(), dias: f.dias } : null,
      interconsulta: f.especialidad !== 'Ninguna' ? { especialidad: f.especialidad, motivo: f.motivoInter.trim() } : null,
    });
    Alert.alert('Consulta guardada', 'Demostración: se guardó solo en este teléfono.');
    navigation.goBack();
  };

  return (
    <Pantalla>
      <Enter><T v="mute">Completa los campos: quedarán estructurados para gráficas y búsquedas.</T></Enter>
      <T v="h3" style={{ marginVertical: 12 }}>Motivo y síntomas</T>
      <Campo placeholder="Motivo de consulta *" value={f.motivo} onChangeText={set('motivo')} />
      <Campo placeholder="Síntomas y antecedentes" value={f.sintomas} onChangeText={set('sintomas')} {...largo} />
      <T v="h3" style={{ marginVertical: 12 }}>Signos vitales</T>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <View style={{ flex: 1 }}><Campo placeholder="Presión 120/80" keyboardType="numbers-and-punctuation" value={f.pa} onChangeText={set('pa')} /></View>
        <View style={{ flex: 1 }}><Campo placeholder="Pulso (lpm)" keyboardType="number-pad" value={f.fc} onChangeText={set('fc')} /></View>
      </View>
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <View style={{ flex: 1 }}><Campo placeholder="Temp. (°C)" keyboardType="decimal-pad" value={f.temp} onChangeText={set('temp')} /></View>
        <View style={{ flex: 1 }}><Campo placeholder="Peso (kg)" keyboardType="decimal-pad" value={f.peso} onChangeText={set('peso')} /></View>
      </View>
      <T v="h3" style={{ marginVertical: 12 }}>Diagnóstico y plan</T>
      <Campo placeholder="Diagnóstico *" value={f.diagnostico} onChangeText={set('diagnostico')} />
      <Campo placeholder="Código CIE-10 (ej. I10)" autoCapitalize="characters" value={f.cie10} onChangeText={set('cie10')} />
      <Campo placeholder="Plan y notas" value={f.plan} onChangeText={set('plan')} {...largo} />
      <T v="h3" style={{ marginVertical: 12 }}>Receta</T>
      <Campo placeholder="Medicamento" value={f.medicamento} onChangeText={set('medicamento')} />
      <View style={{ flexDirection: 'row', gap: 10 }}>
        <View style={{ flex: 1 }}><Campo placeholder="Dosis" value={f.dosis} onChangeText={set('dosis')} /></View>
        <View style={{ flex: 1 }}><Campo placeholder="Días" keyboardType="number-pad" value={f.dias} onChangeText={set('dias')} /></View>
      </View>
      <Campo placeholder="Indicación (ej. cada 8 horas)" value={f.indicacion} onChangeText={set('indicacion')} />
      <T v="h3" style={{ marginVertical: 12 }}>Interconsulta</T>
      <Segmentos opciones={ESPECIALIDADES} valor={f.especialidad} onChange={set('especialidad')} estilo={{ marginBottom: 12 }} />
      {f.especialidad !== 'Ninguna' && <Campo placeholder="Motivo de la interconsulta" value={f.motivoInter} onChangeText={set('motivoInter')} />}
      {!!error && <T style={{ color: c.alert, marginBottom: 10 }}>{error}</T>}
      <Boton onPress={guardar}>Guardar consulta</Boton>
    </Pantalla>
  );
}

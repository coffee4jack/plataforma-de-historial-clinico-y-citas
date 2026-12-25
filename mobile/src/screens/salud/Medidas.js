import { useCallback, useState } from 'react';
import { Alert, View } from 'react-native';
import { useFocusEffect } from '@react-navigation/native';
import { useTema } from '../../theme';
import { Enter } from '../../ui/Motion';
import { Pantalla, T, Tarjeta, Boton, Campo, Segmentos, Insignia, Vacio } from '../../ui/kit';
import Grafica from '../../ui/Grafica';
import { api } from '../../data/repo';
import { aISO, larga } from '../../utils/fechas';

const TIPOS = { Peso: ['peso', 'kg', 2, 400], Estatura: ['estatura', 'cm', 30, 250], Presión: ['presion', 'mmHg', 50, 260], Glucosa: ['glucosa', 'mg/dL', 20, 700], Pulso: ['pulso', 'lpm', 20, 250] };
const RANGOS = { Mes: 31, '3 meses': 92, Todo: 36500 };
const num = (s) => Number(String(s).replace(',', '.'));

export default function Medidas() {
  const { c } = useTema();
  const [e, setE] = useState(null);
  const [nombre, setNombre] = useState('Peso');
  const [rango, setRango] = useState('3 meses');
  const [abierto, setAbierto] = useState(false);
  const [v1, setV1] = useState('');
  const [v2, setV2] = useState('');
  const cargar = useCallback(() => api.getExpediente().then(setE), []);
  useFocusEffect(useCallback(() => { cargar(); }, [cargar]));

  const [tipo, unidad, lo, hi] = TIPOS[nombre];
  const de = (t) => (e ? e.medidas.filter((m) => m.tipo === t).sort((a, b) => a.fecha.localeCompare(b.fecha)) : []);
  const serie = de(tipo);
  const ultima = serie.at(-1);
  const corte = ultima ? new Date(new Date(ultima.fecha).getTime() - RANGOS[rango] * 86400000).toISOString().slice(0, 10) : '';
  const visibles = serie.filter((m) => m.fecha >= corte);
  const cambio = visibles.length > 1 ? visibles.at(-1).valor - visibles[0].valor : 0;
  const peso = de('peso').at(-1)?.valor;
  const estatura = de('estatura').at(-1)?.valor;
  const imc = peso && estatura ? peso / (estatura / 100) ** 2 : null;
  const categoria = imc === null ? '' : imc < 18.5 ? 'Por debajo del rango habitual' : imc < 25 ? 'Dentro del rango habitual' : imc < 30 ? 'Por encima del rango habitual' : 'Muy por encima del rango habitual';
  const series = tipo === 'presion'
    ? [{ datos: visibles.map((m) => ({ fecha: m.fecha, valor: m.valor })), color: c.accent }, { datos: visibles.map((m) => ({ fecha: m.fecha, valor: m.valor2 })), color: '#A1A1A6' }]
    : [{ datos: visibles.map((m) => ({ fecha: m.fecha, valor: m.valor })), color: c.accent }];

  const guardar = async () => {
    const a = num(v1); const b = num(v2);
    if (!Number.isFinite(a) || a < lo || a > hi) return Alert.alert('Revisa el valor', `Escribe un valor entre ${lo} y ${hi} ${unidad}.`);
    if (tipo === 'presion' && (!Number.isFinite(b) || b < 30 || b > 160 || b >= a)) return Alert.alert('Revisa la presión', 'La diastólica debe ser menor que la sistólica (entre 30 y 160).');
    await api.addMedida({ fecha: aISO(new Date()), tipo, valor: a, ...(tipo === 'presion' ? { valor2: b } : {}) });
    setV1(''); setV2(''); setAbierto(false); cargar();
  };
  const texto = (m) => (tipo === 'presion' ? `${m.valor}/${m.valor2}` : `${m.valor}`);

  return (
    <Pantalla>
      <Enter><Segmentos opciones={Object.keys(TIPOS)} valor={nombre} onChange={(n) => { setNombre(n); setAbierto(false); }} /></Enter>

      <Tarjeta i={1}>
        <T v="etq">{nombre.toUpperCase()}</T>
        {ultima ? (
          <>
            <T v="h1" style={{ fontSize: 34 }}>{texto(ultima)} <T v="mute">{unidad}</T></T>
            <T v="mute">Última medida: {larga(ultima.fecha)}{visibles.length > 1 ? ` · ${cambio > 0 ? '+' : ''}${Math.round(cambio * 10) / 10} ${unidad} en el periodo` : ''}</T>
            <View style={{ marginTop: 12 }}><Grafica series={series} /></View>
            {tipo === 'presion' && <T v="mute" style={{ fontSize: 11 }}>Línea azul: sistólica · gris: diastólica</T>}
          </>
        ) : <T v="mute" style={{ marginTop: 8 }}>Aún no hay medidas de este tipo.</T>}
      </Tarjeta>

      <Enter i={2}><View style={{ marginTop: 12 }}><Segmentos opciones={Object.keys(RANGOS)} valor={rango} onChange={setRango} /></View></Enter>

      {tipo === 'peso' && imc !== null && (
        <Tarjeta i={3}>
          <T v="etq">ÍNDICE DE MASA CORPORAL</T>
          <T v="h1" style={{ fontSize: 30 }}>{imc.toFixed(1)}</T>
          <Insignia tono="accent">{categoria}</Insignia>
          <T v="mute" style={{ marginTop: 8, fontSize: 11 }}>Valor orientativo. Tu médico interpreta tus medidas junto con tu historia clínica.</T>
        </Tarjeta>
      )}

      <Enter i={4}>
        {abierto ? (
          <View style={{ marginTop: 18 }}>
            <T v="h3" style={{ marginBottom: 10 }}>Agregar {nombre.toLowerCase()} de hoy</T>
            <Campo placeholder={tipo === 'presion' ? 'Sistólica (alta)' : `${nombre} (${unidad})`} keyboardType="decimal-pad" value={v1} onChangeText={setV1} />
            {tipo === 'presion' && <Campo placeholder="Diastólica (baja)" keyboardType="number-pad" value={v2} onChangeText={setV2} />}
            <View style={{ flexDirection: 'row', gap: 10 }}>
              <Boton onPress={guardar} style={{ flex: 1 }}>Guardar</Boton>
              <Boton suave onPress={() => setAbierto(false)}>Cancelar</Boton>
            </View>
          </View>
        ) : <Boton onPress={() => setAbierto(true)} style={{ marginTop: 18 }}>Agregar medida</Boton>}
      </Enter>

      <Enter i={5}><T v="h3" style={{ marginTop: 24 }}>Historial</T></Enter>
      {serie.length === 0 && <Vacio>Sin registros todavía.</Vacio>}
      {[...serie].reverse().slice(0, 6).map((m, i) => (
        <Tarjeta key={m.id} i={i + 6} style={{ flexDirection: 'row', alignItems: 'center', justifyContent: 'space-between', paddingVertical: 14 }}>
          <View><T v="h3">{texto(m)} {unidad}</T><T v="mute">{larga(m.fecha)}</T></View>
          <Insignia tono={m.origen === 'consulta' ? 'ok' : 'accent'}>{m.origen === 'consulta' ? 'Consulta' : 'Tú'}</Insignia>
        </Tarjeta>
      ))}
    </Pantalla>
  );
}

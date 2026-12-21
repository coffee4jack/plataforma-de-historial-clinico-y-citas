import { useEffect, useState } from 'react';
import { useTema } from '../theme';
import { Enter } from '../ui/Motion';
import { Pantalla, T, Tarjeta, Boton, Segmentos } from '../ui/kit';
import { api } from '../data/repo';

export default function Perfil({ usuario, onSalir }) {
  const { c, modo, setModo } = useTema();
  const [e, setE] = useState(null);
  useEffect(() => { api.getExpediente().then(setE); }, []);
  const paciente = usuario.rol !== 'medico';

  return (
    <Pantalla>
      <Enter><T v="h1">{usuario.nombre}</T></Enter>
      <Enter i={1}><T v="mute">{paciente ? 'Paciente' : 'Personal de salud'} · ID {usuario.identidad}</T></Enter>

      <Tarjeta i={2}>
        <T v="h3">Apariencia</T>
        <Segmentos opciones={['Oscuro', 'Claro']} valor={modo === 'dark' ? 'Oscuro' : 'Claro'} onChange={(v) => setModo(v === 'Oscuro' ? 'dark' : 'light')} estilo={{ marginTop: 10 }} />
      </Tarjeta>

      {paciente && e && (
        <Tarjeta i={3} style={{ borderLeftWidth: 4, borderLeftColor: c.alert }}>
          <T v="h3" style={{ color: c.alert }}>Ficha de emergencia</T>
          <T style={{ marginTop: 8 }}>Tipo de sangre: {e.paciente.tipoSangre}</T>
          <T>Alergias: {e.alergias.map((a) => a.sustancia).join(', ') || 'Ninguna'}</T>
          <T>Contacto: {e.paciente.contactoEmergencia.nombre} ({e.paciente.contactoEmergencia.parentesco}) · {e.paciente.contactoEmergencia.telefono}</T>
        </Tarjeta>
      )}

      <Enter i={4}><Boton suave onPress={onSalir} style={{ marginTop: 24, backgroundColor: `${c.alert}22` }}>Cerrar sesión</Boton></Enter>
    </Pantalla>
  );
}

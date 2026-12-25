import { useEffect, useState } from 'react';
import { useTema } from '../theme';
import { Enter } from '../ui/Motion';
import { Pantalla, T, Tarjeta, Boton, Segmentos } from '../ui/kit';
import { FilaMenu } from '../ui/extras';
import { api } from '../data/repo';

export default function Perfil({ usuario, onSalir, navigation }) {
  const { c } = useTema();
  const [e, setE] = useState(null);
  useEffect(() => { api.getExpediente().then(setE); }, []);
  const paciente = usuario.rol !== 'medico';

  return (
    <Pantalla>
      <Enter><T v="h1">{usuario.nombre}</T></Enter>
      <Enter i={1}><T v="mute">{paciente ? 'Paciente' : 'Personal de salud'} · ID {usuario.identidad}</T></Enter>

      <Tarjeta i={2}>
        <T v="h3">Apariencia</T>
        <Segmentos
          opciones={['Claro']}
          valor="Claro"
          disabled
          colores={{ activoFondo: '#0071E3', activoTexto: '#FFFFFF', inactivoFondo: '#F5F5F7', inactivoTexto: '#1D1D1F' }}
          estilo={{ marginTop: 10 }}
        />
      </Tarjeta>

      {paciente && e && (
        <Tarjeta i={3} style={{ borderLeftWidth: 4, borderLeftColor: c.alert }}>
          <T v="h3" style={{ color: c.alert }}>Ficha de emergencia</T>
          <T style={{ marginTop: 8 }}>Tipo de sangre: {e.paciente.tipoSangre}</T>
          <T>Alergias: {e.alergias.map((a) => a.sustancia).join(', ') || 'Ninguna'}</T>
          <T>Contacto: {e.paciente.contactoEmergencia.nombre} ({e.paciente.contactoEmergencia.parentesco}) · {e.paciente.contactoEmergencia.telefono}</T>
        </Tarjeta>
      )}

      <Tarjeta i={4}>
        {paciente && <FilaMenu separador={false} icono="person-outline" titulo="Editar perfil" detalle="Datos personales y contacto de emergencia" onPress={() => navigation.navigate('EditarPerfil')} />}
        {paciente && <FilaMenu icono="shield-checkmark-outline" titulo="Consentimientos" detalle="Quién puede ver tu expediente" onPress={() => navigation.navigate('Consentimientos')} />}
        {paciente && <FilaMenu icono="eye-outline" titulo="Registro de accesos" detalle="Quién consultó tu expediente" onPress={() => navigation.navigate('Accesos')} />}
        <FilaMenu separador={paciente} icono="settings-outline" titulo="Ajustes" detalle="Notificaciones, meta de pasos y privacidad" onPress={() => navigation.navigate('Ajustes')} />
        <FilaMenu icono="help-circle-outline" titulo="Ayuda" detalle="Preguntas frecuentes" onPress={() => navigation.navigate('Ayuda')} />
      </Tarjeta>

      <Enter i={5}><Boton suave onPress={onSalir} style={{ marginTop: 24, backgroundColor: '#0A0A0A' }}>Cerrar sesión</Boton></Enter>
    </Pantalla>
  );
}

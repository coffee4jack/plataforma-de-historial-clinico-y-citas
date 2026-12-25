import { useState } from 'react';
import { Enter } from '../ui/Motion';
import { Pantalla, T, Tarjeta } from '../ui/kit';

const FAQ = [
  ['¿Cómo agendo una cita?', 'Ve a Citas → Agendar. Elige especialidad, médico, fecha y hora, y confirma el pago.'],
  ['¿Cómo escaneo una receta?', 'En Documentos toca Escanear, encuadra el documento y recórtalo. La app lee el texto, propone un título y puede programar recordatorios.'],
  ['¿Dónde se guardan mis fotos y documentos?', 'En un espacio privado de la app dentro de este teléfono. En la versión con servidor se subirán cifradas.'],
  ['¿Quién puede ver mi expediente?', 'Solo las instituciones que autorices en Consentimientos. Puedes ver cada acceso en Registro de accesos.'],
  ['¿Los pasos son exactos?', 'No. Son aproximados y dependen del sensor de tu teléfono.'],
  ['¿Esto reemplaza a mi médico?', 'No. SaludHN organiza tu información; el diagnóstico y el tratamiento los define tu médico.'],
];

export default function Ayuda() {
  const [abierta, setAbierta] = useState(null);
  return (
    <Pantalla>
      <Enter><T v="h1">Ayuda</T></Enter>
      {FAQ.map(([p, r], i) => (
        <Tarjeta key={p} i={i + 1} onPress={() => setAbierta(abierta === i ? null : i)}>
          <T v="h3">{p}</T>
          {abierta === i && <T v="mute" style={{ marginTop: 8, fontSize: 14 }}>{r}</T>}
        </Tarjeta>
      ))}
      <Tarjeta i={FAQ.length + 1}>
        <T v="h3">Soporte</T>
        <T v="mute" style={{ marginTop: 6 }}>El canal de soporte se activará junto con el servidor. Esta versión es una demostración con datos ficticios.</T>
      </Tarjeta>
    </Pantalla>
  );
}

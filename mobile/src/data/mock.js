export const doctores = [
  { id: 1, nombre: 'Dra. Ana Medina', especialidad: 'Medicina general', precio: 350, horas: ['08:30', '09:00', '10:30', '14:00'] },
  { id: 2, nombre: 'Dr. Luis Paz', especialidad: 'Pediatría', precio: 500, horas: ['09:30', '11:00', '15:30'] },
  { id: 3, nombre: 'Dra. Karla Reyes', especialidad: 'Ginecología', precio: 600, horas: ['08:00', '13:00', '16:00'] },
];
export const pacientes = [
  { id: 1, nombre: 'María López', edad: 34, alergias: 'Penicilina', condiciones: 'Hipertensión', ultima: '2026-10-02' },
  { id: 2, nombre: 'Carlos Mejía', edad: 52, alergias: 'Ninguna', condiciones: 'Diabetes tipo 2', ultima: '2026-09-18' },
  { id: 3, nombre: 'Sofía Reyes', edad: 8, alergias: 'Ninguna', condiciones: 'Asma leve', ultima: '2026-11-05' },
];
export const agenda = [
  { hora: '08:30', paciente: 'María López', motivo: 'Control de presión', estado: 'Confirmada' },
  { hora: '09:30', paciente: 'Carlos Mejía', motivo: 'Resultados de laboratorio', estado: 'En sala' },
  { hora: '11:00', paciente: 'Sofía Reyes', motivo: 'Revisión de asma', estado: 'Pendiente' },
];

// Mismo formato que tendrán los modelos del backend: Consulta -> resultados, recetas; Interconsulta -> consulta de origen.
export const consultas = [
  { id: 4, fecha: '2026-10-20', institucion: 'Hospital Escuela', especialidad: 'Cardiología', medico: 'Dr. Mario Cruz', motivo: 'Valoración por hipertensión', diagnostico: 'Sin daño de órgano blanco', notas: 'Control en 3 meses.',
    resultados: [{ id: 'r4a', nombre: 'Electrocardiograma', valor: 'Ritmo sinusal normal' }, { id: 'r4b', nombre: 'Colesterol total', valor: '192 mg/dL' }], recetas: [] },
  { id: 3, fecha: '2026-10-02', institucion: 'Clínica Central', especialidad: 'Medicina general', medico: 'Dra. Ana Medina', motivo: 'Control de presión arterial', diagnostico: 'Hipertensión leve (CIE-10 I10)', notas: 'Se solicita valoración cardiológica.',
    resultados: [{ id: 'r3a', nombre: 'Presión arterial', valor: '138/88 mmHg' }], recetas: [{ id: 'p3a', medicamento: 'Losartán', dosis: '50 mg', indicacion: 'Una al día por la mañana' }] },
  { id: 2, fecha: '2026-08-19', institucion: 'Hospital Escuela', especialidad: 'Medicina interna', medico: 'Dra. Lucía Fonseca', motivo: 'Chequeo anual', diagnostico: 'Sin hallazgos relevantes', notas: 'Se sugiere plan alimentario.',
    resultados: [{ id: 'r2a', nombre: 'Hemograma', valor: 'Normal' }, { id: 'r2b', nombre: 'Glucosa en ayunas', valor: '92 mg/dL' }], recetas: [{ id: 'p2a', medicamento: 'Acetaminofén', dosis: '500 mg', indicacion: 'Cada 8 horas si hay dolor, máximo 3 días' }] },
  { id: 1, fecha: '2026-03-07', institucion: 'Clínica Central', especialidad: 'Dermatología', medico: 'Dr. Pablo Rivera', motivo: 'Erupción en brazos', diagnostico: 'Dermatitis de contacto', notas: 'Evitar el producto sospechoso.',
    resultados: [], recetas: [{ id: 'p1a', medicamento: 'Hidrocortisona 1% crema', dosis: 'Capa fina', indicacion: 'Dos veces al día por 7 días' }] },
];
export const interconsultas = [
  { id: 1, consultaId: 3, fecha: '2026-10-02', origen: 'Medicina general', destino: 'Cardiología', motivo: 'Valoración por hipertensión', estado: 'Atendida', respuesta: 'Sin daño de órgano blanco. Control en 3 meses.' },
  { id: 2, consultaId: 2, fecha: '2026-08-19', origen: 'Medicina interna', destino: 'Nutrición', motivo: 'Plan alimentario', estado: 'Solicitada', respuesta: null },
];

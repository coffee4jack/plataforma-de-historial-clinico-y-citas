export const doctores = [
  { id: 1, nombre: 'Dra. Ana Medina', especialidad: 'Medicina general', precio: 350, horas: ['08:30', '09:00', '10:30', '14:00'] },
  { id: 2, nombre: 'Dr. Luis Paz', especialidad: 'Pediatría', precio: 500, horas: ['09:30', '11:00', '15:30'] },
  { id: 3, nombre: 'Dra. Karla Reyes', especialidad: 'Ginecología', precio: 600, horas: ['08:00', '13:00', '16:00'] },
];
export const historial = [
  { id: 1, fecha: '2026-10-02', titulo: 'Consulta general', detalle: 'Control de presión arterial. Sin hallazgos.', lugar: 'Clínica Central' },
  { id: 2, fecha: '2026-08-19', titulo: 'Examen de laboratorio', detalle: 'Hemograma completo. Resultados normales.', lugar: 'Hospital Escuela' },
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

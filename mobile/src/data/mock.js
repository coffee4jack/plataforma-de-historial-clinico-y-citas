// Catálogo temporal. Luego vendrá de la API.
export const doctores = [
  { id: 1, nombre: 'Dra. Ana Medina', especialidad: 'Medicina general', institucion: 'Clínica Central', precio: 350, horas: ['08:30', '09:00', '10:30', '14:00'] },
  { id: 2, nombre: 'Dr. Luis Paz', especialidad: 'Pediatría', institucion: 'Clínica Central', precio: 500, horas: ['09:30', '11:00', '15:30'] },
  { id: 3, nombre: 'Dr. Mario Cruz', especialidad: 'Cardiología', institucion: 'Hospital Escuela', precio: 700, horas: ['08:00', '09:00', '13:30'] },
  { id: 4, nombre: 'Dra. Karla Reyes', especialidad: 'Ginecología', institucion: 'Hospital Escuela', precio: 600, horas: ['08:00', '13:00', '16:00'] },
];
export const pacientes = [
  { id: 1, nombre: 'María López', edad: 34, alergias: 'Penicilina', condiciones: 'Hipertensión', ultima: '2026-10-20' },
  { id: 2, nombre: 'Carlos Mejía', edad: 52, alergias: 'Ninguna', condiciones: 'Diabetes tipo 2', ultima: '2026-09-18' },
  { id: 3, nombre: 'Sofía Reyes', edad: 8, alergias: 'Ninguna', condiciones: 'Asma leve', ultima: '2026-11-05' },
];
export const agenda = [
  { hora: '08:30', pacienteId: 1, paciente: 'María López', motivo: 'Control de presión', estado: 'Confirmada' },
  { hora: '09:30', pacienteId: 2, paciente: 'Carlos Mejía', motivo: 'Resultados de laboratorio', estado: 'En sala' },
  { hora: '11:00', pacienteId: 3, paciente: 'Sofía Reyes', motivo: 'Revisión de asma', estado: 'Pendiente' },
];

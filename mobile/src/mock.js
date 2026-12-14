// Datos de ejemplo. Se reemplazan luego por llamadas a la API de Django.
export const doctores = [
  { id: 1, nombre: 'Dra. Ana Medina', especialidad: 'Medicina general', precio: 350, horas: ['08:30', '09:00', '10:30', '14:00'] },
  { id: 2, nombre: 'Dr. Luis Paz', especialidad: 'Pediatría', precio: 500, horas: ['09:30', '11:00', '15:30'] },
  { id: 3, nombre: 'Dra. Karla Reyes', especialidad: 'Ginecología', precio: 600, horas: ['08:00', '13:00', '16:00'] },
];
export const historial = [
  { id: 1, fecha: '2026-10-02', titulo: 'Consulta general', detalle: 'Control de presión arterial. Sin hallazgos.', lugar: 'Clínica Central' },
  { id: 2, fecha: '2026-08-19', titulo: 'Examen de laboratorio', detalle: 'Hemograma completo. Resultados normales.', lugar: 'Hospital Escuela' },
  { id: 3, fecha: '2026-03-07', titulo: 'Receta', detalle: 'Acetaminofén 500 mg, cada 8 horas por 3 días.', lugar: 'Clínica Central' },
];

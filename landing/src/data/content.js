export const navigationLinks = [
  { label: 'Especialidades', href: '#especialidades' },
  { label: 'Módulos', href: '#modulos' },
  { label: 'Médicos', href: '#medicos' },
  { label: 'Actividad', href: '#actividad' },
  { label: 'Seguridad', href: '#seguridad' },
]

export const specialties = [
  { icon: 'maletin', name: 'Medicina general' },
  { icon: 'carita', name: 'Pediatría' },
  { icon: 'corazon', name: 'Cardiología' },
  { icon: 'gota', name: 'Dermatología' },
  { icon: 'flor', name: 'Ginecología' },
]

export const modules = [
  { icon: 'cal', title: 'Citas', description: 'Próximas, pasadas y agendar en tres toques.', status: 'Disponible' },
  { icon: 'carpeta', title: 'Expediente', description: 'Consultas, interconsultas, recetas y resultados.', status: 'Nuevo' },
  { icon: 'scan', title: 'Documentos', description: 'Escanea una receta y la app lee el texto.', status: 'Nuevo' },
  { icon: 'pulso', title: 'Actividad', description: 'Pasos aproximados con el sensor del teléfono.', status: 'Nuevo' },
  { icon: 'reloj', title: 'Reloj inteligente', description: 'Pasos, recordatorios y alertas en tu muñeca.', status: 'Pronto' },
  { icon: 'grafica', title: 'Gráficas de salud', description: 'Tu peso, estatura, presión y más, con su evolución.', status: 'Nuevo' },
  { icon: 'pastilla', title: 'Medicación', description: 'Marca cada toma del día y sigue tu constancia.', status: 'Nuevo' },
  { icon: 'camara', title: 'Foto de tu comida', description: 'Guarda la foto y tus calorías; el análisis con IA llega pronto.', status: 'Nuevo' },
  { icon: 'hoja', title: 'Recetas saludables', description: 'Ideas sencillas para comer mejor.', status: 'Nuevo' },
  { icon: 'escudo', title: 'Consentimientos y accesos', description: 'Decide quién ve tu expediente y revisa cada acceso.', status: 'Nuevo' },
  { icon: 'brillo', title: 'Asistente para médicos', description: 'Búsqueda inteligente dentro del expediente.', status: 'Pronto' },
]

export const moduleFilters = ['Todos', 'Disponible', 'Nuevo', 'Pronto']

export const audiences = [
  { title: 'Pacientes', description: 'Explora las citas, el expediente y los documentos disponibles en la demostración.' },
  { title: 'Personal de salud', description: 'Explora la vista de demostración para agenda y pacientes.' },
]

export const footerGroups = [
  { title: 'Producto', links: ['Citas', 'Expediente', 'Actividad'] },
  { title: 'Soporte', links: ['Preguntas frecuentes', 'Ayuda', 'Contacto'] },
  { title: 'Legal', links: ['Privacidad', 'Términos'] },
]

export const doctorFeatures = [
  { icon: 'cal', title: 'Agenda del día', description: 'Tus citas ordenadas, con acceso directo a cada paciente.', status: 'Nuevo' },
  { icon: 'carpeta', title: 'Ficha del paciente', description: 'Alergias, condiciones, medicación vigente y últimas consultas.', status: 'Nuevo' },
  { icon: 'lista', title: 'Consulta estructurada', description: 'Motivo, signos vitales, diagnóstico CIE-10, receta e interconsulta.', status: 'Nuevo' },
  { icon: 'brillo', title: 'Asistente con IA', description: 'Preguntas sobre un paciente, con la fuente de cada dato.', status: 'Pronto' },
]

export const consultationPreview = [
  ['Motivo', 'Control de presión arterial'],
  ['Signos vitales', '134/86 · 72 lpm · 36.6 °C'],
  ['Diagnóstico', 'Hipertensión leve · I10'],
  ['Receta', 'Losartán 50 mg · cada 24 horas'],
  ['Interconsulta', 'Cardiología'],
]

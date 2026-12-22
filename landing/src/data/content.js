export const navigationLinks = [
  { label: 'Especialidades', href: '#especialidades' },
  { label: 'Módulos', href: '#modulos' },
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
  { icon: 'camara', title: 'Foto de tu comida', description: 'Calorías e información útil de lo que comes.', status: 'Pronto' },
  { icon: 'grafica', title: 'Gráficas de salud', description: 'Tu peso, tu estatura y más, con su evolución.', status: 'Pronto' },
  { icon: 'hoja', title: 'Recetas saludables', description: 'Ideas para comer mejor, a tu medida.', status: 'Pronto' },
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

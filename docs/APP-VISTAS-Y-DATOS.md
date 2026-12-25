# App móvil: vistas, flujos y datos

Objetivo: una sola aplicación de salud, fácil de usar, bonita y consistente. Todo lo de esta página ya existe como interfaz con datos ficticios locales.

## 1. Mapa de vistas

| Vista | Rol | Para qué sirve | Cómo se llega |
|---|---|---|---|
| Bienvenida (3 diapositivas) | todos | Explicar la app la primera vez | Primer inicio |
| Login | todos | Entrar; acceso de personal de salud | Inicio de la app |
| Crear cuenta (3 pasos) | paciente | Datos, contacto y contraseña, consentimiento | Login → Crear cuenta |
| Recuperar contraseña (3 pasos) | todos | Identidad → código → contraseña nueva | Login |
| **Inicio** | paciente | Próxima cita, pasos, "Mi salud", especialidades | Pestaña |
| **Citas** | paciente | Próximas, pasadas (con su consulta) y agendar | Pestaña |
| **Expediente** | paciente | Resumen, consultas, interconsultas, recetas, resultados e historia | Pestaña |
| **Documentos** | todos | Escanear, ver y gestionar documentos | Pestaña |
| Visor de documento | todos | Imagen, título editable, texto leído, medicamentos | Documentos |
| Mis medidas | paciente | Gráficas de peso, estatura, presión, glucosa y pulso; agregar medidas | Inicio → Mi salud |
| Medicación | paciente | Tomas de hoy y constancia | Inicio → Mi salud |
| Alimentación | paciente | Registro de comidas con foto y calorías | Inicio → Mi salud |
| Recetas saludables | paciente | Ideas para comer mejor, con filtros | Inicio → Mi salud |
| **Perfil** | todos | Ficha de emergencia y menú | Pestaña |
| Editar perfil | paciente | Datos y contacto de emergencia | Perfil |
| Consentimientos | paciente | Qué instituciones ven el expediente | Perfil |
| Registro de accesos | paciente | Quién consultó el expediente | Perfil |
| Ajustes | todos | Notificaciones, meta de pasos, borrar datos locales | Perfil |
| Ayuda | todos | Preguntas frecuentes | Perfil |
| **Agenda** | médico | Citas del día | Pestaña |
| **Pacientes** | médico | Búsqueda y acceso a la ficha | Pestaña |
| Ficha del paciente | médico | Resumen clínico y consultas registradas | Pacientes / Agenda |
| Nueva consulta | médico | Formulario estructurado de la consulta | Ficha del paciente |

## 2. Flujos principales

1. **Primer uso:** Bienvenida → Crear cuenta (3 pasos) → Inicio.
2. **Agendar:** Citas → Agendar → especialidad y médico → fecha → hora → pago → aparece en Próximas.
3. **Digitalizar una receta:** Documentos → Escanear → recortar → revisar título y medicamentos → Guardar → la imagen queda en el teléfono y se programan recordatorios → Medicación muestra las tomas del día.
4. **Consulta del médico:** Agenda → ficha del paciente → Nueva consulta → Guardar.

## 3. Principios de diseño

- **Claridad:** un título, una acción principal por pantalla, botón azul para lo importante.
- **Consistencia:** páginas blancas, cards negras con texto claro, botones azules en forma de píldora, animaciones suaves sin rebote.
- **Estados vacíos y errores:** siempre un mensaje que explique qué hacer; validaciones con texto claro.
- **Confirmaciones:** antes de borrar o dejar de compartir datos.
- **Accesibilidad:** etiquetas para lectores de pantalla, áreas táctiles amplias, contraste alto.
- **Transparencia:** el paciente ve quién consultó su expediente y decide con quién lo comparte.

## 4. Datos que captura la app y para qué sirven

| Dato | Estructura | Gráficas | Búsqueda / RAG | Alertas |
|---|---|---|---|---|
| Medidas (peso, estatura, presión, glucosa, pulso) | tipo + valor + fecha | Evolución en el tiempo | Contexto del paciente | Valores fuera de rango (futuro) |
| Signos vitales de la consulta | PA, pulso, temperatura, peso | Tendencias | Contexto | — |
| Diagnóstico y CIE-10 | texto + código | Frecuencia por condición | Búsqueda por diagnóstico | Interacciones |
| Recetas | medicamento, dosis, frecuencia, días | Constancia de tomas | Historial de tratamientos | Recordatorios |
| Interconsultas | origen → destino, estado | Seguimiento | Trazabilidad | Pendientes |
| Documentos escaneados | imagen + texto leído + tipo | — | **Texto indexable** | Medicamentos detectados |
| Comidas | momento, nombre, calorías, foto | Calorías por día | Hábitos | — |
| Pasos | total por día | Semana y meta | Actividad | Meta |
| Consentimientos y accesos | institución, fecha, motivo | — | — | Accesos no reconocidos |

Todo se guarda **estructurado** (campos separados, no solo texto libre) para poder graficarlo y, más adelante, indexarlo para el RAG sin reprocesar.

## 5. Siguientes ideas de interfaz

- Línea de tiempo unificada del expediente.
- Ficha de emergencia con código QR.
- Resumen semanal (pasos + medidas + tomas).
- Recordatorios de cita con notificación.
- Modo de letra grande y lectura en voz alta.

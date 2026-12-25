# SaludHN – Plataforma de historial clínico y citas

Citas, pagos y expediente médico desde el teléfono. Hoy: app móvil (Expo + React Native) y landing (Vite + React + Tailwind). Siguiente: backend Django + PostgreSQL en contenedores y RAG para médicos.

Para publicar la landing en AWS Amplify con el plan gratuito, sigue [`AWS_AMPLIFY.md`](AWS_AMPLIFY.md).

**Documentación (carpeta `docs/`)**
- [`INFRAESTRUCTURA.md`](docs/INFRAESTRUCTURA.md): servidor local, base de datos, API con Django, login, seguridad y cifrado; decisión Amplify o computadora local. Incluye el diagrama [`img/infraestructura.png`](docs/img/infraestructura.png).
- [`APP-VISTAS-Y-DATOS.md`](docs/APP-VISTAS-Y-DATOS.md): mapa de vistas, flujos y datos que captura la app (gráficas y RAG).
- [`QA.md`](docs/QA.md): control de calidad, riesgos conocidos y pruebas manuales.

## 1. Instalación (primera vez)

**Requisitos**
- Node.js LTS (https://nodejs.org). Verifica `node -v` y `npm -v`.
- Android Studio con un emulador creado (*Device Manager → Create device*). Para un teléfono real, la app Expo Go.
- Variables de Windows (PowerShell, una vez; luego reabre la terminal):
  ```powershell
  [Environment]::SetEnvironmentVariable("ANDROID_HOME", "C:\Users\<tu-usuario>\AppData\Local\Android\Sdk", "User")
  $p = [Environment]::GetEnvironmentVariable("Path", "User")
  [Environment]::SetEnvironmentVariable("Path", "$p;C:\Users\<tu-usuario>\AppData\Local\Android\Sdk\platform-tools", "User")
  Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned
  npm uninstall -g expo-cli      # el expo-cli global está obsoleto y rompe instalaciones
  ```
  Verifica con `adb --version`.

**Descargar e instalar**
```powershell
git clone https://github.com/coffee4jack/plataforma-de-historial-clinico-y-citas.git
cd plataforma-de-historial-clinico-y-citas
npm run setup        # instala landing, mobile y raíz
```
Si falta alguna dependencia de la app, instálala **dentro de `mobile`** y con `npx expo install <paquete>` (elige la versión compatible con el SDK). Todas las dependencias actuales (incluido `expo-sensors` para el contador de pasos) ya están en `mobile/package.json`.

## 2. Cómo correr

```powershell
# App móvil (abre antes el emulador)
cd mobile
npx expo start                    # Metro + QR (Expo Go)
npm run android                   # emulador de Android Studio
npx expo start --android --clear  # limpia la caché si algo se ve raro

# Landing (desde la raíz)
npm run landing                   # http://localhost:5173

# Ambas a la vez (desde la raíz; Expo pierde los atajos de teclado)
npm run dev
```

**Build / APK** (paquete Android `com.saludhn.app`, configurado en `mobile/app.json` y `mobile/eas.json`)
```powershell
cd mobile
# APK para compartir: ver los pasos detallados en la sección 7

# Build de desarrollo con OCR real, conectado al emulador
npx expo run:android
```

## 3. App móvil

| Pantalla | Rol | Contenido |
|---|---|---|
| Bienvenida | todos | 3 diapositivas la primera vez |
| Login | todos | Acceso de paciente o personal de salud, **crear cuenta** y **recuperar contraseña** (solo interfaz; demostración sin servidor) |
| Crear cuenta | paciente | 3 pasos con validaciones: datos, contacto y contraseña, consentimiento |
| Inicio | paciente | Próxima cita, **actividad de hoy (pasos)**, **Mi salud**, especialidades y accesos rápidos |
| **Citas** | paciente | **Próximas**, **Pasadas** (con la consulta, recetas y resultados de cada cita) y **Agendar** (pago simulado) |
| **Expediente** | paciente | Ficha y alergias; Resumen, Consultas, Interconsultas, Recetas, Resultados e Historia; filtro por especialidad |
| **Documentos** | ambos | Escanear con cámara (con recorte) o galería, OCR, **imagen guardada en local**, miniaturas y visor |
| Mis medidas | paciente | Gráficas de peso, estatura, presión, glucosa y pulso; IMC orientativo; agregar medidas |
| Medicación | paciente | Tomas de hoy (de recetas y de documentos escaneados) y constancia |
| Alimentación | paciente | Comidas del día con foto y calorías escritas por la persona (análisis con IA: pronto) |
| Recetas saludables | paciente | Ideas con ingredientes de la región, con filtros |
| Perfil | todos | Ficha de emergencia y menú: editar perfil, consentimientos, registro de accesos, ajustes y ayuda |
| Agenda, Pacientes | personal de salud | Citas del día y búsqueda; ambas abren la ficha del paciente |
| Ficha y Nueva consulta | personal de salud | Resumen clínico y formulario estructurado (motivo, signos, diagnóstico CIE-10, receta, interconsulta) |

### Diseño y tema (`src/theme.js`)
- La app usa únicamente el **modo claro**: fondo blanco, cards oscuras y botones azules. No hay selector de tema.
- `paletas.light`: colores de la app; `enTarjeta`: texto claro dentro de las cards (se aplica con `Tarjeta`).
- `fondo`: degradado base; `luz`: configuración de la luz de fondo, desactivada para conservar el diseño claro.
- `motion`: duración y escalonado de las animaciones. Son sobrias, sin rebote (`Enter` y `Tap` en `src/ui/Motion.js`).
- `src/ui/kit.js`: componentes compartidos (tarjetas, botones, chips, insignias). Las pantallas no definen colores propios: todo sale del tema.

### Datos locales y expediente (`src/data/`)
- `expediente.json` es el **archivo local temporal** del expediente. Tiene la forma exacta que tendrá la respuesta de la API, para que la web use el mismo formato: `paciente`, `alergias`, `condiciones`, `antecedentes`, `vacunas`, `signosVitales`, `consultas`, `interconsultas`, `recetas`, `resultados` y `citas`. Las listas están normalizadas (cada registro tiene `id` y los hijos apuntan con `consultaId`), como serán las tablas de la base de datos. Todos los datos son ficticios.
- `repo.js` es la **única capa de datos**: hoy lee ese JSON y AsyncStorage; para la API real solo se cambia el interior de sus funciones (los `TODO` marcan los endpoints).
- `mock.js`: catálogo temporal de médicos y datos del personal de salud. `recetas.json`: recetas saludables.
- Además del expediente, el repositorio guarda localmente medidas, comidas, tomas, ajustes, consentimientos y consultas del médico. Las cuentas nuevas **no guardan la contraseña**.

### Contador de pasos (`src/services/pasos.js`)
- Usa el podómetro del teléfono (`expo-sensors`) y muestra pasos, distancia y gasto **aproximados**, con una meta diaria (`META_PASOS`) y los últimos 7 días. Distancia y gasto se calculan con la estatura y el peso del expediente.
- **Android**: el sensor cuenta mientras la app está abierta; el total del día se acumula y se guarda. **iOS**: consulta el historial real del día. Se pide el permiso de actividad física.
- Expo Go para Android no incluye el permiso de actividad física que requiere el podómetro. Para contar pasos reales en Android, crea e instala un development build (`npx expo run:android`) en un dispositivo compatible. Los emuladores pueden no tener podómetro; en desarrollo se muestra un botón de demostración.
- Los pasos se guardan con `api.getPasos()` / `api.setPasosDia()` (listos para la API). A futuro se leerán de Health Connect / HealthKit y de relojes inteligentes.

### Documentos escaneados (`src/services/docs.js`)
- Al escanear con la cámara se activa el **recorte** para dejar solo el documento. Al pulsar **Guardar**, la imagen se reduce a 1600 px de ancho como máximo, se comprime a JPEG y se guarda en el almacenamiento **privado** de la app (otras apps no pueden leerla y no se copia a la nube de Google). Si se descarta, no queda nada.
- El texto leído, el tipo, el título y los medicamentos se guardan junto con la imagen. Eliminar el documento borra también el archivo.
- Más adelante, cada imagen se subirá cifrada a MinIO (ver `docs/INFRAESTRUCTURA.md`).

### Estructura
- `src/ui/`: `Bg` (fondo), `Motion` (animaciones), `kit` (componentes), `extras` (filas de menú, interruptores, pasos), `Anillo` (progreso circular) y `Grafica` (gráficas de líneas).
- `src/utils/fechas.js`: fechas en español.
- `src/services/`: `ocr.js` (escaneo, OCR y extracción de recetas) y `notify.js` (recordatorios locales).
- `src/screens/`: pantallas de paciente; `auth/` (bienvenida, crear cuenta, recuperar), `salud/` (medidas, medicación, alimentación, recetas) y `medico/` (agenda, pacientes, ficha y consulta). Las pantallas secundarias se abren encima de las pestañas con `@react-navigation/native-stack`.

**OCR**: en Expo Go el texto es **simulado**; para OCR real usa `npx expo run:android`.

## 3b. Landing
Diseño inspirado en la categoría "Classic" de la tienda de relojes de Xtra (watch-shop), con estilo Apple: **página blanca, cards con fondo negro y botones azules** (el botón sobresale por el borde inferior de cada card). Incluye portada en card negra, especialidades, módulos con filtros (Todos, Disponible, Nuevo, Pronto) y pie claro. Incluye una sección **Médicos y clínicas** (agenda, ficha, consulta estructurada y asistente con IA) con el botón *Solicitar acceso*: configura el correo de destino en `landing/src/data/config.js`. Los colores y la tipografía están en `landing/src/index.css` (`@theme`). Es una web estática: se publica con AWS Amplify (ver `AWS_AMPLIFY.md`) y, más adelante, en su propio contenedor.

## 4. Solución de problemas

| Error | Solución |
|---|---|
| `npm.ps1 cannot be loaded... scripts is disabled` | `Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned` o usa `npm.cmd` |
| `Missing script: "android"` / `"mobile"` | `npm run android` va dentro de `mobile`; `npm run mobile` y `landing` en la raíz |
| Pantalla "Open up App.js..." | `mobile/App.js` es el de plantilla: usa el del repo |
| `ERESOLVE` al instalar Reanimated | Se usó `expo-cli` global o la raíz: desinstala el global e instala en `mobile` con `npx expo install` |
| `Unable to find expo in this project` | Entra a `mobile` |
| Metro lento o falla | Repo dentro de OneDrive: pausa la sincronización o muévelo a `C:\dev\` |
| La app no abre en el emulador | Abre el emulador primero y revisa `adb devices` |

## 5. Hoja de ruta
1. ✅ App móvil con cuenta, expediente, citas, documentos en local, medidas, medicación y alimentación; landing con sección para médicos. Control de calidad en `docs/QA.md`.
2. Backend: Django + DRF y PostgreSQL (con pgvector) en contenedores, con `docker-compose`, primero en tu computadora (ver `docs/INFRAESTRUCTURA.md`). El JSON del expediente define los modelos.
3. RAG sin modelo: tablas, ingesta, interfaces `Embedder`/`LLM` y endpoint de consulta filtrado por paciente.
4. Relojes inteligentes: Health Connect / HealthKit, app para Wear OS y Apple Watch (ver documento de ideas a futuro).
5. Expediente en la web (mismo JSON/API), login inteligente (huella, correo, teléfono), acceso de emergencia, medicamentos y farmacias, pagos reales.

## 6. Ideas

**Diseño (decisión actual):** página toda en blanco, cards con fondo negro y botones azules, minimalista y de estilo Apple, tomando como referencia la categoría "Classic" de https://xtratheme.com/elementor/watch-shop/. Aplicado en la landing y en la app móvil: fondo blanco, cards negras y botones azules.

**Ideas a futuro** (el documento completo, con prioridades, está en "SaludHN · Ideas a futuro"):
- **Foto de la comida con IA**: calorías e información útil de lo que come la persona.
- **Gráficas de salud**: peso, estatura y otras medidas con su evolución en el tiempo.
- **Smartwatch**: pasos, recordatorios de medicamentos y alertas desde el reloj (primero vía Health Connect / HealthKit).
- **Recetas para comer más sano**, a la medida de cada persona.
- **Todo en una sola aplicación de salud**: citas, expediente, actividad, alimentación y reloj.

## 7. Crear el APK y compilar la web

### APK de Android

El perfil `preview` de `mobile/eas.json` genera un APK instalable para compartir con alguien que quiera probar la app. EAS compila y firma el APK en la nube, por lo que necesitas una cuenta de Expo y conexión a internet.

```powershell
cd mobile
# Inicia sesión una vez por computadora (necesitas una cuenta Expo).
npx eas-cli@latest login
npx eas-cli@latest whoami

# Este proyecto ya está vinculado a Expo; ejecuta el build cada vez que quieras
# compartir una nueva versión. Cambia el mensaje para identificar ese build.
npx eas-cli@latest build --platform android --profile preview --message "SaludHN 1.2.0 para pruebas"
```

Cuando termine, EAS muestra un enlace del APK para descargarlo y compartirlo. También puedes consultar el estado, los registros y builds anteriores en [SaludHN · Builds en Expo](https://expo.dev/accounts/jacklagos/projects/saludhn/builds). Desde la terminal, revisa los builds recientes con:

```powershell
npx eas-cli@latest build:list --platform android --limit 10
```

Si prefieres compilarlo localmente, necesitas Android Studio con Android SDK y Java configurado:

```powershell
npx expo run:android --variant release
```

El APK local queda en `mobile\android\app\build\outputs\apk\release\app-release.apk`. Para compartirlo, envía ese archivo. Los builds de EAS quedan disponibles en el panel de Expo; los builds locales solo existen en esta computadora hasta que copies o envíes el APK. El APK local de prueba usa la firma de depuración y no se debe publicar en Google Play.

### Build de la landing web

Desde la raíz del repositorio:

```powershell
npm run build --prefix landing
npm run preview --prefix landing   # vista local del build en http://localhost:4173
```

Los archivos web quedan en `landing/dist/`; para publicarlos en AWS Amplify, sigue [`AWS_AMPLIFY.md`](AWS_AMPLIFY.md).

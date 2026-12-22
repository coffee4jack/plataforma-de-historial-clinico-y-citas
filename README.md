# SaludHN – Plataforma de historial clínico y citas

Citas, pagos y expediente médico desde el teléfono. Hoy: app móvil (Expo + React Native) y landing (Vite + React + Tailwind). Siguiente: backend Django + PostgreSQL en contenedores y RAG para médicos.

Para publicar la landing en AWS Amplify con el plan gratuito, sigue [`AWS_AMPLIFY.md`](AWS_AMPLIFY.md).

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
# APK instalable en la nube de Expo (requiere cuenta gratuita de Expo)
npx eas-cli login
npx eas-cli build -p android --profile preview      # al terminar da un enlace para descargar el .apk

# APK local (requiere Android Studio y ANDROID_HOME; incluye el OCR real de ML Kit)
npx expo run:android --variant release
# el archivo queda en mobile\android\app\build\outputs\apk\release\app-release.apk

# Build de desarrollo con OCR real, conectado al emulador
npx expo run:android
```

## 3. App móvil

| Pantalla | Rol | Contenido |
|---|---|---|
| Login | todos | Acceso de paciente o "Iniciar sesión como personal de salud" |
| Inicio | paciente | Próxima cita, **actividad de hoy (pasos)**, especialidades y accesos rápidos (expediente, recetas, resultados) |
| **Citas** | paciente | **Próximas**, **Pasadas** (agrupadas por mes, con la consulta, recetas y resultados de cada cita) y **Agendar** (especialidad, médico, fecha, hora, pago simulado) |
| **Expediente** | paciente | Ficha del paciente y alergias; secciones Resumen, Consultas, Interconsultas, Recetas, Resultados e Historia (antecedentes, vacunas, signos vitales); filtro por especialidad |
| Documentos | ambos | Escanear con cámara o galería, OCR, título y recordatorios de recetas |
| Agenda, Pacientes | personal de salud | Citas del día y búsqueda de pacientes |
| Perfil | todos | Apariencia clara, ficha de emergencia y cerrar sesión |

### Diseño y tema (`src/theme.js`)
- La app usa únicamente el **modo claro**: fondo blanco, cards oscuras y botones azules. No hay selector de tema.
- `paletas.light`: colores de la app; `enTarjeta`: texto claro dentro de las cards (se aplica con `Tarjeta`).
- `fondo`: degradado base; `luz`: configuración de la luz de fondo, desactivada para conservar el diseño claro.
- `motion`: duración y escalonado de las animaciones. Son sobrias, sin rebote (`Enter` y `Tap` en `src/ui/Motion.js`).
- `src/ui/kit.js`: componentes compartidos (tarjetas, botones, chips, insignias). Las pantallas no definen colores propios: todo sale del tema.

### Datos locales y expediente (`src/data/`)
- `expediente.json` es el **archivo local temporal** del expediente. Tiene la forma exacta que tendrá la respuesta de la API, para que la web use el mismo formato: `paciente`, `alergias`, `condiciones`, `antecedentes`, `vacunas`, `signosVitales`, `consultas`, `interconsultas`, `recetas`, `resultados` y `citas`. Las listas están normalizadas (cada registro tiene `id` y los hijos apuntan con `consultaId`), como serán las tablas de la base de datos. Todos los datos son ficticios.
- `repo.js` es la **única capa de datos**: hoy lee ese JSON y AsyncStorage; para la API real solo se cambia el interior de sus funciones (los `TODO` marcan los endpoints).
- `mock.js`: catálogo temporal de médicos y datos del personal de salud.

### Contador de pasos (`src/services/pasos.js`)
- Usa el podómetro del teléfono (`expo-sensors`) y muestra pasos, distancia y gasto **aproximados**, con una meta diaria (`META_PASOS`) y los últimos 7 días. Distancia y gasto se calculan con la estatura y el peso del expediente.
- **Android**: el sensor cuenta mientras la app está abierta; el total del día se acumula y se guarda. **iOS**: consulta el historial real del día. Se pide el permiso de actividad física.
- Expo Go para Android no incluye el permiso de actividad física que requiere el podómetro. Para contar pasos reales en Android, crea e instala un development build (`npx expo run:android`) en un dispositivo compatible. Los emuladores pueden no tener podómetro; en desarrollo se muestra un botón de demostración.
- Los pasos se guardan con `api.getPasos()` / `api.setPasosDia()` (listos para la API). A futuro se leerán de Health Connect / HealthKit y de relojes inteligentes.

### Estructura
- `src/ui/`: `Bg` (fondo animado), `Motion` (animaciones), `kit` (componentes), `Anillo` (progreso circular).
- `src/utils/fechas.js`: fechas en español.
- `src/services/`: `ocr.js` (escaneo, OCR y extracción de recetas) y `notify.js` (recordatorios locales).
- `src/screens/` pacientes y `src/screens/medico/` personal de salud.

**OCR**: en Expo Go el texto es **simulado**; para OCR real usa `npx expo run:android`.

## 3b. Landing
Diseño inspirado en la categoría "Classic" de la tienda de relojes de Xtra (watch-shop), con estilo Apple: **página blanca, cards con fondo negro y botones azules** (el botón sobresale por el borde inferior de cada card). Incluye portada en card negra, especialidades, módulos con filtros (Todos, Disponible, Nuevo, Pronto) y pie claro. Los colores y la tipografía están en `landing/src/index.css` (`@theme`). Es una web estática: se publica con AWS Amplify (ver `AWS_AMPLIFY.md`) y, más adelante, en su propio contenedor.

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
1. ✅ App móvil base, landing, expediente con interconsultas, modo claro y citas organizadas.
2. Backend: Django + DRF, PostgreSQL (con pgvector) y landing en contenedores, con `docker-compose`. El JSON del expediente define los modelos.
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

El perfil `preview` de `mobile/eas.json` genera un APK instalable. Requiere una cuenta de Expo y conexión a internet; EAS compila y firma el archivo en la nube.

```powershell
cd mobile
npx eas-cli@latest login
npx eas-cli@latest build:configure   # solo la primera vez, para vincular el proyecto con Expo
npx eas-cli@latest build --platform android --profile preview
```

Al finalizar, descarga el APK desde el enlace que entrega EAS. Si el proyecto ya está vinculado, omite `build:configure`. Para compilar la landing web desde la raíz:

```powershell
npm run build --prefix landing
npm run preview --prefix landing   # vista local del build en http://localhost:4173
```

Los archivos web quedan en `landing/dist/`; para publicarlos en AWS Amplify, sigue [`AWS_AMPLIFY.md`](AWS_AMPLIFY.md).

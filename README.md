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
Si falta alguna dependencia de la app, instálala **dentro de `mobile`** y con `npx expo install <paquete>` (elige la versión compatible con el SDK).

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

**Build**
```powershell
cd mobile
npx expo run:android                                      # build de desarrollo con OCR real (ML Kit)
npx eas-cli build -p android --profile preview            # APK en la nube de Expo (requiere cuenta)
npx expo prebuild; cd android; .\gradlew assembleRelease  # APK local
```

## 3. App móvil

| Pantalla | Rol | Contenido |
|---|---|---|
| Login | todos | Acceso de paciente o "Iniciar sesión como personal de salud" |
| Inicio, Citas | paciente | Próximas citas; agendar y pagar (simulado) |
| **Expediente** | paciente | Consultas por especialidad, **interconsultas**, recetas y resultados, con filtros |
| Documentos | ambos | Escanear con cámara o galería, OCR, título y recordatorios de recetas |
| Agenda, Pacientes | personal de salud | Citas del día y búsqueda de pacientes |
| Perfil | todos | Ficha de emergencia y cerrar sesión |

**Modelo del expediente** (igual al que tendrá el backend): una *Consulta* (fecha, institución, especialidad, médico, diagnóstico, notas) tiene *resultados* y *recetas*; una *Interconsulta* conecta una consulta de origen con una especialidad destino y un estado (solicitada o atendida).

**Estructura**
- `src/theme.js`: colores y **gradiente** (`gradient.colors`, `start`, `end`, `orbs`, `orbSpeed`). Es el único fondo de la app: no pongas gradientes dentro de las pantallas.
- `src/ui/`: `Bg` (fondo animado), `Enter` y `Tap` (animaciones estilo framer-motion).
- `src/data/repo.js`: **única capa de datos** (hoy AsyncStorage y `mock.js`; para la API real solo se cambia su interior). Los `TODO` marcan los endpoints futuros.
- `src/services/`: `ocr.js` (escaneo, OCR y extracción de recetas) y `notify.js` (recordatorios locales).

**OCR**: en Expo Go el texto es **simulado**; para OCR real usa `npx expo run:android`.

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
1. ✅ App móvil base, landing, expediente con interconsultas.
2. Backend: Django + DRF, PostgreSQL (con pgvector) y landing en contenedores, con `docker-compose`.
3. RAG sin modelo: tablas, ingesta, interfaces `Embedder`/`LLM` y endpoint de consulta filtrado por paciente.
4. Login inteligente (huella, correo, teléfono), acceso de emergencia, medicamentos y farmacias, pagos reales.

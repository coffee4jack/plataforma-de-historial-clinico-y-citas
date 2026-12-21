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
| Login | todos | Acceso de paciente o "Iniciar sesión como personal de salud"; botón de tema |
| Inicio | paciente | Próxima cita, especialidades y accesos rápidos (expediente, recetas, resultados) |
| **Citas** | paciente | **Próximas**, **Pasadas** (agrupadas por mes, con la consulta, recetas y resultados de cada cita) y **Agendar** (especialidad, médico, fecha, hora, pago simulado) |
| **Expediente** | paciente | Ficha del paciente y alergias; secciones Resumen, Consultas, Interconsultas, Recetas, Resultados e Historia (antecedentes, vacunas, signos vitales); filtro por especialidad |
| Documentos | ambos | Escanear con cámara o galería, OCR, título y recordatorios de recetas |
| Agenda, Pacientes | personal de salud | Citas del día y búsqueda de pacientes |
| Perfil | todos | Apariencia (oscuro/claro), ficha de emergencia y cerrar sesión |

### Diseño y tema (`src/theme.js`)
- **Modo oscuro por defecto**, con opción Oscuro/Claro en Perfil (y en el login). La elección se guarda en el dispositivo.
- `paletas`: colores de cada modo. `fondo`: degradado base de arriba-izquierda a abajo-derecha.
- `luz`: grupo de colores de la luz de fondo, opacidad, `cicloMs` (más alto = más lento), rango de `altura` y tamaño. Cada color aparece y desaparece lentamente cambiando de posición y de altura.
- `motion`: duración y escalonado de las animaciones. Son sobrias, sin rebote (`Enter` y `Tap` en `src/ui/Motion.js`).
- `src/ui/kit.js`: componentes compartidos (tarjetas, botones, chips, insignias). Las pantallas no definen colores propios: todo sale del tema.

### Datos locales y expediente (`src/data/`)
- `expediente.json` es el **archivo local temporal** del expediente. Tiene la forma exacta que tendrá la respuesta de la API, para que la web use el mismo formato: `paciente`, `alergias`, `condiciones`, `antecedentes`, `vacunas`, `signosVitales`, `consultas`, `interconsultas`, `recetas`, `resultados` y `citas`. Las listas están normalizadas (cada registro tiene `id` y los hijos apuntan con `consultaId`), como serán las tablas de la base de datos. Todos los datos son ficticios.
- `repo.js` es la **única capa de datos**: hoy lee ese JSON y AsyncStorage; para la API real solo se cambia el interior de sus funciones (los `TODO` marcan los endpoints).
- `mock.js`: catálogo temporal de médicos y datos del personal de salud.

### Estructura
- `src/ui/`: `Bg` (fondo animado), `Motion` (animaciones), `kit` (componentes).
- `src/utils/fechas.js`: fechas en español.
- `src/services/`: `ocr.js` (escaneo, OCR y extracción de recetas) y `notify.js` (recordatorios locales).
- `src/screens/` pacientes y `src/screens/medico/` personal de salud.

**OCR**: en Expo Go el texto es **simulado**; para OCR real usa `npx expo run:android`.

## 3b. Landing
Diseño inspirado en tiendas de tecnología (barra promocional, categorías, banners, cinta de mensajes, cuadrícula de servicios y pie de 4 columnas), con modo oscuro por defecto y botón de tema. Los colores y la luz de fondo están en `landing/src/index.css`. Es una web estática: se publica con AWS Amplify (ver `AWS_AMPLIFY.md`) y, más adelante, en su propio contenedor.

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
1. ✅ App móvil base, landing, expediente con interconsultas, modo oscuro/claro y citas organizadas.
2. Backend: Django + DRF, PostgreSQL (con pgvector) y landing en contenedores, con `docker-compose`. El JSON del expediente define los modelos.
3. RAG sin modelo: tablas, ingesta, interfaces `Embedder`/`LLM` y endpoint de consulta filtrado por paciente.
4. Expediente en la web (mismo JSON/API), login inteligente (huella, correo, teléfono), acceso de emergencia, medicamentos y farmacias, pagos reales.

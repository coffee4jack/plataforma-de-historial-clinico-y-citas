# SaludHN – Plataforma de historial clínico y citas

## Cómo correr (empieza aquí)
Requisitos: Node.js LTS, Android Studio con emulador abierto, `ANDROID_HOME` configurado.

```powershell
# Instalar todo (una vez)
npm run setup

# --- App móvil (desde la carpeta mobile) ---
cd mobile
npx expo start              # Metro + QR (Expo Go en teléfono real)
npm run android             # Abre en el emulador de Android Studio
npx expo start --clear      # Si algo se ve raro: limpia la caché

# Build de desarrollo con OCR real (ML Kit, no funciona en Expo Go)
npx expo run:android

# Build instalable (APK)
npx eas-cli build -p android --profile preview     # en la nube de Expo (requiere cuenta)
npx expo prebuild; cd android; .\gradlew assembleRelease   # local

# --- Landing (desde la raíz) ---
npm run landing             # http://localhost:5173
```

## App móvil
- `src/theme.js`: colores y **gradiente** (`gradient.colors`, `start`, `end`, `orbs`, `orbSpeed`).
- `src/ui/`: `Bg` (fondo animado), `Enter` y `Tap` (animaciones estilo framer-motion).
- `src/data/repo.js`: **única capa de datos**. Hoy usa AsyncStorage; para la API real solo se cambia el interior de estas funciones.
- `src/services/ocr.js`: escaneo + OCR + extracción de recetas. `notify.js`: recordatorios locales.
- `src/screens/` pacientes y `src/screens/medico/` personal de salud.

### OCR
En Expo Go el texto escaneado es **simulado** (receta de ejemplo). Para OCR real:
```powershell
cd mobile
npm install @react-native-ml-kit/text-recognition
npx expo run:android
```

## Limpieza de READMEs
Solo existe este archivo. Borra los demás:
```powershell
Remove-Item landing\README.md, mobile\README.md -ErrorAction SilentlyContinue
```

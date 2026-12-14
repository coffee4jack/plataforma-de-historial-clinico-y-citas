npx expo install @react-navigation/native @react-navigation/bottom-tabs react-native-screens react-native-safe-area-context expo-secure-store @expo/vector-icons



# SaludHN – app móvil + landing

## 0. Requisitos (una sola vez)
- Node.js LTS (https://nodejs.org) → verifica: `node -v` y `npm -v`
- Android Studio con un emulador: *Device Manager → Create device* (ej. Pixel 7, imagen recomendada)
- Variables de entorno (Windows/macOS/Linux): `ANDROID_HOME` apuntando al SDK (Android Studio → Settings → Android SDK) y agregar `platform-tools` al PATH. Verifica: `adb --version`

## 1. App móvil (Expo + React Native)
```bash
npx create-expo-app@latest saludhn-app --template blank
cd saludhn-app
npx expo install @react-navigation/native @react-navigation/bottom-tabs react-native-screens react-native-safe-area-context expo-secure-store @expo/vector-icons
```
Copia `app/App.js` (reemplaza el existente) y la carpeta `app/src` dentro de `saludhn-app/`.
Abre el emulador en Android Studio y luego:
```bash
npm run android
```
(También puedes usar `npx expo start` y escanear el QR con la app Expo Go en un teléfono real.)

## 2. Landing (Vite + React + Tailwind)
```bash
npm create vite@latest landing -- --template react
cd landing
npm install
npm install tailwindcss @tailwindcss/vite
```
- En `vite.config.js` agrega `import tailwindcss from '@tailwindcss/vite'` y `tailwindcss()` dentro de `plugins`.
- Reemplaza `index.html` y `src/` con los de la carpeta `landing/`, y borra `src/App.css`.
```bash
npm run dev
```

# Control de calidad

Fecha: 23 de diciembre de 2026 · Versión revisada: app 1.2.0 · Expo ~58.1.5 · React Native 0.88.2 · React 19.3.0 · Vite ^8.4.3 · Tailwind ^4.3.5

## 1. Resultado general

La app y la landing **compilan, pasan el lint y no tienen secretos ni URLs inseguras en el código**. Quedan riesgos conocidos, todos ligados a que **esta versión es una demostración con datos ficticios** (sección 4). Lo único que no pude hacer en mi entorno es **ejecutar la app en un emulador o teléfono**: hay una lista de pruebas manuales en la sección 5.

## 2. Pruebas realizadas

| Prueba | Resultado |
|---|---|
| Lint de la app con la configuración del proyecto (`eslint`) | ✅ 0 errores, 0 avisos |
| Empaquetado de Android con Expo (`expo export --platform android`) | ✅ Compila; todos los imports y el JSON resuelven |
| `expo prebuild` de Android y revisión del `AndroidManifest.xml` | ✅ `allowBackup=false`; permisos mínimos; sin tráfico HTTP sin cifrar |
| Landing: `vite build` | ✅ |
| Landing: `oxlint` | ✅ 0 avisos, 0 errores |
| Landing: `npm audit` | ✅ 0 vulnerabilidades |
| App: `expo install --check` y `expo-doctor` | ✅ Dependencias al día (18 de 20 comprobaciones; las 2 restantes necesitan internet y no se pudieron ejecutar aquí, ejecútalas con `npx expo-doctor`) |
| Búsqueda de secretos, `http://` y `console.log` en el código | ✅ Sin coincidencias |
| App: `npm audit` | ⚠️ 7 avisos (ver sección 4) |

## 3. Problemas encontrados y corregidos

1. **Identidad en las claves de almacenamiento.** El número de identidad se usaba como prefijo de las claves locales. Ahora se usa un identificador interno.
2. **Permiso de galería innecesario.** El selector de imágenes del sistema no lo requiere; se eliminó la petición. Además se bloquearon permisos que la app no usa (micrófono, lectura y escritura de almacenamiento, ventana superpuesta).
3. **Copias de seguridad en la nube de Google.** Se desactivó `allowBackup`, para que documentos e imágenes no se copien fuera del teléfono.
4. **Notificaciones de medicamentos en la pantalla bloqueada.** El canal ahora es privado: el contenido no se muestra sin desbloquear.
5. **Tema claro forzado en Android.** Se agregó `expo-system-ui` (sin él, `userInterfaceStyle` no se aplicaba).
6. **Teclado.** Los formularios ahora mantienen los toques con el teclado abierto (antes había que tocar dos veces).
7. **Áreas táctiles pequeñas.** Los enlaces cortos ("Borrar", "Quitar") tienen margen táctil ampliado.
8. **"Borrar mis datos".** Ahora elimina también las imágenes guardadas y la cuenta local.
9. **Aviso de demostración.** El Login indica que acepta cualquier identidad de 8 o más dígitos; la contraseña nunca se guarda.
10. **`.gitignore` reforzado.** Llaves, certificados, `.env`, volcados de base de datos, respaldos y código nativo generado quedan fuera del repo.
11. **Código sin uso eliminado.** `Historial.js`, `src/mock.js` y `GradientBackground.jsx` (ya no se importaban) y las guías duplicadas `easy install.md` y `easy start.md`.

## 4. Riesgos conocidos (pendientes)

| Riesgo | Detalle | Qué hacer |
|---|---|---|
| **Autenticación de demostración** | No hay servidor: el login acepta cualquier dato. | Backend con JWT y segundo factor (ver `docs/INFRAESTRUCTURA.md`) |
| **Datos locales sin cifrar** | AsyncStorage y las imágenes del teléfono no están cifrados. | Usar **solo datos ficticios** hasta tener el backend; luego SecureStore y subida cifrada |
| **`npm audit` de la app (7 avisos: 5 moderados, 2 altos)** | Vienen de `minimatch` (herramientas de compilación de Expo) y de `css-select`/`domutils` (dependencias de `react-native-svg`). Son avisos de denegación de servicio al procesar contenido especialmente manipulado; la app solo dibuja SVG propios y no procesa SVG ni CSS externos. | **No** usar `npm audit fix --force` (puede subir o bajar Expo de versión). Actualizar con cada versión de Expo y volver a auditar |
| **OCR simulado en Expo Go** | El lector real (ML Kit) necesita un build de desarrollo. | `npx expo run:android` |
| **Pasos en Expo Go (Android)** | Expo Go no incluye el permiso de actividad física. | Build de desarrollo o APK |
| **Cuentas nuevas** | Muestran el expediente de demostración con su nombre. | Se resuelve con el backend |
| **Pagos y notificaciones** | Pagos simulados; recordatorios sin cancelación individual. | Pasarela real y gestión de recordatorios |
| **Contacto de la landing** | `landing/src/data/config.js` tiene el correo vacío; los enlaces del pie apuntan a `#`. | Configurar el correo y las páginas legales |
| **Menores de edad** | No se verifica la edad ni el tutor. | Definir con asesoría legal |

## 5. Pruebas manuales recomendadas (15 minutos)

1. Primer inicio: Bienvenida → Omitir → Login.
2. Crear cuenta: errores de validación y paso 3 con consentimientos.
3. Recuperar contraseña: los 3 pasos.
4. Entrar como paciente: las 5 pestañas y "Mi salud".
5. Medidas: agregar peso y presión, ver la gráfica; probar un valor inválido.
6. Documentos: escanear con la cámara (recorte), guardar, cerrar la app, abrir el documento desde la lista.
7. Medicación: marcar tomas y reabrir la pantalla.
8. Alimentación: agregar una comida con foto y borrarla.
9. Consentimientos: apagar una institución y confirmar el aviso.
10. Ajustes: cambiar la meta de pasos y revisar Inicio; probar "Borrar mis datos".
11. Entrar como personal de salud: Agenda → ficha → Nueva consulta → Guardar.
12. Rotar el teléfono y probar con letra grande del sistema.

## 6. Cómo repetir las pruebas

```powershell
cd mobile
npm ci
npx eslint .
npx expo export --platform android
npx expo-doctor
npm audit
cd ../landing
npm ci
npm run build
npm run lint
npm audit
```

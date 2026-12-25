# Infraestructura, servidor local y seguridad

Documento de planificación. **Hoy la app usa datos ficticios guardados en el teléfono**; aquí se define qué necesitamos para llevarla a un servidor propio, cómo la mantendremos segura y dónde hacer las primeras pruebas.

![Infraestructura de SaludHN](img/infraestructura.png)

## 1. Decisión: ¿AWS Amplify o mi computadora?

**Recomendación: para las primeras pruebas, tu computadora con Docker Compose. Amplify se queda solo con la landing (como ya está).**

| Opción | ¿Corre Django + PostgreSQL? | Privacidad | Costo | Esfuerzo | Cuándo usarla |
|---|---|---|---|---|---|
| **A. Tu computadora (Docker Compose)** | Sí, igual que en producción | Total: nada sale de tu red | Cero | Bajo | **Fase 1 (ahora)** |
| B. AWS Amplify como backend | **No** | Datos en la nube | Variable | Alto (otra arquitectura) | No recomendada |
| C. VPS / EC2 con Docker | Sí | Datos en la nube | Mensual | Medio | Solo demostraciones públicas con datos ficticios |
| D. Servidor propio (Linux) | Sí | Total | Equipo + electricidad | Medio-alto | **Fase 2 y 3** |

**Por qué:**
1. **Amplify no encaja con tu backend.** Amplify Hosting publica sitios estáticos y frameworks con renderizado en servidor, y su backend propio es serverless (autenticación, datos y funciones de Amplify). No está pensado para correr contenedores Docker con Django y PostgreSQL. Usarlo obligaría a rehacer la arquitectura que ya definiste.
2. **Probar como se va a desplegar.** Tu objetivo es un servidor Linux con Docker, PostgreSQL, nginx y Grafana/Prometheus, sin nube. Si las pruebas se hacen igual, no hay sorpresas al migrar.
3. **Privacidad desde el primer día.** Aunque los datos sean ficticios, conviene acostumbrarse a que los datos de salud no salgan de tu red. Subirlos a la nube pública exige acuerdos, revisión legal y controles que aún no tenemos.
4. **Costo y velocidad.** Local es gratis y permite reiniciar, borrar y reconstruir todo en minutos.
5. **Lo que se pierde:** acceso desde fuera de tu red. Se resuelve con la misma Wi-Fi o, para una demo puntual con datos ficticios, un túnel temporal (por ejemplo Cloudflare Tunnel).

La landing no tiene datos de salud, así que seguir en Amplify es seguro y cómodo.

## 2. Cómo conectar la app a tu computadora (Fase 1)

- **Emulador de Android Studio:** el servidor de tu PC se ve en `http://10.0.2.2:8000`.
- **Teléfono real en la misma Wi-Fi:** `http://<IP-de-tu-PC>:8000` (la ves con `ipconfig`). Hay que permitir el puerto en el Firewall de Windows (regla de entrada, perfil Privado).
- La dirección irá en una variable `EXPO_PUBLIC_API_URL` dentro de `mobile/.env` (ese archivo **no se sube** al repo; ya está en `.gitignore`).
- **HTTP contra HTTPS:** las apps de Android en modo *release* bloquean el tráfico HTTP sin cifrar. Para desarrollo (Expo Go o development build) funciona, pero para un APK de pruebas usaremos **HTTPS local** con un certificado de desarrollo (mkcert o Caddy). Es lo recomendado desde el inicio.
- **No subir documentos reales** hasta cumplir los criterios de la Fase 2 (sección 9).

## 3. Qué necesitamos

**Software (todo en contenedores):** Ubuntu Server LTS, Docker + Compose, Django + Django REST Framework, PostgreSQL con pgvector, Redis, MinIO (documentos e imágenes), nginx, Vault (llaves; en Fase 1 puede ser un archivo cifrado con `age`/`sops`), Prometheus + Grafana + Loki y, más adelante, Ollama.

**Hardware orientativo para el piloto:** CPU de 8 núcleos o más, 32 GB de RAM, SSD NVMe de 1 TB en espejo (RAID 1), UPS, disco externo para respaldos y, si se quiere un modelo de lenguaje local fluido, una GPU con 12 GB de memoria o más. *Son cifras de referencia; se afinan con una prueba de carga.*

**Personas:** desarrollo, seguridad/infraestructura, un médico asesor para validar los formularios y asesoría legal.

**Aspectos legales (consultar a un abogado local):** normativa hondureña de protección de datos, consentimiento informado, retención y borrado, menores de edad, y dejar claro que la app organiza información y **no diagnostica**.

## 4. Base de datos (PostgreSQL)

El archivo `mobile/src/data/expediente.json` ya tiene la forma del modelo. Cada lista será una tabla:

| Clave del JSON | Tabla | Notas |
|---|---|---|
| `paciente` | `pacientes` | Identidad cifrada + hash HMAC para buscar |
| `alergias`, `condiciones`, `antecedentes`, `vacunas` | tablas con `paciente_id` | |
| `consultas` | `consultas` | `institucion_id`, `medico_id`, CIE-10 |
| `resultados`, `recetas`, `interconsultas` | tablas con `consulta_id` | |
| `citas` | `citas` + `pagos` | |
| `medidas`, `signosVitales` | `medidas` | tipo, valor, valor2, origen; base de las gráficas |
| `accesos` | `accesos_auditoria` | Solo se agrega, nunca se edita |
| `consentimientos` | `consentimientos` | Paciente ↔ institución |
| (nuevas) | `usuarios`, `instituciones`, `personal_salud`, `documentos`, `comidas`, `pasos_diarios` | |
| (RAG) | `fragmentos` (texto + `embedding vector`) | Siempre con `paciente_id` |

Reglas: identificadores UUID, `institucion_id` en todo (multi-hospital), marcas de tiempo, borrado lógico y una sola fuente de verdad por dato.

## 5. API con Django

**Aplicaciones:** `accounts`, `patients`, `clinical`, `appointments`, `documents`, `health`, `consents`, `audit`, `rag`.
**Paquetes:** Django REST Framework, SimpleJWT, drf-spectacular (documentación OpenAPI), django-axes (bloqueo por intentos), django-cors-headers, argon2, django-storages (MinIO), Celery.

La app ya marca con `TODO` cada llamada futura:

| Endpoint | Pantalla que lo usa |
|---|---|
| `POST /api/auth/registro`, `POST /api/auth/login` | Crear cuenta, Login |
| `GET /api/pacientes/me/expediente` | Expediente, Inicio, Perfil |
| `PATCH /api/pacientes/me` | Editar perfil |
| `GET/POST /api/citas`, `POST /api/pagos` | Citas |
| `POST /api/documentos` (subida cifrada) | Documentos |
| `POST /api/medidas` | Mis medidas |
| `POST /api/comidas` | Alimentación |
| `GET/PUT /api/actividad/pasos` | Inicio (pasos) |
| `PUT /api/consentimientos/{id}` | Consentimientos |
| `POST /api/consultas` | Nueva consulta (médico) |

## 6. Login, cuentas y recuperación

- **Registro:** datos personales → verificación de correo o SMS con código → consentimiento. Contraseñas con **Argon2id**; nunca se registran en logs.
- **Login:** identidad + contraseña → *access token* de 15 minutos y *refresh token* rotativo; el personal de salud además usa **segundo factor (TOTP)**.
- **Recuperación:** código de un solo uso que caduca a los 10 minutos, con límite de intentos.
- **Sesiones:** cerrar sesión revoca el *refresh token*; bloqueo temporal tras intentos fallidos.
- **En el teléfono:** los tokens van en `expo-secure-store` (Keystore/Keychain), **no** en AsyncStorage.
- **Permisos:** roles (paciente, médico, enfermería, recepción, laboratorio, farmacia, administrador, auditor) + relación médico–paciente + consentimiento por institución + acceso de emergencia con justificación y aviso posterior.

## 7. Seguridad y cifrado

| Capa | Medida |
|---|---|
| En tránsito | TLS 1.2+ en nginx, HSTS; opcional mTLS entre servicios |
| En reposo (disco) | Cifrado de disco completo con LUKS |
| En reposo (datos) | Cifrado por campo (AES-GCM) para identidad, diagnósticos y notas; PostgreSQL con `pgcrypto` donde convenga |
| Documentos | MinIO con cifrado del lado del servidor y llaves de Vault |
| Llaves | Vault, rotación periódica, **nunca** junto a los datos |
| Búsquedas | HMAC de la identidad para buscar sin descifrar |
| Mínimo acceso | RLS (seguridad por filas) en PostgreSQL + permisos por rol |
| Auditoría | Tabla de solo agregar + Loki; el paciente ve quién consultó su expediente |
| Respaldos | Cifrados (`restic`/`age`), regla 3-2-1, restauración probada cada trimestre |
| Servidor | Firewall, SSH solo con llave, fail2ban, contenedores sin root, imágenes mínimas, escaneo con Trivy, actualizaciones automáticas |
| Secretos | `.env` fuera del repo, Docker secrets |
| App móvil | SecureStore, `allowBackup=false`, permisos mínimos, notificaciones privadas en pantalla bloqueada |
| RAG | Se filtra por paciente y permisos **antes** de buscar; cada consulta queda registrada |

## 8. Esquema de `docker-compose` (se generará en la entrega del backend)

```yaml
services:
  db:       { image: pgvector/pgvector:pg16, volumes: [pgdata:/var/lib/postgresql/data], env_file: .env }
  redis:    { image: redis:7 }
  minio:    { image: minio/minio, command: server /data, volumes: [minio:/data] }
  backend:  { build: ./backend, depends_on: [db, redis, minio], env_file: .env }
  worker:   { build: ./backend, command: celery -A config worker, depends_on: [backend] }
  nginx:    { image: nginx:stable, ports: ["443:443"], depends_on: [backend] }
  # más adelante: vault, prometheus, grafana, loki, ollama
```

## 9. Fases y criterios de salida

| Fase | Contenido | Se pasa a la siguiente cuando… |
|---|---|---|
| **0 · Hoy** | App y landing con datos locales ficticios | La interfaz está aprobada |
| **1 · Tu computadora** | Compose con Django, PostgreSQL, MinIO, nginx; registro y login reales; la app deja de usar el JSON | Pasan las pruebas del backend y la app funciona contra el servidor local |
| **2 · Servidor propio** | Linux, HTTPS, cifrado de disco, Vault, respaldos probados, monitoreo | Revisión de seguridad hecha y respaldo restaurado con éxito |
| **3 · Piloto en un hospital** | Red interna, auditoría, formación del personal, revisión legal | Sin hallazgos críticos y consentimientos listos |

## 10. Riesgos y decisiones pendientes

- Normativa hondureña de datos de salud: confirmar requisitos con un abogado.
- Verificación de identidad real (cómo se comprueba la persona que crea una cuenta).
- Pasarela de pagos local.
- Qué hospital será el piloto y con qué sistemas debe integrarse.
- Hardware definitivo y quién administra el servidor.

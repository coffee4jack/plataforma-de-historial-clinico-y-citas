# Publicar la landing en AWS Amplify (plan gratuito)

Esta configuración publica únicamente la web estática de `landing/` (Vite + React). No despliega la app móvil Expo ni crea una API o base de datos.

## Antes de publicar

- Necesitas una cuenta AWS y autorizar a Amplify para acceder al repositorio de GitHub.
- Usa el plan **Basic**, que la página oficial muestra a **$0 al mes**. Las cuotas se comparten con otras apps de Amplify de la misma cuenta.
- La landing usa Vite 8, que requiere Node.js `^20.19.0` o `>=22.12.0`. En Amplify, selecciona Node.js 22 en **Build image settings → Live package updates**; no selecciones `latest`.
- Usa la URL gratuita que Amplify proporciona. No añadas un dominio comprado, servicios AWS adicionales, una base de datos ni un backend si quieres mantenerte en el plan gratuito.

## Conectar el repositorio

1. Abre [AWS Amplify](https://console.aws.amazon.com/amplify/) y elige crear una aplicación web alojada desde Git.
2. Conecta GitHub y selecciona `coffee4jack/plataforma-de-historial-clinico-y-citas` y la rama `version_1.1.0`.
3. Configura la raíz de la aplicación como `landing`. Amplify debe establecer `AMPLIFY_MONOREPO_APP_ROOT=landing`; si la app ya existía, confirma este valor en las variables de entorno.
4. Conserva la configuración de build del repositorio en `amplify.yml`. Si la consola solicita valores manuales, usa:
   - Instalar: `npm ci --prefix landing`
   - Compilar: `npm run build --prefix landing`
   - Artefactos: `landing/dist`
5. Revisa que el plan seleccionado sea **Basic ($0/mes)** y despliega. Cuando termine, abre la URL que aparece en Amplify.

El archivo `amplify.yml` está en la raíz porque el repositorio también contiene `mobile/`. Indica a Amplify que use el lockfile y los comandos de `landing/`; no subas `node_modules` ni `dist` a GitHub.

## Verificar antes o después del despliegue

Desde la raíz del repositorio:

```powershell
npm ci --prefix landing
npm run build --prefix landing
```

El build debe terminar correctamente y generar `landing/dist/`. La landing actual no usa rutas de una SPA, así que no requiere una regla de rewrite. Si más adelante se agregan rutas cliente, configura una rewrite de Amplify hacia `/index.html`.

Si ya existe una app de Amplify conectada a otra rama, actualiza su rama de despliegue a `version_1.1.0` en la configuración de la app; cambiar la rama predeterminada de GitHub no cambia automáticamente la rama que Amplify vigila.

Los siguientes pushes a `version_1.1.0` activan nuevos despliegues cuando esa rama está conectada en Amplify. Revisa los logs de build y **Billing → Free Tier/Amplify usage** periódicamente.

## Costos y límites

Según la [página oficial de precios](https://aws.amazon.com/amplify/pricing/) consultada el 20 de diciembre de 2026, Basic cuesta $0 al mes e incluye cuotas mensuales compartidas por cuenta: 5 horas-vCPU y 400 GB-horas de memoria para hosting/builds, hasta 1 millón de solicitudes y 100 GB de transferencia. En Basic, al llegar a un límite, el recurso puede pausarse hasta el siguiente ciclo. Otros servicios de AWS, dominios y recursos que crees por separado pueden generar cargos.

Confirma las cuotas y condiciones vigentes en la [documentación de precios de Amplify](https://docs.aws.amazon.com/amplify/latest/userguide/pricing.html) antes de aceptar cambios de plan o habilitar otros recursos. Si la consola pide cambiar a un plan de pago, no confirmes.

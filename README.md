# SalmonWise Inventory

Frontend de un sistema de gestión de inventario industrial, desarrollado con React, TypeScript y Vite. Se comunica con el backend [AXIOUS](https://github.com/Gueremy/AXIOUS) mediante una API REST y utiliza contratos de API v2.

## Funcionalidades implementadas en el código

- Autenticación, renovación de sesión y contexto de permisos.
- Gestión de sedes, ubicaciones, artículos, movimientos y alertas.
- Paneles, reportes y reconciliación de inventario.
- Manejo de errores de API y pruebas de contratos.

## Arquitectura

```text
React + TypeScript → cliente HTTP → API AXIOUS (FastAPI) → PostgreSQL
```

## Ejecución local

Requiere Node.js 22 y un backend de demostración aislado, con datos sintéticos.

```bash
npm ci
cp .env.example .env.local
npm run dev
```

Configurar `VITE_API_BASE_URL` con la URL del backend local (por defecto, http://localhost:8000). Autorizar el origen real del frontend en el backend. No introducir secretos en variables VITE_.

## Validación

```bash
npm test
npx tsc --noEmit -p tsconfig.app.json
npm run build
npm run lint
```

La [validación del frontend del 15 de noviembre de 2026](https://github.com/Gueremy/salmonwise-inventory/actions/runs/43739670534) aprobó sobre el commit b9919c5e de `feature/optimizacion-visual`. El workflow valida pruebas, TypeScript y build; el lint es una comprobación adicional pendiente. Los tests de contratos utilizan respuestas simuladas: no equivalen a una prueba de integración con una base real.

## Estado del portafolio

Versión candidata: `feature/optimizacion-visual`. Backend candidato: `security/phase-1-pilot-config` de AXIOUS. Pendiente: prueba conjunta de autenticación, permisos, movimientos y reportes con datos ficticios, revisión de dependencia y demo. No se afirma una instalación industrial en producción ni se publican datos de clientes.

## Demo de prueba en Render

[SalmoTrack v3 — entorno de prueba](https://salmotrack-v3-prueba.onrender.com)

URL facilitada por el propietario el 3 de diciembre de 2026. Disponibilidad, versión desplegada, origen del backend y flujos funcionales pendientes de verificar. No introducir datos reales ni modificar el servicio desde este PR.

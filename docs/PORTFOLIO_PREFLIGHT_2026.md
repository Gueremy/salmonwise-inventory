# Configuración de API y rama candidata

Revisión: 9 de diciembre de 2026 (Chile).

`main` de AXIOUS contiene 11 commits adicionales a v3 y `main` del frontend contiene 27. Ambas comparaciones son `ahead` sin commits exclusivos en v3. Candidata: main + main, conservando v3 sin cambios. Esta selección se basa en ascendencia y CI; no certifica flujos remotos autenticados.

Esta corrección elimina dos definiciones independientes de la URL de API. Normaliza el origen y rechaza credenciales, querystrings, rutas y HTTP fuera de loopback. Compilar sin VITE_API_BASE_URL ahora falla con un mensaje claro; desarrollo conserva localhost:8000. El origen HTTPS real debe configurarse en Render y autorizarse exactamente en CORS_ORIGINS de AXIOUS. No añadir secretos a VITE_.

El CI utiliza un origen reservado `.invalid` únicamente para comprobar compilación; ese artefacto no se despliega. E2E usa localhost explícito. El workflow de navegador ahora ejecuta main con backend main y conserva v3 con backend v3. No introduce datos reales ni ejecuta operaciones en Render.

Render confirmó backend AXIOUS main en el SHA `081885f2e9d5e0b179f9fb307d5ecaca65d4d606`. El frontend histórico `salmotrack-v3-prueba` no apareció en el workspace accesible; no se puede atribuirle un SHA con esta conexión. No se modifican servicios existentes ni se ejecutan seeds sobre su base.

La base Free `axious-db` ya ocupa el único cupo de PostgreSQL gratuito del workspace. Según la documentación oficial (https://render.com/docs/free), una base Free expira a los 30 días y los servicios web comparten 750 horas al mes. Se requiere un destino de demostración dedicado antes de probar escrituras remotas. No reutilizar una base industrial sin verificar aislamiento.

Validación local: `node --test scripts/tests/base-url.test.mjs`. Las suites completas TypeScript/Vitest/Playwright se deben consultar en los checks del PR; no fueron ejecutadas en el terminal local porque no se pudo clonar ni instalar dependencias por el bloqueo de red.

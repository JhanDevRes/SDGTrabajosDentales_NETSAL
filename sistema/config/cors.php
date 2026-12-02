<?php

/*
|--------------------------------------------------------------------------
| Intercambio de recursos de origen cruzado (CORS)
|--------------------------------------------------------------------------
|
| El landing estático y la API Laravel pueden estar en orígenes distintos,
| por ejemplo Vercel y Railway. En producción, CORS_ALLOWED_ORIGINS debe
| contener el origen HTTPS exacto del landing.
|
| Solo se habilitan las rutas api/*, los métodos que realmente se usan y los
| orígenes configurados. El valor predeterminado cubre desarrollo local y el
| dominio de producción del landing.
| No se permite el envío de cookies (supports_credentials = false).
|
*/

return [

    'paths' => ['api/*'],

    'allowed_methods' => ['GET', 'POST', 'OPTIONS'],

    // Lista separada por comas en .env (CORS_ALLOWED_ORIGINS).
    'allowed_origins' => array_values(array_filter(array_map(
        'trim',
        explode(',', (string) env(
            'CORS_ALLOWED_ORIGINS',
            'http://localhost,http://127.0.0.1,https://sdgtrabajosdentalesnetsal.vercel.app'
        ))
    ))),

    'allowed_origins_patterns' => [],

    'allowed_headers' => ['Content-Type', 'Accept', 'X-Requested-With'],

    // Encabezados de diagnóstico que el sitio puede leer (los usa el modo depuración).
    'exposed_headers' => ['X-Consultas', 'X-Tiempo-Consultas'],

    'max_age' => 3600,

    'supports_credentials' => false,

];

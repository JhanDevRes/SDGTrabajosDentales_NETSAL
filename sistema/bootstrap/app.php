<?php

use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        api: __DIR__.'/../routes/api.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        // Confía en el proxy inverso de Railway para reconocer HTTPS.
        $middleware->trustProxies(at: '*');

        $middleware->alias([
            'role' => \App\Http\Middleware\EnsureUserHasRole::class,
        ]);

        // Instrumentación de consultas: cuenta y registra consultas lentas.
        // Solo actúa si config('consultas.activo') es true (ver .env).
        $middleware->web(append: [
            \App\Http\Middleware\RegistraConsultas::class,
        ]);

        $middleware->redirectGuestsTo(fn () => route('login'));

        // Un usuario con sesión abierta que visita /login vuelve al panel.
        // Se usa route() para que la URL conserve la subcarpeta del despliegue.
        $middleware->redirectUsersTo(fn () => route('panel'));
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        //
    })->create();

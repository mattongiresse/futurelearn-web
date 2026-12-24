<?php

use App\Http\Middleware\HandleInertiaRequests;
use Illuminate\Foundation\Application;
use Illuminate\Foundation\Configuration\Exceptions;
use Illuminate\Foundation\Configuration\Middleware;
use Illuminate\Http\Middleware\AddLinkHeadersForPreloadedAssets;
use Illuminate\Http\Request;
use Inertia\ExceptionResponse;
use Inertia\Inertia;

return Application::configure(basePath: dirname(__DIR__))
    ->withRouting(
        web: __DIR__.'/../routes/web.php',
        commands: __DIR__.'/../routes/console.php',
        health: '/up',
    )
    ->withMiddleware(function (Middleware $middleware): void {
        $middleware->web(append: [
            HandleInertiaRequests::class,
            AddLinkHeadersForPreloadedAssets::class,
        ]);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        $exceptions->shouldRenderJsonWhen(
            fn (Request $request) => $request->is('api/*') || $request->expectsJson(),
        );

        // Pages d'erreur aux couleurs du site
        Inertia::handleExceptionsUsing(function (ExceptionResponse $response) {
            $status = $response->statusCode();

            // Trop d'envois du formulaire : on reste sur la page avec un message
            if ($status === 429) {
                return back()->withErrors([
                    'form' => 'Trop de messages envoyés. Merci de réessayer dans quelques minutes, ou écrivez-nous sur WhatsApp.',
                ]);
            }

            // En local, on garde la page de debug de Laravel pour les erreurs serveur
            if ($status >= 500 && config('app.debug')) {
                return null;
            }

            if (in_array($status, [403, 404, 500, 503])) {
                return $response->render('error', ['status' => $status])->withSharedData();
            }

            return null;
        });
    })->create();

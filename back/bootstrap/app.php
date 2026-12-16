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
        // 画面は Next.js 側にあるので、未ログインでもログイン画面へは移さない
        $middleware->redirectGuestsTo(fn () => null);
    })
    ->withExceptions(function (Exceptions $exceptions): void {
        // API のエラーは、いつも JSON で返す（未ログインは 401）
        $exceptions->shouldRenderJsonWhen(fn ($request, $e) => $request->is("api/*") || $request->expectsJson());
    })->create();

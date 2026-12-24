<!DOCTYPE html>
<html lang="fr">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="theme-color" content="#0B1220">
        <meta name="description" content="{{ config('site.name') }} accompagne étudiants, travailleurs et familles dans leurs démarches d'immigration : visas, regroupement familial, immigration permanente. Agence à Yaoundé, Cameroun.">

        <meta property="og:type" content="website">
        <meta property="og:site_name" content="{{ config('site.name') }}">
        <meta property="og:title" content="{{ config('site.name') }} · Agence d'immigration">
        <meta property="og:description" content="{{ config('site.tagline') }}. Visas étudiant et travail, regroupement familial, immigration permanente.">
        <meta property="og:image" content="{{ url('/images/heroes/hublot.webp') }}">
        <meta property="og:locale" content="fr_FR">

        <link rel="icon" type="image/png" href="/favicon.png">
        <link rel="apple-touch-icon" href="/apple-touch-icon.png">
        <link rel="preconnect" href="https://flagcdn.com">

        @fonts
        @vite(['resources/css/app.css', 'resources/js/app.tsx'])
        <x-inertia::head>
            <title>{{ config('site.name') }}</title>
        </x-inertia::head>
    </head>
    <body class="antialiased">
        <x-inertia::app />
    </body>
</html>

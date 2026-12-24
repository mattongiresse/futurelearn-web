<!DOCTYPE html>
<html lang="fr">
    <head>
        <meta charset="utf-8">
        <meta name="viewport" content="width=device-width, initial-scale=1">
        <meta name="theme-color" content="#F8F7F3">
        @php
            $description = config('site.pages.'.request()->route()?->getName(), config('site.pages.home'));
            $contact = config('site.contact');
            $schema = [
                '@context' => 'https://schema.org',
                '@type' => 'TravelAgency',
                'name' => config('site.name'),
                'description' => config('site.pages.home'),
                'url' => url('/'),
                'logo' => url('/images/brand/logo-complet.png'),
                'image' => url('/images/heroes/hublot.webp'),
                'email' => $contact['email'],
                'telephone' => $contact['phone'],
                'address' => [
                    '@type' => 'PostalAddress',
                    'streetAddress' => $contact['address'],
                    'addressLocality' => 'Yaoundé',
                    'addressCountry' => 'CM',
                ],
                'areaServed' => 'CM',
            ];
            if (request()->routeIs('home')) {
                $faq = [
                    '@context' => 'https://schema.org',
                    '@type' => 'FAQPage',
                    'mainEntity' => array_map(fn ($item) => [
                        '@type' => 'Question',
                        'name' => $item['question'],
                        'acceptedAnswer' => ['@type' => 'Answer', 'text' => $item['answer']],
                    ], config('site.faq')),
                ];
            }
        @endphp
        <meta name="description" content="{{ $description }}">
        <link rel="canonical" href="{{ url()->current() }}">

        <meta property="og:type" content="website">
        <meta property="og:site_name" content="{{ config('site.name') }}">
        <meta property="og:title" content="{{ config('site.name') }} · Agence d'immigration">
        <meta property="og:description" content="{{ $description }}">
        <meta property="og:url" content="{{ url()->current() }}">
        <meta property="og:image" content="{{ url('/images/heroes/hublot.webp') }}">
        <meta property="og:locale" content="fr_FR">

        <link rel="icon" type="image/png" href="/favicon.png">
        <link rel="apple-touch-icon" href="/apple-touch-icon.png">
        <link rel="preconnect" href="https://flagcdn.com">

        <script type="application/ld+json">{!! json_encode($schema, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG) !!}</script>
        @isset($faq)
            <script type="application/ld+json">{!! json_encode($faq, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG) !!}</script>
        @endisset

        @fonts
        @viteReactRefresh
        @vite(['resources/css/app.css', 'resources/js/app.tsx'])
        <x-inertia::head>
            <title>{{ config('site.name') }}</title>
        </x-inertia::head>
    </head>
    <body class="antialiased">
        <x-inertia::app />
    </body>
</html>

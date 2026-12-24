<?php

namespace App\Http\Middleware;

use Illuminate\Http\Request;
use Inertia\Middleware;

class HandleInertiaRequests extends Middleware
{
    protected $rootView = 'app';

    public function version(Request $request): ?string
    {
        return parent::version($request);
    }

    /**
     * Données disponibles sur toutes les pages (en-tête, pied de page, WhatsApp).
     *
     * @return array<string, mixed>
     */
    public function share(Request $request): array
    {
        return [
            ...parent::share($request),
            'site' => fn () => [
                'name' => config('site.name'),
                'shortName' => config('site.short_name'),
                'tagline' => config('site.tagline'),
                'contact' => config('site.contact'),
                'socials' => array_filter(config('site.socials')),
            ],
        ];
    }
}

<?php

namespace App\Http\Controllers;

use App\Models\Destination;
use App\Models\Service;
use Illuminate\Http\Response as HttpResponse;
use Inertia\Inertia;
use Inertia\Response;

class PageController extends Controller
{
    public function home(): Response
    {
        return Inertia::render('home', [
            'destinations' => Destination::published()->get(),
            'services' => Service::published()->get(),
            'whyUs' => config('site.why_us'),
            'process' => config('site.process'),
            'faq' => config('site.faq'),
        ]);
    }

    public function about(): Response
    {
        return Inertia::render('about', [
            'values' => config('site.values'),
            'roles' => config('site.roles'),
            'commitments' => config('site.commitments'),
        ]);
    }

    public function services(): Response
    {
        return Inertia::render('services', [
            'services' => Service::published()->get(),
            'destinations' => Destination::published()->get(),
        ]);
    }

    public function process(): Response
    {
        return Inertia::render('process', [
            'steps' => config('site.process'),
            'faq' => config('site.faq'),
        ]);
    }

    public function contact(): Response
    {
        return Inertia::render('contact', [
            'services' => config('site.contact_services'),
        ]);
    }

    public function privacy(): Response
    {
        return Inertia::render('privacy', [
            'updatedAt' => '24 décembre 2026',
        ]);
    }

    /** Plan du site pour les moteurs de recherche. */
    public function sitemap(): HttpResponse
    {
        $routes = ['home', 'about', 'services', 'process', 'contact', 'privacy'];

        return response()
            ->view('sitemap', ['urls' => array_map(fn (string $name) => route($name), $routes)])
            ->header('Content-Type', 'application/xml');
    }

    public function robots(): HttpResponse
    {
        return response("User-agent: *\nDisallow:\n\nSitemap: ".route('sitemap')."\n")
            ->header('Content-Type', 'text/plain');
    }
}

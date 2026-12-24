<?php

namespace App\Http\Controllers;

use App\Models\Destination;
use App\Models\Service;
use App\Models\Testimonial;
use Inertia\Inertia;
use Inertia\Response;

class PageController extends Controller
{
    public function home(): Response
    {
        return Inertia::render('home', [
            'destinations' => Destination::published()->get(),
            'services' => Service::published()->get(),
            'testimonials' => Testimonial::published()->get(),
            'whyUs' => config('site.why_us'),
            'process' => config('site.process'),
        ]);
    }

    public function about(): Response
    {
        return Inertia::render('about', [
            'values' => config('site.values'),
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
        ]);
    }

    public function contact(): Response
    {
        return Inertia::render('contact', [
            'services' => config('site.contact_services'),
        ]);
    }
}

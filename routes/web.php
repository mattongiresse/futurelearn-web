<?php

use App\Http\Controllers\ContactController;
use App\Http\Controllers\PageController;
use Illuminate\Support\Facades\Route;

Route::controller(PageController::class)->group(function () {
    Route::get('/', 'home')->name('home');
    Route::get('/a-propos', 'about')->name('about');
    Route::get('/services', 'services')->name('services');
    Route::get('/processus', 'process')->name('process');
    Route::get('/contact', 'contact')->name('contact');
    Route::get('/confidentialite', 'privacy')->name('privacy');
    Route::get('/sitemap.xml', 'sitemap')->name('sitemap');
    Route::get('/robots.txt', 'robots')->name('robots');
});

// 5 envois maximum par tranche de 10 minutes et par adresse IP
Route::post('/contact', [ContactController::class, 'store'])
    ->middleware('throttle:5,10')
    ->name('contact.store');

// Anciennes adresses du site Flutter
Route::redirect('/about', '/a-propos', 301);
Route::redirect('/process', '/processus', 301);

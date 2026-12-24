<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Remplit le contenu du site. Relançable sans doublons :
     * php artisan db:seed
     */
    public function run(): void
    {
        $this->call([
            DestinationSeeder::class,
            ServiceSeeder::class,
            TestimonialSeeder::class,
        ]);
    }
}

<?php

namespace Database\Seeders;

use App\Models\Destination;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class DestinationSeeder extends Seeder
{
    /**
     * Pays de destination. Les photos sont dans public/images/destinations/.
     * Le drapeau est déduit du code pays ISO (flagcdn.com).
     */
    public function run(): void
    {
        $destinations = [
            ['name' => 'Canada', 'country_code' => 'ca', 'city' => 'Toronto', 'tagline' => 'Études, travail et résidence permanente', 'image' => 'canada'],
            ['name' => 'France', 'country_code' => 'fr', 'city' => 'Paris', 'tagline' => 'Campus France, études et regroupement familial', 'image' => 'france'],
            ['name' => 'Allemagne', 'country_code' => 'de', 'city' => 'Berlin', 'tagline' => 'Formations, Ausbildung et emploi qualifié', 'image' => 'allemagne'],
            ['name' => 'Royaume-Uni', 'country_code' => 'gb', 'city' => 'Londres', 'tagline' => 'Universités de renom et visas de travail', 'image' => 'royaume_uni'],
            ['name' => 'Suisse', 'country_code' => 'ch', 'city' => 'Zurich', 'tagline' => "Écoles d'excellence et emploi qualifié", 'image' => 'suisse'],
            ['name' => 'Turquie', 'country_code' => 'tr', 'city' => 'Istanbul', 'tagline' => 'Études abordables entre Europe et Asie', 'image' => 'turquie'],
            ['name' => 'Luxembourg', 'country_code' => 'lu', 'city' => 'Luxembourg', 'tagline' => "Carrières internationales au cœur de l'Europe", 'image' => 'luxembourg'],
            ['name' => 'Chine', 'country_code' => 'cn', 'city' => 'Shanghai', 'tagline' => "Bourses d'études et opportunités d'affaires", 'image' => 'chine'],
        ];

        foreach ($destinations as $position => $data) {
            Destination::updateOrCreate(
                ['slug' => Str::slug($data['name'])],
                [...$data, 'image' => "/images/destinations/{$data['image']}.webp", 'position' => $position],
            );
        }
    }
}

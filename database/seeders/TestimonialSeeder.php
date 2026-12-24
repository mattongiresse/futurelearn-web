<?php

namespace Database\Seeders;

use App\Models\Testimonial;
use Illuminate\Database\Seeder;

class TestimonialSeeder extends Seeder
{
    /**
     * ⚠ CONTENU DE DÉMONSTRATION : noms, photos et citations sont fictifs.
     * À remplacer par de vrais témoignages de clients (avec leur accord)
     * avant la mise en ligne.
     */
    public function run(): void
    {
        $testimonials = [
            [
                'name' => 'Arnaud T.',
                'project' => 'Visa Étudiant',
                'destination' => 'Canada',
                'country_code' => 'ca',
                'quote' => "Du choix de l'université jusqu'au visa, tout a été clair. On m'a expliqué chaque document et j'ai reçu ma lettre d'admission à Montréal sans stress.",
                'avatar' => 'client_1',
            ],
            [
                'name' => 'Carine M.',
                'project' => 'Regroupement Familial',
                'destination' => 'France',
                'country_code' => 'fr',
                'quote' => "Le dossier de regroupement me faisait peur. L'équipe a tout vérifié avec moi et m'a tenue informée sur WhatsApp à chaque étape.",
                'avatar' => 'client_2',
            ],
            [
                'name' => 'Kevin N.',
                'project' => 'Visa Travail',
                'destination' => 'Allemagne',
                'country_code' => 'de',
                'quote' => "Préparation de l'entretien, traduction des diplômes, contrat : un accompagnement sérieux qui m'a permis de démarrer mon poste à Berlin.",
                'avatar' => 'client_3',
            ],
            [
                'name' => 'Pauline E.',
                'project' => 'Conseil & Orientation',
                'destination' => 'Suisse',
                'country_code' => 'ch',
                'quote' => "En une séance, j'ai compris quel programme correspondait à mon profil. Des conseils honnêtes et des tarifs annoncés dès le départ.",
                'avatar' => 'client_4',
            ],
        ];

        foreach ($testimonials as $position => $data) {
            Testimonial::updateOrCreate(
                ['name' => $data['name'], 'project' => $data['project']],
                [...$data, 'avatar' => "/images/temoignages/{$data['avatar']}.webp", 'position' => $position],
            );
        }
    }
}

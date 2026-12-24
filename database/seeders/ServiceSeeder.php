<?php

namespace Database\Seeders;

use App\Models\Service;
use Illuminate\Database\Seeder;
use Illuminate\Support\Str;

class ServiceSeeder extends Seeder
{
    /**
     * Services de l'agence. "icon" est un nom d'icône Lucide (https://lucide.dev),
     * voir resources/js/components/service-icon.tsx pour la liste disponible.
     * Les 4 services "is_featured" sont mis en avant sur la page d'accueil.
     */
    public function run(): void
    {
        $services = [
            [
                'title' => 'Visa Étudiant',
                'icon' => 'graduation-cap',
                'description' => "Choix de l'établissement, constitution du dossier, lettre de motivation, preuves financières et suivi jusqu'à l'obtention du visa.",
                'highlights' => ["Choix de l'école et admission", 'Lettre de motivation', 'Preuves financières'],
                'image' => 'visa_etudiant',
                'is_featured' => true,
            ],
            [
                'title' => 'Visa Travail',
                'icon' => 'briefcase',
                'description' => "Accompagnement pour les offres d'emploi, contrat de travail, autorisations et dépôt du dossier auprès des autorités compétentes.",
                'highlights' => ["Offres et contrat d'emploi", 'Autorisations de travail', 'Dépôt du dossier'],
                'image' => 'visa_travail',
                'is_featured' => true,
            ],
            [
                'title' => 'Regroupement Familial',
                'icon' => 'users',
                'description' => 'Aide complète pour réunir votre famille : constitution du dossier, documents requis, suivi administratif et conseils personnalisés.',
                'highlights' => ['Liste des pièces requises', 'Suivi administratif', 'Conseils personnalisés'],
                'image' => 'regroupement_familial',
                'is_featured' => true,
            ],
            [
                'title' => 'Immigration Permanente',
                'icon' => 'plane-takeoff',
                'description' => "Étude de votre profil, choix du programme adapté, préparation rigoureuse du dossier et accompagnement jusqu'à la décision finale.",
                'highlights' => ['Évaluation du profil', 'Choix du programme', "Suivi jusqu'à la décision"],
                'image' => 'immigration_permanente',
                'is_featured' => true,
            ],
            [
                'title' => 'Assistance Administrative',
                'icon' => 'file-text',
                'description' => 'Aide à la rédaction de documents officiels, vérification de dossiers, traduction et préparation intensive aux entretiens.',
                'highlights' => ['Rédaction et traduction', 'Vérification de dossiers', "Préparation à l'entretien"],
                'image' => 'assistance_administrative',
            ],
            [
                'title' => 'Conseil & Orientation',
                'icon' => 'compass',
                'description' => "Séance de conseil personnalisée pour évaluer votre projet et définir la meilleure stratégie d'immigration.",
                'highlights' => ['Analyse de votre projet', 'Stratégie sur mesure', 'Plan d\'action clair'],
                'image' => 'conseil_orientation',
            ],
            [
                'title' => 'Formations',
                'icon' => 'award',
                'description' => "Programmes d'apprentissage et préparation linguistique ou professionnelle pour réussir pleinement votre intégration.",
                'highlights' => ['Préparation linguistique', 'Formations professionnelles', 'Aide à l\'intégration'],
                'image' => 'formations',
            ],
        ];

        foreach ($services as $position => $data) {
            Service::updateOrCreate(
                ['slug' => Str::slug($data['title'])],
                [
                    ...$data,
                    'image' => "/images/services/{$data['image']}.webp",
                    'is_featured' => $data['is_featured'] ?? false,
                    'position' => $position,
                ],
            );
        }
    }
}

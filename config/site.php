<?php

/*
|--------------------------------------------------------------------------
| Informations de l'agence
|--------------------------------------------------------------------------
|
| Tout le contenu "fixe" du site (coordonnées, valeurs, étapes...) est ici.
| Les contenus en liste (destinations, services, témoignages) sont en base
| de données et remplis par les seeders : database/seeders/.
|
*/

return [

    'name' => 'FUTURELEARN AND SERVICES',
    'short_name' => 'FUTURELEARN',
    'tagline' => "Votre partenaire de confiance pour l'immigration",

    'contact' => [
        'email' => env('AGENCY_EMAIL', 'anto.flory.future@gmail.com'),
        'phone' => '+237674459236',
        'phone_display' => '+237 674 45 92 36',
        // Format international, chiffres uniquement
        'whatsapp' => '237674459236',
        'whatsapp_message' => "Bonjour FUTURELEARN, je souhaite avoir plus d'informations.",
        'address' => 'Rue 7.265, Biyem-Assi',
        'city' => 'Yaoundé 3, Cameroun',
        'map_embed' => 'https://www.google.com/maps/embed?pb=!4v1797077447351!6m8!1m7!1sCAoSHENJQUJJaER5OXVoZnozLU1USVNxRlJ5bUY5ZVk.!2m2!1d3.846021802445005!2d11.4935267274933!3f6.466293626828019!4f-1.0639268522228633!5f1.9587109090973311',
        'map_link' => 'https://www.google.com/maps/search/?api=1&query=3.846021802445005,11.4935267274933',
    ],

    // Laisser vide pour masquer le lien
    'socials' => [
        'facebook' => '',
        'instagram' => '',
        'linkedin' => '',
    ],

    // Services proposés dans le formulaire de contact
    'contact_services' => [
        'Visa Étudiant',
        'Visa Travail',
        'Regroupement Familial',
        'Immigration Permanente',
        'Assistance Administrative',
        'Conseil & Orientation',
        'Formations',
        'Autre',
    ],

    'values' => [
        ['title' => 'Professionnalisme', 'description' => 'Une expertise solide et un travail soigné sur chaque dossier.'],
        ['title' => 'Transparence', 'description' => 'Des informations claires et des tarifs annoncés dès le départ.'],
        ['title' => 'Accompagnement humain', 'description' => 'Un suivi personnalisé et une écoute attentive de vos besoins.'],
        ['title' => 'Engagement', 'description' => 'Nous nous investissons pleinement pour la réussite de votre projet.'],
    ],

    'why_us' => [
        ['title' => 'Expertise reconnue', 'description' => "Une équipe expérimentée dans les procédures d'immigration, à jour des exigences de chaque pays."],
        ['title' => 'Suivi personnalisé', 'description' => 'Un interlocuteur dédié, joignable sur WhatsApp, à chaque étape de votre dossier.'],
        ['title' => 'Transparence totale', 'description' => 'Des informations claires, des délais réalistes et des tarifs sans surprise.'],
    ],

    'process' => [
        ['title' => 'Consultation initiale', 'description' => "Nous analysons votre situation, vos objectifs et déterminons ensemble le meilleur parcours d'immigration."],
        ['title' => 'Étude de faisabilité', 'description' => 'Nous évaluons vos chances de succès et vous présentons un plan clair : documents nécessaires et délais.'],
        ['title' => 'Constitution du dossier', 'description' => 'Nous vous guidons dans la préparation de chaque document et vérifions rigoureusement la conformité du dossier.'],
        ['title' => 'Dépôt et suivi', 'description' => "Nous déposons le dossier auprès des autorités compétentes et assurons un suivi régulier jusqu'à la décision."],
        ['title' => 'Décision & départ', 'description' => 'Une fois la décision obtenue, nous vous accompagnons dans les dernières démarches : voyage, installation, intégration.'],
    ],

];

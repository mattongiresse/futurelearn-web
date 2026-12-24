<?php

/*
|--------------------------------------------------------------------------
| Informations de l'agence
|--------------------------------------------------------------------------
|
| Tout le contenu "fixe" du site (coordonnées, valeurs, étapes...) est ici.
| Les contenus en liste (destinations, services) sont en base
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

    // Page À propos : ce que fait l'agence, et ses engagements
    'roles' => [
        ['title' => 'Conseiller', 'description' => 'Nous étudions votre profil et vous orientons vers la destination et la procédure les plus adaptées, avec un avis honnête sur vos chances.'],
        ['title' => 'Préparer', 'description' => 'Nous constituons votre dossier avec vous, pièce par pièce, et vérifions sa conformité avant chaque dépôt.'],
        ['title' => 'Accompagner', 'description' => "Nous suivons votre demande jusqu'à la décision, puis nous vous aidons à préparer le voyage et l'installation."],
    ],

    'commitments' => [
        ['title' => 'Un avis honnête', 'description' => 'Si votre projet a peu de chances d\'aboutir, nous vous le disons, et nous cherchons ensemble une meilleure option.'],
        ['title' => 'Des tarifs annoncés', 'description' => 'Le coût de notre accompagnement vous est communiqué avant tout engagement, sans frais cachés.'],
        ['title' => 'Un seul interlocuteur', 'description' => 'Un conseiller dédié suit votre dossier et reste joignable sur WhatsApp, du premier rendez-vous au départ.'],
        ['title' => 'Aucune fausse promesse', 'description' => 'La décision appartient aux autorités : nous ne garantissons pas un visa, nous mettons tout en œuvre pour l\'obtenir.'],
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

    /*
    | Description de chaque page pour Google et les partages (balise meta).
    | La clé est le nom de la route (routes/web.php).
    */
    'pages' => [
        'home' => "FUTURELEARN AND SERVICES, agence d'immigration à Yaoundé : visas étudiant et travail, regroupement familial, immigration permanente. Un accompagnement humain du premier conseil jusqu'au départ.",
        'about' => "Découvrez l'équipe FUTURELEARN AND SERVICES à Yaoundé : notre mission, nos valeurs et notre façon d'accompagner chaque projet d'immigration.",
        'services' => "Visa étudiant, visa travail, regroupement familial, immigration permanente, assistance administrative, orientation et formations : tous nos services d'immigration.",
        'process' => "Consultation, étude de faisabilité, constitution du dossier, dépôt et suivi, départ : notre processus d'accompagnement en 5 étapes claires.",
        'contact' => "Contactez FUTURELEARN AND SERVICES à Biyem-Assi, Yaoundé : formulaire, WhatsApp, téléphone ou email. Parlons de votre projet d'immigration.",
        'privacy' => 'Comment FUTURELEARN AND SERVICES collecte, utilise et protège les informations transmises via le site.',
    ],

    // Questions fréquentes (accueil et page Processus)
    'faq' => [
        [
            'question' => 'Pouvez-vous garantir l\'obtention de mon visa ?',
            'answer' => 'Non, et méfiez-vous de ceux qui le promettent : la décision appartient toujours aux autorités du pays de destination. Notre rôle est de maximiser vos chances avec un dossier complet, cohérent et conforme aux exigences en vigueur.',
        ],
        [
            'question' => 'Combien de temps prend une procédure ?',
            'answer' => "Cela dépend du pays, du type de visa et de la période de l'année. Lors de l'étude de faisabilité, nous vous donnons un calendrier réaliste, étape par étape, et nous vous prévenons dès qu'un délai évolue.",
        ],
        [
            'question' => 'Combien coûte votre accompagnement ?',
            'answer' => 'Nos tarifs dépendent du service et de la complexité du dossier. Ils vous sont communiqués clairement après la consultation initiale, avant tout engagement, et sans frais cachés.',
        ],
        [
            'question' => 'Quels documents dois-je préparer pour la première consultation ?',
            'answer' => "Munissez-vous de votre passeport (ou de votre pièce d'identité), de vos diplômes et relevés de notes, et de tout document lié à votre projet (lettre d'admission, offre d'emploi, acte de mariage...). Nous vous enverrons ensuite la liste précise pour votre dossier.",
        ],
        [
            'question' => 'Dois-je venir à l\'agence ?',
            'answer' => 'Vous pouvez nous rencontrer à Biyem-Assi, Yaoundé, ou échanger avec nous par WhatsApp, téléphone et email. Votre conseiller reste joignable à chaque étape, où que vous soyez.',
        ],
        [
            'question' => 'Mon visa a déjà été refusé. Pouvez-vous m\'aider ?',
            'answer' => 'Oui. Nous analysons les motifs du refus, identifions ce qui doit être corrigé ou complété, puis nous vous conseillons sur la meilleure suite à donner : nouvelle demande, autre type de visa ou autre destination.',
        ],
    ],

];

<x-mail::message>
# Bonjour {{ $contact->name }},

Nous avons bien reçu votre demande concernant **{{ $contact->service }}**.

Notre équipe étudie votre message et vous recontactera très rapidement par email ou sur WhatsApp au **{{ $contact->phone }}**.

<x-mail::panel>
**Récapitulatif de votre message**

{{ $contact->message }}
</x-mail::panel>

Cordialement,<br>
**L'équipe {{ config('site.name') }}**<br>
{{ config('site.contact.phone_display') }}
</x-mail::message>

<x-mail::message>
# Nouveau message depuis le site

<x-mail::table>
| | |
|:--|:--|
| **Nom** | {{ $contact->name }} |
| **Email** | {{ $contact->email }} |
| **WhatsApp** | {{ $contact->phone }} |
| **Service** | {{ $contact->service }} |
</x-mail::table>

**Message :**

{{ $contact->message }}

<x-mail::button :url="'https://wa.me/'.ltrim($contact->phone, '+')" color="success">
Répondre sur WhatsApp
</x-mail::button>

Vous pouvez aussi répondre directement à cet email.
</x-mail::message>

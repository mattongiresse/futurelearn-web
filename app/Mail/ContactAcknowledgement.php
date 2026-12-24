<?php

namespace App\Mail;

use App\Models\ContactMessage;
use Illuminate\Mail\Mailable;
use Illuminate\Mail\Mailables\Content;
use Illuminate\Mail\Mailables\Envelope;

/** Accusé de réception envoyé automatiquement au visiteur. */
class ContactAcknowledgement extends Mailable
{
    public function __construct(public ContactMessage $contact) {}

    public function envelope(): Envelope
    {
        return new Envelope(
            subject: 'Confirmation de réception de votre message - FUTURELEARN',
        );
    }

    public function content(): Content
    {
        return new Content(markdown: 'mail.contact.acknowledgement');
    }
}

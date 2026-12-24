<?php

namespace App\Http\Controllers;

use App\Http\Requests\StoreContactRequest;
use App\Mail\ContactAcknowledgement;
use App\Mail\NewContactMessage;
use App\Models\ContactMessage;
use Illuminate\Http\RedirectResponse;
use Illuminate\Support\Facades\Log;
use Illuminate\Support\Facades\Mail;
use Inertia\Inertia;
use Throwable;

class ContactController extends Controller
{
    public function store(StoreContactRequest $request): RedirectResponse
    {
        $message = ContactMessage::create([
            'name' => $request->input('name'),
            'email' => $request->input('email'),
            'phone' => $request->input('phone'),
            'service' => $request->serviceLabel(),
            'message' => $request->input('message'),
            'ip_address' => $request->ip(),
        ]);

        // Le message est déjà enregistré : un échec d'envoi d'email ne doit pas
        // faire perdre la demande. On le journalise pour l'équipe.
        try {
            Mail::to(config('site.contact.email'), 'Équipe FUTURELEARN')
                ->send(new NewContactMessage($message));

            Mail::to($message->email, $message->name)
                ->send(new ContactAcknowledgement($message));
        } catch (Throwable $e) {
            Log::error('Envoi des emails de contact impossible', [
                'contact_message_id' => $message->id,
                'error' => $e->getMessage(),
            ]);
        }

        Inertia::flash('success', 'Merci ! Votre message a bien été envoyé. Un accusé de réception vous a été transmis par email.');

        return back();
    }
}

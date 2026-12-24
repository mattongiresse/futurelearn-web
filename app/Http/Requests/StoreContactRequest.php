<?php

namespace App\Http\Requests;

use Illuminate\Foundation\Http\FormRequest;
use Illuminate\Validation\Rule;

class StoreContactRequest extends FormRequest
{
    public function authorize(): bool
    {
        return true;
    }

    protected function prepareForValidation(): void
    {
        $this->merge([
            'name' => trim((string) $this->input('name')),
            'email' => trim((string) $this->input('email')),
            'phone' => preg_replace('/[\s\-().]/', '', (string) $this->input('phone')),
            'other_service' => trim((string) $this->input('other_service')),
            'message' => trim((string) $this->input('message')),
        ]);
    }

    public function rules(): array
    {
        return [
            'name' => ['required', 'string', 'max:120'],
            'email' => ['required', 'email', 'max:180'],
            'phone' => ['required', 'regex:/^\+?[0-9]{8,15}$/'],
            'service' => ['required', Rule::in(config('site.contact_services'))],
            'other_service' => ['nullable', 'required_if:service,Autre', 'string', 'max:120'],
            'message' => ['required', 'string', 'min:10', 'max:3000'],
            // Piège à robots : ce champ caché doit rester vide
            'website' => ['prohibited'],
        ];
    }

    public function messages(): array
    {
        return [
            'name.required' => 'Veuillez entrer votre nom.',
            'email.required' => 'Veuillez entrer votre email.',
            'email.email' => 'Adresse email invalide.',
            'phone.required' => 'Veuillez entrer votre numéro WhatsApp.',
            'phone.regex' => "Numéro invalide : indiquez l'indicatif pays (ex : +237 6…).",
            'service.required' => 'Veuillez choisir un service.',
            'service.in' => 'Veuillez choisir un service dans la liste.',
            'other_service.required_if' => 'Veuillez préciser votre besoin.',
            'message.required' => 'Veuillez écrire votre message.',
            'message.min' => 'Votre message est un peu court (10 caractères minimum).',
            'website.prohibited' => 'Envoi refusé.',
        ];
    }

    /** Service lisible, avec la précision si "Autre". */
    public function serviceLabel(): string
    {
        return $this->input('service') === 'Autre'
            ? 'Autre : '.$this->input('other_service')
            : $this->input('service');
    }
}

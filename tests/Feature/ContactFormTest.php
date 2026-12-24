<?php

namespace Tests\Feature;

use App\Mail\ContactAcknowledgement;
use App\Mail\NewContactMessage;
use App\Models\ContactMessage;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Illuminate\Support\Facades\Mail;
use Tests\TestCase;

class ContactFormTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->withoutVite();
        Mail::fake();
    }

    private function validData(array $overrides = []): array
    {
        return [
            'name' => 'Jean Dupont',
            'email' => 'jean@example.com',
            'phone' => '+237 6 74 45 92 36',
            'service' => 'Visa Étudiant',
            'other_service' => '',
            'message' => 'Je souhaite étudier au Canada à la rentrée prochaine.',
            ...$overrides,
        ];
    }

    public function test_a_valid_message_is_saved_and_both_emails_are_sent(): void
    {
        $this->from('/contact')
            ->post('/contact', $this->validData())
            ->assertRedirect('/contact')
            ->assertSessionHasNoErrors();

        $message = ContactMessage::sole();
        $this->assertSame('+237674459236', $message->phone);
        $this->assertSame('Visa Étudiant', $message->service);
        $this->assertSame('unread', $message->fresh()->status);

        Mail::assertSent(NewContactMessage::class, fn ($mail) => $mail->hasTo('anto.flory.future@gmail.com') && $mail->hasReplyTo('jean@example.com'));
        Mail::assertSent(ContactAcknowledgement::class, fn ($mail) => $mail->hasTo('jean@example.com'));
    }

    public function test_other_service_requires_a_detail(): void
    {
        $this->from('/contact')
            ->post('/contact', $this->validData(['service' => 'Autre']))
            ->assertSessionHasErrors('other_service');

        $this->post('/contact', $this->validData(['service' => 'Autre', 'other_service' => 'Visa touristique']));

        $this->assertSame('Autre : Visa touristique', ContactMessage::sole()->service);
    }

    public function test_invalid_input_is_rejected_with_french_messages(): void
    {
        $this->from('/contact')
            ->post('/contact', ['phone' => '12', 'email' => 'pas-un-email', 'service' => 'Inconnu'])
            ->assertSessionHasErrors([
                'name' => 'Veuillez entrer votre nom.',
                'email' => 'Adresse email invalide.',
                'phone' => "Numéro invalide : indiquez l'indicatif pays (ex : +237 6…).",
                'service' => 'Veuillez choisir un service dans la liste.',
                'message' => 'Veuillez écrire votre message.',
            ]);

        $this->assertDatabaseCount('contact_messages', 0);
        Mail::assertNothingSent();
    }

    public function test_bots_filling_the_honeypot_are_rejected(): void
    {
        $this->from('/contact')
            ->post('/contact', $this->validData(['website' => 'http://spam.example']))
            ->assertSessionHasErrors('website');

        $this->assertDatabaseCount('contact_messages', 0);
    }

    public function test_the_message_is_kept_even_if_email_sending_fails(): void
    {
        Mail::shouldReceive('to')->andThrow(new \RuntimeException('Brevo indisponible'));

        $this->from('/contact')
            ->post('/contact', $this->validData())
            ->assertRedirect('/contact')
            ->assertSessionHasNoErrors();

        $this->assertDatabaseCount('contact_messages', 1);
    }

    public function test_submissions_are_rate_limited(): void
    {
        for ($i = 0; $i < 5; $i++) {
            $this->from('/contact')->post('/contact', $this->validData());
        }

        $this->from('/contact')
            ->post('/contact', $this->validData())
            ->assertRedirect('/contact')
            ->assertSessionHasErrors('form');

        $this->assertDatabaseCount('contact_messages', 5);
    }
}

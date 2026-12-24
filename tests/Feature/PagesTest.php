<?php

namespace Tests\Feature;

use App\Models\Service;
use Illuminate\Foundation\Testing\RefreshDatabase;
use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class PagesTest extends TestCase
{
    use RefreshDatabase;

    protected function setUp(): void
    {
        parent::setUp();
        $this->withoutVite();
        $this->seed();
        config(['inertia.pages.ensure_pages_exist' => true]);
    }

    public function test_home_page_shows_seeded_content(): void
    {
        $this->get('/')
            ->assertOk()
            ->assertInertia(fn (Assert $page) => $page
                ->component('home')
                ->has('destinations', 8)
                ->has('services', 7)
                ->has('whyUs', 3)
                ->has('process', 5)
                ->has('faq', 6)
                ->where('site.contact.whatsapp', '237674459236')
            );
    }

    public function test_inner_pages_render(): void
    {
        $this->get('/a-propos')->assertOk()->assertInertia(fn (Assert $page) => $page->component('about')->has('values', 4)->has('roles', 3)->has('commitments', 4));
        $this->get('/services')->assertOk()->assertInertia(fn (Assert $page) => $page->component('services')->has('services', 7)->has('destinations', 8));
        $this->get('/processus')->assertOk()->assertInertia(fn (Assert $page) => $page->component('process')->has('steps', 5)->has('faq', 6));
        $this->get('/confidentialite')->assertOk()->assertInertia(fn (Assert $page) => $page->component('privacy'));
        $this->get('/contact')->assertOk()->assertInertia(fn (Assert $page) => $page->component('contact')->has('services'));
    }

    public function test_unpublished_content_is_hidden(): void
    {
        Service::where('slug', 'formations')->update(['is_published' => false]);

        $this->get('/services')->assertInertia(fn (Assert $page) => $page->has('services', 6));
    }

    public function test_old_flutter_urls_redirect(): void
    {
        $this->get('/about')->assertRedirect('/a-propos')->assertStatus(301);
        $this->get('/process')->assertRedirect('/processus')->assertStatus(301);
    }

    public function test_missing_page_uses_the_branded_error_page(): void
    {
        $this->get('/cette-page-nexiste-pas')
            ->assertNotFound()
            ->assertInertia(fn (Assert $page) => $page->component('error')->where('status', 404)->has('site'));
    }

    public function test_seeders_can_run_twice_without_duplicates(): void
    {
        $this->seed();

        $this->assertDatabaseCount('destinations', 8);
        $this->assertDatabaseCount('services', 7);
    }

    public function test_each_page_has_its_own_description_and_structured_data(): void
    {
        $this->get('/services')
            ->assertSee(config('site.pages.services'))
            ->assertSee('<link rel="canonical" href="'.url('/services').'">', false)
            ->assertSee('"@type":"TravelAgency"', false)
            ->assertDontSee('"@type":"FAQPage"', false);

        $this->get('/')->assertSee('"@type":"FAQPage"', false);
    }

    public function test_sitemap_and_robots_are_served(): void
    {
        $this->get('/sitemap.xml')
            ->assertOk()
            ->assertHeader('Content-Type', 'application/xml')
            ->assertSee('<loc>'.url('/confidentialite').'</loc>', false);

        $this->get('/robots.txt')
            ->assertOk()
            ->assertSee('Sitemap: '.url('/sitemap.xml'), false);
    }
}

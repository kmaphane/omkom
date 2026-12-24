<?php

namespace Tests\Feature;

use Inertia\Testing\AssertableInertia as Assert;
use Tests\TestCase;

class ExampleTest extends TestCase
{
    public function test_returns_a_successful_response()
    {
        $response = $this->get(route('home'));

        $response->assertOk()
            ->assertInertia(fn (Assert $page) => $page->component('welcome'))
            ->assertSee('/favicon.svg?v=omkom-transparent-1', false);
    }

    public function test_the_starter_account_pages_are_gone()
    {
        foreach (['/login', '/register', '/dashboard', '/settings/profile'] as $path) {
            $this->get($path)->assertNotFound();
        }
    }
}

<?php

declare(strict_types=1);

use App\Enums\UserRole;
use App\Models\User;

test('buyers can register', function () {
    $response = $this->post('/register', [
        'name' => 'Test Buyer',
        'email' => 'buyer@example.com',
        'password' => 'password',
        'password_confirmation' => 'password',
        'role' => 'buyer',
    ]);

    $response->assertRedirect(route('buyer.products.index'));
    
    $this->assertAuthenticated();
    
    $user = User::where('email', 'buyer@example.com')->first();
    expect($user->role)->toBe(UserRole::BUYER);
});

test('sellers can register', function () {
    $response = $this->post('/register', [
        'name' => 'Test Seller',
        'email' => 'seller@example.com',
        'password' => 'password',
        'password_confirmation' => 'password',
        'role' => 'seller',
    ]);

    $response->assertRedirect(route('seller.store.create'));
    
    $this->assertAuthenticated();
    
    $user = User::where('email', 'seller@example.com')->first();
    expect($user->role)->toBe(UserRole::SELLER);
});

test('registration requires valid role', function () {
    $response = $this->post('/register', [
        'name' => 'Test User',
        'email' => 'test@example.com',
        'password' => 'password',
        'password_confirmation' => 'password',
        'role' => 'invalid',
    ]);

    $response->assertSessionHasErrors('role');
});

<?php

declare(strict_types=1);

use App\Enums\ProductStatus;
use App\Enums\SellerStatus;
use App\Enums\UserRole;
use App\Models\Address;
use App\Models\Cart;
use App\Models\Category;
use App\Models\Product;
use App\Models\Seller;
use App\Models\User;

beforeEach(function () {
    $this->buyer = User::factory()->create(['role' => UserRole::BUYER]);
    
    $seller = User::factory()->create(['role' => UserRole::SELLER]);
    $sellerProfile = Seller::factory()->create([
        'user_id' => $seller->id,
        'status' => SellerStatus::ACTIVE,
    ]);
    
    $category = Category::factory()->create();
    
    $this->product = Product::factory()->create([
        'seller_id' => $sellerProfile->id,
        'category_id' => $category->id,
        'price' => 100.00,
        'stock' => 10,
        'status' => ProductStatus::ACTIVE,
    ]);

    $this->cart = Cart::factory()->create(['user_id' => $this->buyer->id]);
    
    $this->cart->items()->create([
        'product_id' => $this->product->id,
        'quantity' => 2,
        'price' => $this->product->price,
    ]);

    $this->address = Address::factory()->create([
        'user_id' => $this->buyer->id,
        'type' => 'shipping',
    ]);
});

test('buyers can checkout with cart items', function () {
    $this->actingAs($this->buyer);

    $response = $this->post(route('buyer.checkout.store'), [
        'shipping_address_id' => $this->address->id,
        'payment_method' => 'mock',
    ]);

    $response->assertSessionHasNoErrors();
    
    $this->assertDatabaseHas('orders', [
        'user_id' => $this->buyer->id,
    ]);
    
    $this->assertDatabaseHas('order_items', [
        'product_id' => $this->product->id,
        'quantity' => 2,
    ]);
});

test('checkout reduces product stock', function () {
    $this->actingAs($this->buyer);

    $initialStock = $this->product->stock;

    $this->post(route('buyer.checkout.store'), [
        'shipping_address_id' => $this->address->id,
        'payment_method' => 'mock',
    ]);

    $this->product->refresh();
    
    expect($this->product->stock)->toBe($initialStock - 2);
});

test('checkout clears cart items', function () {
    $this->actingAs($this->buyer);

    $this->post(route('buyer.checkout.store'), [
        'shipping_address_id' => $this->address->id,
        'payment_method' => 'mock',
    ]);

    $this->cart->refresh();
    
    expect($this->cart->items)->toHaveCount(0);
});

test('sellers cannot checkout', function () {
    $seller = User::factory()->create(['role' => UserRole::SELLER]);
    
    $this->actingAs($seller);

    $response = $this->post(route('buyer.checkout.store'), [
        'shipping_address_id' => $this->address->id,
        'payment_method' => 'mock',
    ]);

    $response->assertForbidden();
});

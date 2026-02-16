<?php

declare(strict_types=1);

use App\Enums\ProductStatus;
use App\Enums\SellerStatus;
use App\Enums\UserRole;
use App\Models\Category;
use App\Models\Product;
use App\Models\Seller;
use App\Models\User;

beforeEach(function () {
    $this->seller = User::factory()->create(['role' => UserRole::SELLER]);
    $this->sellerProfile = Seller::factory()->create([
        'user_id' => $this->seller->id,
        'status' => SellerStatus::ACTIVE,
    ]);
    $this->category = Category::factory()->create();
});

test('sellers can create products', function () {
    $this->actingAs($this->seller);

    $response = $this->post(route('seller.products.store'), [
        'category_id' => $this->category->id,
        'name' => 'Test Product',
        'description' => 'Test Description',
        'price' => 99.99,
        'stock' => 10,
        'status' => 'active',
    ]);

    $response->assertRedirect(route('seller.products.index'));
    
    $this->assertDatabaseHas('products', [
        'seller_id' => $this->sellerProfile->id,
        'name' => 'Test Product',
        'price' => 99.99,
    ]);
});

test('sellers can only update their own products', function () {
    $otherSeller = User::factory()->create(['role' => UserRole::SELLER]);
    $otherSellerProfile = Seller::factory()->create([
        'user_id' => $otherSeller->id,
        'status' => SellerStatus::ACTIVE,
    ]);
    
    $product = Product::factory()->create([
        'seller_id' => $otherSellerProfile->id,
    ]);

    $this->actingAs($this->seller);

    $response = $this->patch(route('seller.products.update', $product), [
        'name' => 'Updated Name',
    ]);

    $response->assertForbidden();
});

test('buyers cannot create products', function () {
    $buyer = User::factory()->create(['role' => UserRole::BUYER]);
    
    $this->actingAs($buyer);

    $response = $this->post(route('seller.products.store'), [
        'category_id' => $this->category->id,
        'name' => 'Test Product',
        'description' => 'Test Description',
        'price' => 99.99,
        'stock' => 10,
        'status' => 'active',
    ]);

    $response->assertForbidden();
});

test('sellers can delete their own products', function () {
    $this->actingAs($this->seller);

    $product = Product::factory()->create([
        'seller_id' => $this->sellerProfile->id,
    ]);

    $response = $this->delete(route('seller.products.destroy', $product));

    $response->assertRedirect(route('seller.products.index'));
    
    $this->assertDatabaseMissing('products', ['id' => $product->id]);
});

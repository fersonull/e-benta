<?php

declare(strict_types=1);

namespace App\Services;

use App\Models\Cart;
use App\Models\CartItem;
use App\Models\Product;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class CartService
{
    public function getOrCreateCart(?User $user, ?string $sessionId = null): Cart
    {
        if ($user) {
            return Cart::firstOrCreate(['user_id' => $user->id]);
        }

        if ($sessionId) {
            return Cart::firstOrCreate(['session_id' => $sessionId]);
        }

        throw new \InvalidArgumentException('Either user or session ID must be provided');
    }

    public function addItem(Cart $cart, Product $product, int $quantity = 1): CartItem
    {
        if (!$product->isActive() || !$product->isInStock()) {
            throw new \RuntimeException('Product is not available');
        }

        if ($quantity > $product->stock) {
            throw new \RuntimeException('Insufficient stock');
        }

        return DB::transaction(function () use ($cart, $product, $quantity) {
            $cartItem = $cart->items()->where('product_id', $product->id)->first();

            if ($cartItem) {
                $newQuantity = $cartItem->quantity + $quantity;
                
                if ($newQuantity > $product->stock) {
                    throw new \RuntimeException('Insufficient stock');
                }

                $cartItem->update(['quantity' => $newQuantity]);
                return $cartItem;
            }

            return $cart->items()->create([
                'product_id' => $product->id,
                'quantity' => $quantity,
                'price' => $product->price,
            ]);
        });
    }

    public function updateQuantity(CartItem $cartItem, int $quantity): CartItem
    {
        if ($quantity <= 0) {
            throw new \InvalidArgumentException('Quantity must be greater than 0');
        }

        if ($quantity > $cartItem->product->stock) {
            throw new \RuntimeException('Insufficient stock');
        }

        $cartItem->update(['quantity' => $quantity]);
        return $cartItem->fresh();
    }

    public function removeItem(CartItem $cartItem): void
    {
        $cartItem->delete();
    }

    public function clearCart(Cart $cart): void
    {
        $cart->items()->delete();
    }

    public function mergeCarts(Cart $guestCart, Cart $userCart): void
    {
        DB::transaction(function () use ($guestCart, $userCart) {
            foreach ($guestCart->items as $guestItem) {
                $existingItem = $userCart->items()
                    ->where('product_id', $guestItem->product_id)
                    ->first();

                if ($existingItem) {
                    $newQuantity = min(
                        $existingItem->quantity + $guestItem->quantity,
                        $guestItem->product->stock
                    );
                    $existingItem->update(['quantity' => $newQuantity]);
                } else {
                    $userCart->items()->create([
                        'product_id' => $guestItem->product_id,
                        'quantity' => min($guestItem->quantity, $guestItem->product->stock),
                        'price' => $guestItem->price,
                    ]);
                }
            }

            $guestCart->delete();
        });
    }
}

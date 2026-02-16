<?php

declare(strict_types=1);

namespace App\Services;

use App\Enums\OrderStatus;
use App\Enums\PaymentStatus;
use App\Events\OrderPlaced;
use App\Models\Address;
use App\Models\Cart;
use App\Models\Order;
use App\Models\User;
use Illuminate\Support\Facades\DB;

class OrderService
{
    public function createFromCart(
        User $user,
        Cart $cart,
        Address $shippingAddress,
        ?Address $billingAddress = null
    ): Order {
        if ($cart->items->isEmpty()) {
            throw new \RuntimeException('Cart is empty');
        }

        return DB::transaction(function () use ($user, $cart, $shippingAddress, $billingAddress) {
            $subtotal = 0;

            foreach ($cart->items as $item) {
                if (!$item->product->isActive() || !$item->product->isInStock()) {
                    throw new \RuntimeException("Product {$item->product->name} is not available");
                }

                if ($item->quantity > $item->product->stock) {
                    throw new \RuntimeException("Insufficient stock for {$item->product->name}");
                }

                $subtotal += $item->price * $item->quantity;
            }

            $tax = $subtotal * 0.12; // 12% VAT
            $shippingFee = 100.00; // Flat shipping fee
            $total = $subtotal + $tax + $shippingFee;

            $order = Order::create([
                'user_id' => $user->id,
                'order_number' => Order::generateOrderNumber(),
                'status' => OrderStatus::PENDING,
                'subtotal' => $subtotal,
                'tax' => $tax,
                'shipping_fee' => $shippingFee,
                'total' => $total,
                'shipping_address_id' => $shippingAddress->id,
                'billing_address_id' => $billingAddress?->id ?? $shippingAddress->id,
            ]);

            foreach ($cart->items as $item) {
                $order->items()->create([
                    'product_id' => $item->product_id,
                    'seller_id' => $item->product->seller_id,
                    'quantity' => $item->quantity,
                    'unit_price' => $item->price,
                    'subtotal' => $item->price * $item->quantity,
                ]);
            }

            event(new OrderPlaced($order));

            $cart->items()->delete();

            return $order;
        });
    }

    public function updateStatus(Order $order, OrderStatus $status): Order
    {
        $order->update(['status' => $status]);
        return $order->fresh();
    }

    public function cancelOrder(Order $order): Order
    {
        if ($order->status === OrderStatus::COMPLETED || $order->status === OrderStatus::SHIPPED) {
            throw new \RuntimeException('Cannot cancel order in current status');
        }

        DB::transaction(function () use ($order) {
            $order->update(['status' => OrderStatus::CANCELLED]);

            foreach ($order->items as $item) {
                $item->product->incrementStock($item->quantity);
            }

            if ($order->payment && $order->payment->status === PaymentStatus::COMPLETED) {
                $order->payment->update(['status' => PaymentStatus::REFUNDED]);
            }
        });

        return $order->fresh();
    }
}

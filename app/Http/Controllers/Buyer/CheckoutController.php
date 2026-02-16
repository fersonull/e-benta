<?php

declare(strict_types=1);

namespace App\Http\Controllers\Buyer;

use App\Enums\PaymentMethod;
use App\Http\Controllers\Controller;
use App\Http\Requests\Buyer\CheckoutRequest;
use App\Models\Address;
use App\Services\CartService;
use App\Services\OrderService;
use App\Services\PaymentService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CheckoutController extends Controller
{
    public function __construct(
        private CartService $cartService,
        private OrderService $orderService,
        private PaymentService $paymentService
    ) {}

    public function index(Request $request): Response|RedirectResponse
    {
        $cart = $this->cartService->getOrCreateCart(
            $request->user(),
            $request->session()->getId()
        );

        $cart->load(['items.product.images', 'items.product.seller']);

        if ($cart->items->isEmpty()) {
            return redirect()->route('buyer.cart.index');
        }

        $addresses = $request->user()->addresses;

        return Inertia::render('Buyer/Checkout', [
            'cart' => $cart,
            'addresses' => $addresses,
        ]);
    }

    public function store(CheckoutRequest $request): RedirectResponse
    {
        $cart = $this->cartService->getOrCreateCart(
            $request->user(),
            $request->session()->getId()
        );

        $shippingAddress = Address::findOrFail($request->shipping_address_id);
        $billingAddress = $request->billing_address_id
            ? Address::findOrFail($request->billing_address_id)
            : $shippingAddress;

        $order = $this->orderService->createFromCart(
            $request->user(),
            $cart,
            $shippingAddress,
            $billingAddress
        );

        // All payments are mock for testing - always use MOCK method
        $payment = $this->paymentService->createPayment(
            $order,
            PaymentMethod::MOCK
        );

        $this->paymentService->processPayment($payment, [
            'original_method' => $request->payment_method,
        ]);

        return redirect()->route('buyer.orders.show', $order)
            ->with('payment_success', true)
            ->with('success', 'Payment successful! Your order has been placed.');
    }
}

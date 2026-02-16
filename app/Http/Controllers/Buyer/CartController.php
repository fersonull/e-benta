<?php

declare(strict_types=1);

namespace App\Http\Controllers\Buyer;

use App\Http\Controllers\Controller;
use App\Http\Requests\Buyer\AddToCartRequest;
use App\Models\CartItem;
use App\Models\Product;
use App\Services\CartService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class CartController extends Controller
{
    public function __construct(private CartService $cartService)
    {
    }

    public function index(Request $request): Response
    {
        $cart = $this->cartService->getOrCreateCart(
            $request->user(),
            $request->session()->getId()
        );

        $cart->load(['items.product.images', 'items.product.seller']);

        return Inertia::render('Buyer/Cart', [
            'cart' => $cart,
        ]);
    }

    public function store(AddToCartRequest $request): RedirectResponse
    {
        $product = Product::findOrFail($request->product_id);
        
        $cart = $this->cartService->getOrCreateCart(
            $request->user(),
            $request->session()->getId()
        );

        $this->cartService->addItem($cart, $product, $request->quantity);

        return redirect()->back()->with('success', 'Product added to cart');
    }

    public function update(Request $request, CartItem $cartItem): RedirectResponse
    {
        $request->validate(['quantity' => 'required|integer|min:1']);

        $this->cartService->updateQuantity($cartItem, $request->quantity);

        return redirect()->back()->with('success', 'Cart updated');
    }

    public function destroy(CartItem $cartItem): RedirectResponse
    {
        $this->cartService->removeItem($cartItem);

        return redirect()->back()->with('success', 'Item removed from cart');
    }
}

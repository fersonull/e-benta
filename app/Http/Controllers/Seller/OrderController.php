<?php

declare(strict_types=1);

namespace App\Http\Controllers\Seller;

use App\Enums\OrderItemStatus;
use App\Http\Controllers\Controller;
use App\Models\OrderItem;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class OrderController extends Controller
{
    public function index(Request $request): Response
    {
        $seller = $request->user()->seller;

        $orderItems = $seller->orderItems()
            ->with(['order.user', 'product'])
            ->latest()
            ->paginate(15);

        return Inertia::render('Seller/Orders/Index', [
            'orderItems' => $orderItems,
        ]);
    }

    public function show(OrderItem $orderItem): Response
    {
        $seller = auth()->user()->seller;

        if ($orderItem->seller_id !== $seller->id) {
            abort(403);
        }

        $orderItem->load(['order.user', 'order.shippingAddress', 'product']);

        return Inertia::render('Seller/Orders/Show', [
            'orderItem' => $orderItem,
        ]);
    }

    public function updateStatus(Request $request, OrderItem $orderItem): RedirectResponse
    {
        $seller = auth()->user()->seller;

        if ($orderItem->seller_id !== $seller->id) {
            abort(403);
        }

        $request->validate([
            'status' => 'required|in:pending,processing,shipped,completed,cancelled',
        ]);

        $orderItem->update([
            'status' => OrderItemStatus::from($request->status),
        ]);

        return redirect()->back()->with('success', 'Order status updated');
    }
}

<?php

declare(strict_types=1);

namespace App\Http\Controllers\Seller;

use App\Enums\OrderItemStatus;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(Request $request): Response
    {
        $seller = $request->user()->seller;

        if (!$seller) {
            return redirect()->route('seller.store.create');
        }

        $totalProducts = $seller->products()->count();
        $activeProducts = $seller->products()->where('status', 'active')->count();
        
        $totalOrders = $seller->orderItems()->distinct('order_id')->count('order_id');
        
        $totalRevenue = $seller->orderItems()
            ->where('status', OrderItemStatus::COMPLETED)
            ->sum('subtotal');

        $recentOrders = $seller->orderItems()
            ->with(['order.user', 'product'])
            ->latest()
            ->take(10)
            ->get();

        return Inertia::render('Seller/Dashboard', [
            'seller' => $seller,
            'stats' => [
                'total_products' => $totalProducts,
                'active_products' => $activeProducts,
                'total_orders' => $totalOrders,
                'total_revenue' => $totalRevenue,
            ],
            'recent_orders' => $recentOrders,
        ]);
    }
}

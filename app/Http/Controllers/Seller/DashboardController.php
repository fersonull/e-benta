<?php

declare(strict_types=1);

namespace App\Http\Controllers\Seller;

use App\Enums\OrderItemStatus;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\DB;
use Inertia\Inertia;
use Inertia\Response;

class DashboardController extends Controller
{
    public function index(Request $request): Response
    {
        $seller = $request->user()->seller;

        if (!$seller) {
            return Inertia::render('Seller/Store/Create');
        }

        // Get time period filter (default: 30 days)
        $period = $request->input('period', '30');
        $startDate = now()->subDays((int) $period);

        // Revenue Analytics
        $totalRevenue = $seller->orderItems()
            ->whereNotIn('status', [OrderItemStatus::CANCELLED, OrderItemStatus::REFUNDED])
            ->sum('subtotal');

        $periodRevenue = $seller->orderItems()
            ->whereNotIn('status', [OrderItemStatus::CANCELLED, OrderItemStatus::REFUNDED])
            ->where('created_at', '>=', $startDate)
            ->sum('subtotal');

        $previousPeriodRevenue = $seller->orderItems()
            ->whereNotIn('status', [OrderItemStatus::CANCELLED, OrderItemStatus::REFUNDED])
            ->where('created_at', '>=', $startDate->copy()->subDays((int) $period))
            ->where('created_at', '<', $startDate)
            ->sum('subtotal');

        $revenueGrowth = $previousPeriodRevenue > 0 
            ? (($periodRevenue - $previousPeriodRevenue) / $previousPeriodRevenue) * 100 
            : 0;

        // Order Analytics
        $totalOrders = $seller->orderItems()->count();
        
        $periodOrders = $seller->orderItems()
            ->where('created_at', '>=', $startDate)
            ->count();

        $previousPeriodOrders = $seller->orderItems()
            ->where('created_at', '>=', $startDate->copy()->subDays((int) $period))
            ->where('created_at', '<', $startDate)
            ->count();

        $ordersGrowth = $previousPeriodOrders > 0 
            ? (($periodOrders - $previousPeriodOrders) / $previousPeriodOrders) * 100 
            : 0;

        // Product Analytics
        $totalProducts = $seller->products()->count();
        $activeProducts = $seller->products()->where('status', 'active')->count();
        $lowStockProducts = $seller->products()->where('stock', '<=', 10)->where('stock', '>', 0)->count();
        $outOfStockProducts = $seller->products()->where('stock', 0)->count();

        // Average Order Value
        $avgOrderValue = $totalOrders > 0 ? $totalRevenue / $totalOrders : 0;

        // Revenue by Day (last 30 days)
        $revenueByDay = $seller->orderItems()
            ->select(
                DB::raw('DATE(created_at) as date'),
                DB::raw('SUM(subtotal) as revenue'),
                DB::raw('COUNT(*) as orders')
            )
            ->where('created_at', '>=', now()->subDays(30))
            ->whereNotIn('status', [OrderItemStatus::CANCELLED, OrderItemStatus::REFUNDED])
            ->groupBy('date')
            ->orderBy('date', 'asc')
            ->get();

        // Top Selling Products
        $topProducts = $seller->orderItems()
            ->select(
                'products.id',
                'products.name',
                DB::raw('SUM(order_items.quantity) as total_sold'),
                DB::raw('SUM(order_items.subtotal) as total_revenue')
            )
            ->join('products', 'order_items.product_id', '=', 'products.id')
            ->whereNotIn('order_items.status', [OrderItemStatus::CANCELLED, OrderItemStatus::REFUNDED])
            ->groupBy('products.id', 'products.name')
            ->orderBy('total_revenue', 'desc')
            ->limit(5)
            ->get();

        // Order Status Breakdown
        $ordersByStatus = $seller->orderItems()
            ->select('status', DB::raw('COUNT(*) as count'))
            ->groupBy('status')
            ->get()
            ->mapWithKeys(fn($item) => [$item->status->value => $item->count]);

        // Recent Orders
        $recentOrders = $seller->orderItems()
            ->with(['order.user', 'product'])
            ->latest()
            ->limit(10)
            ->get();

        return Inertia::render('Seller/Dashboard', [
            'stats' => [
                'revenue' => [
                    'total' => $totalRevenue,
                    'period' => $periodRevenue,
                    'growth' => round($revenueGrowth, 1),
                    'avg_order_value' => $avgOrderValue,
                ],
                'orders' => [
                    'total' => $totalOrders,
                    'period' => $periodOrders,
                    'growth' => round($ordersGrowth, 1),
                ],
                'products' => [
                    'total' => $totalProducts,
                    'active' => $activeProducts,
                    'low_stock' => $lowStockProducts,
                    'out_of_stock' => $outOfStockProducts,
                ],
            ],
            'charts' => [
                'revenue_by_day' => $revenueByDay,
                'top_products' => $topProducts,
                'orders_by_status' => $ordersByStatus,
            ],
            'recentOrders' => $recentOrders,
            'period' => $period,
        ]);
    }
}

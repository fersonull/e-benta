import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

export default function Dashboard({ stats, charts, recentOrders, period }) {
    const [selectedPeriod, setSelectedPeriod] = useState(period);

    const handlePeriodChange = (newPeriod) => {
        setSelectedPeriod(newPeriod);
        router.get('/seller/dashboard', { period: newPeriod }, { preserveState: true });
    };

    return (
        <>
            <Head title="Dashboard" />

            <div className="min-h-screen bg-white">
                {/* Header */}
                <nav className="border-b border-gray-100">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="flex h-16 items-center justify-between">
                            <Link href="/" className="text-xl font-medium text-gray-900 tracking-tight">
                                e-benta
                            </Link>

                            <div className="flex items-center gap-8">
                                <Link href="/seller/dashboard" className="text-sm text-gray-900 font-medium">
                                    Dashboard
                                </Link>
                                <Link href="/seller/products" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                                    Products
                                </Link>
                                <Link href="/seller/orders" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                                    Orders
                                </Link>
                                <Link href="/profile" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                                    Account
                                </Link>
                            </div>
                        </div>
                    </div>
                </nav>

                <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
                    {/* Page Header */}
                    <div className="flex items-center justify-between border-b border-gray-100 pb-8">
                        <div>
                            <h1 className="text-3xl font-medium text-gray-900">Dashboard</h1>
                            <p className="mt-2 text-sm text-gray-600">
                                Track your store performance and analytics
                            </p>
                        </div>

                        {/* Period Filter */}
                        <select
                            value={selectedPeriod}
                            onChange={(e) => handlePeriodChange(e.target.value)}
                            className="px-4 py-2 text-sm border border-gray-200 focus:outline-none focus:border-gray-400 transition-colors"
                        >
                            <option value="7">Last 7 days</option>
                            <option value="30">Last 30 days</option>
                            <option value="90">Last 90 days</option>
                            <option value="365">Last year</option>
                        </select>
                    </div>

                    {/* Revenue Stats */}
                    <div className="mt-8">
                        <h2 className="text-base font-medium text-gray-900 mb-4">Revenue</h2>
                        <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
                            <div className="border border-gray-100 p-6">
                                <div className="text-sm text-gray-600">Total Revenue</div>
                                <div className="mt-2 text-2xl font-medium text-gray-900">
                                    ₱{(stats?.revenue?.total || 0).toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                                </div>
                            </div>

                            <div className="border border-gray-100 p-6">
                                <div className="text-sm text-gray-600">Period Revenue</div>
                                <div className="mt-2 flex items-baseline gap-2">
                                    <div className="text-2xl font-medium text-gray-900">
                                        ₱{(stats?.revenue?.period || 0).toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                                    </div>
                                    {stats?.revenue?.growth !== 0 && (
                                        <div className={`text-sm ${stats?.revenue?.growth > 0 ? 'text-gray-900' : 'text-gray-500'}`}>
                                            {stats?.revenue?.growth > 0 ? '+' : ''}{stats?.revenue?.growth}%
                                        </div>
                                    )}
                                </div>
                            </div>

                            <div className="border border-gray-100 p-6">
                                <div className="text-sm text-gray-600">Avg Order Value</div>
                                <div className="mt-2 text-2xl font-medium text-gray-900">
                                    ₱{(stats?.revenue?.avg_order_value || 0).toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                                </div>
                            </div>

                            <div className="border border-gray-100 p-6">
                                <div className="text-sm text-gray-600">Total Orders</div>
                                <div className="mt-2 flex items-baseline gap-2">
                                    <div className="text-2xl font-medium text-gray-900">{stats?.orders?.period || 0}</div>
                                    {stats?.orders?.growth !== 0 && (
                                        <div className={`text-sm ${stats?.orders?.growth > 0 ? 'text-gray-900' : 'text-gray-500'}`}>
                                            {stats?.orders?.growth > 0 ? '+' : ''}{stats?.orders?.growth}%
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Product Stats */}
                    <div className="mt-12">
                        <h2 className="text-base font-medium text-gray-900 mb-4">Products</h2>
                        <div className="grid gap-6 sm:grid-cols-4">
                            <div className="border border-gray-100 p-6">
                                <div className="text-sm text-gray-600">Total Products</div>
                                <div className="mt-2 text-2xl font-medium text-gray-900">{stats?.products?.total || 0}</div>
                            </div>

                            <div className="border border-gray-100 p-6">
                                <div className="text-sm text-gray-600">Active</div>
                                <div className="mt-2 text-2xl font-medium text-gray-900">{stats?.products?.active || 0}</div>
                            </div>

                            <div className="border border-gray-100 p-6">
                                <div className="text-sm text-gray-600">Low Stock</div>
                                <div className="mt-2 text-2xl font-medium text-gray-900">{stats?.products?.low_stock || 0}</div>
                            </div>

                            <div className="border border-gray-100 p-6">
                                <div className="text-sm text-gray-600">Out of Stock</div>
                                <div className="mt-2 text-2xl font-medium text-gray-900">{stats?.products?.out_of_stock || 0}</div>
                            </div>
                        </div>
                    </div>

                    {/* Charts Section */}
                    <div className="mt-12 grid gap-8 lg:grid-cols-2">
                        {/* Top Products */}
                        <div>
                            <h2 className="text-base font-medium text-gray-900 mb-4">Top Selling Products</h2>
                            <div className="border border-gray-100">
                                {charts?.top_products?.length > 0 ? (
                                    <div className="divide-y divide-gray-100">
                                        {charts.top_products.map((product, index) => (
                                            <div key={product.id} className="p-4 flex items-center justify-between">
                                                <div className="flex-1">
                                                    <div className="text-sm font-medium text-gray-900">{product.name}</div>
                                                    <div className="text-xs text-gray-500 mt-1">{product.total_sold} units sold</div>
                                                </div>
                                                <div className="text-sm font-medium text-gray-900">
                                                    ₱{parseFloat(product.total_revenue).toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="p-12 text-center text-sm text-gray-500">
                                        No sales data yet
                                    </div>
                                )}
                            </div>
                        </div>

                        {/* Revenue Chart (Simple Bar Representation) */}
                        <div>
                            <h2 className="text-base font-medium text-gray-900 mb-4">Revenue Trend (Last 30 Days)</h2>
                            <div className="border border-gray-100 p-6">
                                {charts?.revenue_by_day?.length > 0 ? (
                                    <div className="space-y-2">
                                        {charts.revenue_by_day.slice(-7).map((day) => (
                                            <div key={day.date} className="flex items-center gap-4">
                                                <div className="text-xs text-gray-500 w-20">{new Date(day.date).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}</div>
                                                <div className="flex-1 h-8 bg-gray-100 relative">
                                                    <div 
                                                        className="h-full bg-gray-900" 
                                                        style={{ width: `${Math.min(100, (parseFloat(day.revenue) / Math.max(...charts.revenue_by_day.map(d => parseFloat(d.revenue)))) * 100)}%` }}
                                                    />
                                                </div>
                                                <div className="text-xs text-gray-900 font-medium w-24 text-right">
                                                    ₱{parseFloat(day.revenue).toLocaleString('en-PH', { minimumFractionDigits: 0 })}
                                                </div>
                                            </div>
                                        ))}
                                    </div>
                                ) : (
                                    <div className="py-12 text-center text-sm text-gray-500">
                                        No revenue data yet
                                    </div>
                                )}
                            </div>
                        </div>
                    </div>

                    {/* Quick Actions */}
                    <div className="mt-12 border-t border-gray-100 pt-8">
                        <h2 className="text-base font-medium text-gray-900 mb-4">Quick Actions</h2>
                        <div className="flex gap-4">
                            <Link
                                href="/seller/products/create"
                                className="px-6 py-2 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 transition-colors"
                            >
                                Add Product
                            </Link>
                            <Link
                                href="/seller/products"
                                className="px-6 py-2 text-sm font-medium border border-gray-200 hover:border-gray-300 transition-colors"
                            >
                                View Products
                            </Link>
                            <Link
                                href="/seller/orders"
                                className="px-6 py-2 text-sm font-medium border border-gray-200 hover:border-gray-300 transition-colors"
                            >
                                View Orders
                            </Link>
                        </div>
                    </div>

                    {/* Recent Orders */}
                    <div className="mt-12 border-t border-gray-100 pt-8">
                        <h2 className="text-base font-medium text-gray-900 mb-4">Recent Orders</h2>
                        
                        {recentOrders?.length > 0 ? (
                            <div className="border border-gray-100">
                                <table className="w-full">
                                    <thead className="border-b border-gray-100 bg-gray-50">
                                        <tr>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-600">Product</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-600">Customer</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-600">Quantity</th>
                                            <th className="px-6 py-3 text-left text-xs font-medium text-gray-600">Status</th>
                                            <th className="px-6 py-3 text-right text-xs font-medium text-gray-600">Amount</th>
                                        </tr>
                                    </thead>
                                    <tbody className="divide-y divide-gray-100">
                                        {recentOrders.map((item) => (
                                            <tr key={item.id} className="hover:bg-gray-50">
                                                <td className="px-6 py-4 text-sm text-gray-900">{item.product?.name}</td>
                                                <td className="px-6 py-4 text-sm text-gray-600">{item.order?.user?.name}</td>
                                                <td className="px-6 py-4 text-sm text-gray-900">{item.quantity}</td>
                                                <td className="px-6 py-4 text-sm">
                                                    <span className="text-gray-900">{item.status}</span>
                                                </td>
                                                <td className="px-6 py-4 text-sm text-right text-gray-900">
                                                    ₱{parseFloat(item.subtotal).toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                                                </td>
                                            </tr>
                                        ))}
                                    </tbody>
                                </table>
                            </div>
                        ) : (
                            <div className="border border-gray-100 p-12 text-center">
                                <p className="text-sm text-gray-500">No orders yet</p>
                            </div>
                        )}
                    </div>
                </div>
            </div>
        </>
    );
}

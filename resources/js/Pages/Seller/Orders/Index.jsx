import { Head, Link } from '@inertiajs/react';
import SellerLayout from '@/Layouts/SellerLayout';

export default function Index({ auth, orderItems }) {
    const getStatusColor = (status) => {
        const colors = {
            pending: 'bg-yellow-100 text-yellow-800',
            processing: 'bg-blue-100 text-blue-800',
            shipped: 'bg-purple-100 text-purple-800',
            completed: 'bg-green-100 text-green-800',
            cancelled: 'bg-red-100 text-red-800',
            refunded: 'bg-gray-100 text-gray-800',
        };
        return colors[status] || 'bg-gray-100 text-gray-800';
    };

    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString('en-US', {
            year: 'numeric',
            month: 'short',
            day: 'numeric',
        });
    };

    return (
        <SellerLayout user={auth.user}>
            <Head title="Orders" />

            <div className="min-h-screen bg-white">
                <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
                    {/* Page Header */}
                    <div className="border-b border-gray-100 pb-8">
                        <h1 className="text-3xl font-medium text-gray-900">Orders</h1>
                        <p className="mt-2 text-sm text-gray-600">
                            Manage and fulfill your customer orders
                        </p>
                    </div>

                    {/* Orders Table */}
                    {orderItems?.data?.length > 0 ? (
                        <div className="mt-8 border border-gray-100">
                            <table className="w-full">
                                <thead className="border-b border-gray-100 bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-600">Order ID</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-600">Customer</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-600">Product</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-600">Quantity</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-600">Total</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-600">Status</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-600">Date</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-600">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {orderItems.data.map((item) => (
                                        <tr key={item.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4 text-sm font-medium text-gray-900">
                                                #{item.order_id}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-900">
                                                {item.order?.user?.name || 'N/A'}
                                            </td>
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="text-sm font-medium text-gray-900">
                                                        {item.product?.name || 'Product'}
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-900">
                                                {item.quantity}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-900">
                                                ₱{parseFloat(item.subtotal || 0).toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                                            </td>
                                            <td className="px-6 py-4 text-sm">
                                                <span className={`inline-block px-2 py-1 text-xs ${getStatusColor(item.status)}`}>
                                                    {item.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-900">
                                                {formatDate(item.created_at)}
                                            </td>
                                            <td className="px-6 py-4 text-right text-sm">
                                                <Link
                                                    href={route('seller.orders.show', item.id)}
                                                    className="text-gray-600 hover:text-gray-900"
                                                >
                                                    View Details
                                                </Link>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="mt-8 border border-gray-100 p-12 text-center">
                            <p className="text-sm text-gray-500">No orders yet</p>
                            <p className="mt-2 text-xs text-gray-400">
                                Orders will appear here when customers purchase your products
                            </p>
                        </div>
                    )}

                    {/* Pagination */}
                    {orderItems?.links && orderItems.links.length > 3 && (
                        <div className="mt-8 flex justify-center gap-2">
                            {orderItems.links.map((link, index) => (
                                <Link
                                    key={index}
                                    href={link.url || '#'}
                                    className={`px-3 py-1 text-sm border ${
                                        link.active
                                            ? 'border-gray-900 bg-gray-900 text-white'
                                            : 'border-gray-200 text-gray-600 hover:border-gray-300'
                                    }`}
                                    dangerouslySetInnerHTML={{ __html: link.label }}
                                />
                            ))}
                        </div>
                    )}
                </div>
            </div>
        </SellerLayout>
    );
}

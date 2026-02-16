import { Head, Link } from "@inertiajs/react";
import { useState } from "react";

export default function Show({ order, auth }) {
    const [showDropdown, setShowDropdown] = useState(false);
    const formatDate = (dateString) => {
        return new Date(dateString).toLocaleDateString("en-US", {
            year: "numeric",
            month: "long",
            day: "numeric",
            hour: "2-digit",
            minute: "2-digit",
        });
    };

    return (
        <>
            <Head title={`Order #${order.id}`} />

            <div className="min-h-screen bg-white">
                {/* Header */}
                <nav className="border-b border-gray-100">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="flex h-16 items-center justify-between">
                            <Link
                                href="/"
                                className="text-xl font-medium text-gray-900 tracking-tight"
                            >
                                e-benta
                            </Link>

                            <div className="flex items-center gap-8">
                                <Link
                                    href="/products"
                                    className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                                >
                                    Products
                                </Link>
                                <Link
                                    href="/cart"
                                    className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                                >
                                    Cart
                                </Link>
                                <div className="relative">
                                    <button
                                        onClick={() => setShowDropdown(!showDropdown)}
                                        className="flex items-center gap-2 text-sm text-gray-600 hover:text-gray-900"
                                    >
                                        <span>Account</span>
                                        <svg
                                            className={`h-4 w-4 transition-transform ${showDropdown ? 'rotate-180' : ''}`}
                                            fill="none"
                                            stroke="currentColor"
                                            viewBox="0 0 24 24"
                                        >
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                        </svg>
                                    </button>

                                    {showDropdown && (
                                        <div className="absolute right-0 mt-2 w-48 border border-gray-200 bg-white shadow-sm">
                                            <Link
                                                href={route('profile.edit')}
                                                className="block border-b border-gray-100 px-4 py-3 text-sm text-gray-900 hover:bg-gray-50"
                                            >
                                                Profile
                                            </Link>
                                            <Link
                                                href={route('logout')}
                                                method="post"
                                                as="button"
                                                className="block w-full px-4 py-3 text-left text-sm text-gray-900 hover:bg-gray-50"
                                            >
                                                Log Out
                                            </Link>
                                        </div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>
                </nav>

                <div className="mx-auto max-w-4xl px-6 py-12 lg:px-8">
                    {/* Page Header */}
                    <div className="border-b border-gray-100 pb-8">
                        <div className="flex items-center gap-3">
                            <svg
                                className="h-6 w-6 text-green-600"
                                fill="none"
                                viewBox="0 0 24 24"
                                stroke="currentColor"
                            >
                                <path
                                    strokeLinecap="round"
                                    strokeLinejoin="round"
                                    strokeWidth={2}
                                    d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                />
                            </svg>
                            <h1 className="text-3xl font-medium text-gray-900">
                                Order Confirmed
                            </h1>
                        </div>
                        <p className="mt-2 text-sm text-gray-600">
                            Your order has been placed successfully. Inventory
                            has been updated.
                        </p>
                        <p className="mt-1 text-xs text-gray-500">
                            ⚠️ TEST MODE: This is a mock payment - no actual
                            transaction occurred.
                        </p>
                    </div>

                    {/* Order Summary */}
                    <div className="mt-12 border border-gray-100 p-6">
                        <div className="flex items-center justify-between pb-4 border-b border-gray-100">
                            <h3 className="text-sm font-medium text-gray-900">
                                Order #{order.id}
                            </h3>
                            <span className="text-xs text-gray-500">
                                {formatDate(order.created_at)}
                            </span>
                        </div>
                        <div className="mt-4 grid grid-cols-2 gap-4">
                            <div>
                                <p className="text-xs text-gray-500">
                                    Order Status
                                </p>
                                <p className="mt-1 text-sm font-medium text-gray-900">
                                    {order.status}
                                </p>
                            </div>
                            <div>
                                <p className="text-xs text-gray-500">
                                    Payment Method
                                </p>
                                <p className="mt-1 text-sm font-medium text-gray-900 uppercase">
                                    {order.payment?.method || "MOCK"}
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* Order Items */}
                    <div className="mt-6 border border-gray-100 p-6">
                        <h3 className="text-sm font-medium text-gray-900 pb-4 border-b border-gray-100">
                            Items
                        </h3>
                        <div className="mt-4 space-y-4">
                            {order.items?.map((item) => (
                                <div
                                    key={item.id}
                                    className="flex items-center justify-between py-3 border-b border-gray-50 last:border-0"
                                >
                                    <div className="flex-1">
                                        <p className="text-sm font-medium text-gray-900">
                                            {item.product?.name || "Product"}
                                        </p>
                                        <p className="text-xs text-gray-500 mt-1">
                                            Qty: {item.quantity} × ₱
                                            {parseFloat(
                                                item.unit_price || 0,
                                            ).toLocaleString("en-PH", {
                                                minimumFractionDigits: 2,
                                            })}
                                        </p>
                                    </div>
                                    <p className="text-sm font-medium text-gray-900">
                                        ₱
                                        {(
                                            parseFloat(item.unit_price) *
                                            item.quantity
                                        ).toLocaleString("en-PH", {
                                            minimumFractionDigits: 2,
                                        })}
                                    </p>
                                </div>
                            ))}
                        </div>

                        <div className="mt-6 pt-4 border-t border-gray-100 space-y-2">
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-500">Subtotal</span>
                                <span className="text-gray-900">
                                    ₱
                                    {parseFloat(order.subtotal).toLocaleString(
                                        "en-PH",
                                        { minimumFractionDigits: 2 },
                                    )}
                                </span>
                            </div>
                            <div className="flex justify-between text-sm">
                                <span className="text-gray-500">Tax</span>
                                <span className="text-gray-900">
                                    ₱
                                    {parseFloat(order.tax).toLocaleString(
                                        "en-PH",
                                        { minimumFractionDigits: 2 },
                                    )}
                                </span>
                            </div>
                            <div className="flex justify-between text-base font-medium pt-2 border-t border-gray-100">
                                <span className="text-gray-900">Total</span>
                                <span className="text-gray-900">
                                    ₱
                                    {parseFloat(order.total).toLocaleString(
                                        "en-PH",
                                        { minimumFractionDigits: 2 },
                                    )}
                                </span>
                            </div>
                        </div>
                    </div>

                    {/* Addresses */}
                    <div className="mt-6 grid grid-cols-1 md:grid-cols-2 gap-6">
                        <div className="border border-gray-100 p-6">
                            <h3 className="text-sm font-medium text-gray-900 pb-3 border-b border-gray-100">
                                Shipping Address
                            </h3>
                            <address className="not-italic text-sm text-gray-600 mt-3 leading-relaxed">
                                {order.shipping_address?.street_address}
                                <br />
                                {order.shipping_address?.city},{" "}
                                {order.shipping_address?.state}{" "}
                                {order.shipping_address?.postal_code}
                                <br />
                                {order.shipping_address?.country}
                            </address>
                        </div>

                        <div className="border border-gray-100 p-6">
                            <h3 className="text-sm font-medium text-gray-900 pb-3 border-b border-gray-100">
                                Billing Address
                            </h3>
                            <address className="not-italic text-sm text-gray-600 mt-3 leading-relaxed">
                                {order.billing_address?.street_address}
                                <br />
                                {order.billing_address?.city},{" "}
                                {order.billing_address?.state}{" "}
                                {order.billing_address?.postal_code}
                                <br />
                                {order.billing_address?.country}
                            </address>
                        </div>
                    </div>

                    {/* Actions */}
                    <div className="mt-8 flex gap-4">
                        <Link
                            href="/products"
                            className="flex-1 py-3 text-center text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 transition-colors"
                        >
                            Continue Shopping
                        </Link>
                        <Link
                            href={route("buyer.orders.index")}
                            className="flex-1 py-3 text-center text-sm font-medium text-gray-900 border border-gray-200 hover:border-gray-400 transition-colors"
                        >
                            View All Orders
                        </Link>
                    </div>
                </div>
            </div>
        </>
    );
}

import { Head, Link, router } from "@inertiajs/react";
import { useState } from "react";
import Alert from "@/Components/Alert";

export default function Cart({ cart, auth }) {
    const [alert, setAlert] = useState(null);
    const [showDropdown, setShowDropdown] = useState(false);

    const removeItem = (itemId) => {
        router.delete(route("buyer.cart.destroy", itemId), {
            preserveScroll: true,
            onSuccess: () => {
                setAlert({
                    type: "success",
                    message: "Item removed from cart!",
                });
            },
        });
    };

    const updateQuantity = (itemId, quantity) => {
        if (quantity < 1) return;

        router.patch(
            route("buyer.cart.update", itemId),
            { quantity },
            {
                preserveScroll: true,
            },
        );
    };

    const total =
        cart?.items?.reduce(
            (sum, item) => sum + item.price * item.quantity,
            0,
        ) || 0;

    return (
        <>
            <Head title="Shopping Cart" />

            {/* Toast Alert */}
            {alert && (
                <Alert
                    type={alert.type}
                    message={alert.message}
                    onClose={() => setAlert(null)}
                />
            )}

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
                                    className="text-sm text-gray-900 font-medium"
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

                <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
                    {/* Page Header */}
                    <div className="border-b border-gray-100 pb-8">
                        <h1 className="text-3xl font-medium text-gray-900">
                            Shopping Cart
                        </h1>
                        <p className="mt-2 text-sm text-gray-600">
                            {cart?.items?.length || 0} items in your cart
                        </p>
                    </div>

                    {cart?.items?.length > 0 ? (
                        <div className="mt-8 grid gap-8 lg:grid-cols-3">
                            {/* Cart Items */}
                            <div className="lg:col-span-2 space-y-4">
                                {cart.items.map((item) => (
                                    <div
                                        key={item.id}
                                        className="flex gap-4 border border-gray-100 p-4"
                                    >
                                        <div className="h-24 w-24 flex-shrink-0 bg-gray-100">
                                            <img
                                                src={
                                                    item.product
                                                        ?.primary_image ||
                                                    "https://via.placeholder.com/96"
                                                }
                                                alt={item.product?.name}
                                                className="h-full w-full object-cover object-center"
                                            />
                                        </div>

                                        <div className="flex-1">
                                            <h3 className="text-sm font-medium text-gray-900">
                                                {item.product?.name}
                                            </h3>
                                            <p className="mt-1 text-xs text-gray-500">
                                                {
                                                    item.product?.seller
                                                        ?.store_name
                                                }
                                            </p>
                                            <p className="mt-2 text-sm text-gray-900">
                                                ₱
                                                {parseFloat(
                                                    item.price,
                                                ).toLocaleString("en-PH", {
                                                    minimumFractionDigits: 2,
                                                })}
                                            </p>

                                            <div className="mt-4 flex items-center gap-4">
                                                <div className="flex items-center border border-gray-200">
                                                    <button
                                                        onClick={() =>
                                                            updateQuantity(
                                                                item.id,
                                                                item.quantity -
                                                                    1,
                                                            )
                                                        }
                                                        className="px-2 py-1 text-sm text-gray-600 hover:text-gray-900"
                                                    >
                                                        −
                                                    </button>
                                                    <span className="px-3 text-sm">
                                                        {item.quantity}
                                                    </span>
                                                    <button
                                                        onClick={() =>
                                                            updateQuantity(
                                                                item.id,
                                                                item.quantity +
                                                                    1,
                                                            )
                                                        }
                                                        className="px-2 py-1 text-sm text-gray-600 hover:text-gray-900"
                                                    >
                                                        +
                                                    </button>
                                                </div>

                                                <button
                                                    onClick={() =>
                                                        removeItem(item.id)
                                                    }
                                                    className="text-sm text-gray-500 hover:text-gray-900"
                                                >
                                                    Remove
                                                </button>
                                            </div>
                                        </div>

                                        <div className="text-sm font-medium text-gray-900">
                                            ₱
                                            {(
                                                item.price * item.quantity
                                            ).toLocaleString("en-PH", {
                                                minimumFractionDigits: 2,
                                            })}
                                        </div>
                                    </div>
                                ))}
                            </div>

                            {/* Order Summary */}
                            <div className="lg:col-span-1">
                                <div className="border border-gray-100 p-6">
                                    <h2 className="text-base font-medium text-gray-900">
                                        Order Summary
                                    </h2>

                                    <div className="mt-6 space-y-4">
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-600">
                                                Subtotal
                                            </span>
                                            <span className="text-gray-900">
                                                ₱
                                                {total.toLocaleString("en-PH", {
                                                    minimumFractionDigits: 2,
                                                })}
                                            </span>
                                        </div>
                                        <div className="flex justify-between text-sm">
                                            <span className="text-gray-600">
                                                Shipping
                                            </span>
                                            <span className="text-gray-900">
                                                Calculated at checkout
                                            </span>
                                        </div>
                                    </div>

                                    <div className="mt-6 border-t border-gray-100 pt-6">
                                        <div className="flex justify-between text-base font-medium">
                                            <span className="text-gray-900">
                                                Total
                                            </span>
                                            <span className="text-gray-900">
                                                ₱
                                                {total.toLocaleString("en-PH", {
                                                    minimumFractionDigits: 2,
                                                })}
                                            </span>
                                        </div>
                                    </div>

                                    <Link
                                        href={route("buyer.checkout.index")}
                                        className="mt-6 block w-full py-3 text-center text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 transition-colors"
                                    >
                                        Proceed to Checkout
                                    </Link>
                                </div>
                            </div>
                        </div>
                    ) : (
                        <div className="mt-12 border border-gray-100 p-12 text-center">
                            <p className="text-sm text-gray-500">
                                Your cart is empty
                            </p>
                            <Link
                                href="/products"
                                className="mt-4 inline-block px-6 py-2 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 transition-colors"
                            >
                                Continue Shopping
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

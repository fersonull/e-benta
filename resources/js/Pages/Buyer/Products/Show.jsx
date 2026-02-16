import { Head, Link, useForm } from "@inertiajs/react";
import { useState } from "react";
import Alert from "@/Components/Alert";

export default function Show({ product, auth }) {
    const [showDropdown, setShowDropdown] = useState(false);
    
    const { data, setData, post, processing } = useForm({
        product_id: product.id,
        quantity: 1,
    });

    const [alert, setAlert] = useState(null);

    const addToCart = (e) => {
        e.preventDefault();
        post(route("buyer.cart.store"), {
            onSuccess: () => {
                setAlert({
                    type: "success",
                    message: `${product.name} added to cart!`,
                });
                setData("quantity", 1); // Reset quantity
            },
            onError: () => {
                setAlert({
                    type: "error",
                    message: "Failed to add to cart. Please try again.",
                });
            },
        });
    };

    return (
        <>
            <Head title={product.name} />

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

                <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
                    {/* Breadcrumb */}
                    <div className="text-sm text-gray-500 mb-8">
                        <Link href="/products" className="hover:text-gray-900">
                            Products
                        </Link>
                        <span className="mx-2">/</span>
                        <span className="text-gray-900">{product.name}</span>
                    </div>

                    {/* Product */}
                    <div className="grid gap-12 lg:grid-cols-2">
                        {/* Images */}
                        <div>
                            <div className="aspect-square w-full bg-gray-100 border border-gray-100">
                                <img
                                    src={
                                        product.primary_image ||
                                        "https://via.placeholder.com/800"
                                    }
                                    alt={product.name}
                                    className="h-full w-full object-cover object-center"
                                />
                            </div>
                        </div>

                        {/* Details */}
                        <div>
                            <h1 className="text-3xl font-medium text-gray-900">
                                {product.name}
                            </h1>

                            <div className="mt-4 text-sm text-gray-600">
                                by{" "}
                                <Link
                                    href={`/sellers/${product.seller?.id}`}
                                    className="text-gray-900 hover:underline"
                                >
                                    {product.seller?.store_name}
                                </Link>
                            </div>

                            <div className="mt-6 text-2xl font-medium text-gray-900">
                                ₱
                                {parseFloat(product.price).toLocaleString(
                                    "en-PH",
                                    { minimumFractionDigits: 2 },
                                )}
                            </div>

                            <div className="mt-8 border-t border-gray-100 pt-8">
                                <h2 className="text-sm font-medium text-gray-900">
                                    Description
                                </h2>
                                <p className="mt-4 text-sm text-gray-600 leading-relaxed">
                                    {product.description}
                                </p>
                            </div>

                            <div className="mt-8 border-t border-gray-100 pt-8">
                                <div className="flex items-center gap-2 text-sm">
                                    <span className="text-gray-600">
                                        Stock:
                                    </span>
                                    {product.stock > 0 ? (
                                        <span className="text-gray-900">
                                            {product.stock} available
                                        </span>
                                    ) : (
                                        <span className="text-red-600">
                                            Out of stock
                                        </span>
                                    )}
                                </div>
                            </div>

                            {product.stock > 0 && (
                                <form onSubmit={addToCart} className="mt-8">
                                    <div className="flex items-center gap-4">
                                        <div className="flex items-center border border-gray-200">
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setData(
                                                        "quantity",
                                                        Math.max(
                                                            1,
                                                            data.quantity - 1,
                                                        ),
                                                    )
                                                }
                                                className="px-3 py-2 text-gray-600 hover:text-gray-900"
                                            >
                                                −
                                            </button>
                                            <input
                                                type="number"
                                                value={data.quantity}
                                                onChange={(e) =>
                                                    setData(
                                                        "quantity",
                                                        parseInt(
                                                            e.target.value,
                                                        ) || 1,
                                                    )
                                                }
                                                className="w-16 text-center text-sm border-0 focus:ring-0"
                                                min="1"
                                                max={product.stock}
                                            />
                                            <button
                                                type="button"
                                                onClick={() =>
                                                    setData(
                                                        "quantity",
                                                        Math.min(
                                                            product.stock,
                                                            data.quantity + 1,
                                                        ),
                                                    )
                                                }
                                                className="px-3 py-2 text-gray-600 hover:text-gray-900"
                                            >
                                                +
                                            </button>
                                        </div>

                                        <button
                                            type="submit"
                                            disabled={processing}
                                            className="flex-1 py-2.5 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 transition-colors disabled:opacity-50"
                                        >
                                            {processing
                                                ? "Adding..."
                                                : "Add to Cart"}
                                        </button>
                                    </div>
                                </form>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

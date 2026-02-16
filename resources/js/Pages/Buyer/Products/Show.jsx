import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';

export default function Show({ product, auth }) {
    const [quantity, setQuantity] = useState(1);
    const [selectedImage, setSelectedImage] = useState(product.images?.[0] || null);
    const { post, processing } = useForm();

    const addToCart = (e) => {
        e.preventDefault();
        post('/cart', {
            product_id: product.id,
            quantity,
        });
    };

    return (
        <>
            <Head title={`${product.name} - e-benta`} />

            <div className="min-h-screen bg-gray-50">
                {/* Navigation */}
                <nav className="sticky top-0 z-50 border-b border-gray-200 bg-white/80 backdrop-blur-lg">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="flex h-16 items-center justify-between">
                            <div className="flex items-center gap-8">
                                <Link href="/" className="flex items-center gap-2">
                                    <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600">
                                        <span className="text-lg font-bold text-white">E</span>
                                    </div>
                                    <span className="text-xl font-bold text-gray-900">e-benta</span>
                                </Link>
                            </div>

                            <div className="flex items-center gap-4">
                                <Link href="/products" className="text-sm font-medium text-gray-700 hover:text-indigo-600">
                                    Back to Products
                                </Link>
                                {auth.user && (
                                    <Link
                                        href="/cart"
                                        className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
                                    >
                                        Cart
                                    </Link>
                                )}
                            </div>
                        </div>
                    </div>
                </nav>

                <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
                    <div className="grid grid-cols-1 gap-12 lg:grid-cols-2">
                        {/* Images */}
                        <div className="space-y-4">
                            {/* Main Image */}
                            <div className="overflow-hidden rounded-2xl border border-gray-200 bg-white">
                                <div className="aspect-square bg-gray-100">
                                    {selectedImage ? (
                                        <img
                                            src={`/storage/${selectedImage.image_path}`}
                                            alt={product.name}
                                            className="h-full w-full object-cover"
                                        />
                                    ) : (
                                        <div className="flex h-full items-center justify-center">
                                            <svg className="h-24 w-24 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                            </svg>
                                        </div>
                                    )}
                                </div>
                            </div>

                            {/* Thumbnail Gallery */}
                            {product.images?.length > 1 && (
                                <div className="grid grid-cols-4 gap-3">
                                    {product.images.map((image) => (
                                        <button
                                            key={image.id}
                                            onClick={() => setSelectedImage(image)}
                                            className={`overflow-hidden rounded-lg border-2 transition ${
                                                selectedImage?.id === image.id
                                                    ? 'border-indigo-600'
                                                    : 'border-gray-200 hover:border-gray-300'
                                            }`}
                                        >
                                            <div className="aspect-square bg-gray-100">
                                                <img
                                                    src={`/storage/${image.image_path}`}
                                                    alt={product.name}
                                                    className="h-full w-full object-cover"
                                                />
                                            </div>
                                        </button>
                                    ))}
                                </div>
                            )}
                        </div>

                        {/* Product Details */}
                        <div>
                            <div className="mb-6">
                                <h1 className="mb-4 text-4xl font-bold text-gray-900">{product.name}</h1>
                                <div className="flex items-baseline gap-4">
                                    <div className="text-4xl font-bold text-indigo-600">
                                        ₱{parseFloat(product.price).toFixed(2)}
                                    </div>
                                    {product.stock > 0 ? (
                                        <span className="inline-flex items-center gap-1 rounded-full bg-green-50 px-3 py-1 text-sm font-medium text-green-700">
                                            <svg className="h-4 w-4" fill="currentColor" viewBox="0 0 20 20">
                                                <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                            </svg>
                                            {product.stock} in stock
                                        </span>
                                    ) : (
                                        <span className="inline-flex items-center gap-1 rounded-full bg-red-50 px-3 py-1 text-sm font-medium text-red-700">
                                            Out of stock
                                        </span>
                                    )}
                                </div>
                            </div>

                            <div className="mb-8 rounded-2xl border border-gray-200 bg-white p-6">
                                <h2 className="mb-3 text-lg font-semibold text-gray-900">Description</h2>
                                <p className="leading-relaxed text-gray-600">{product.description}</p>
                            </div>

                            <div className="mb-8 rounded-2xl border border-gray-200 bg-white p-6">
                                <h3 className="mb-3 text-lg font-semibold text-gray-900">Seller Information</h3>
                                <div className="flex items-center gap-3">
                                    <div className="flex h-12 w-12 items-center justify-center rounded-full bg-indigo-100 text-lg font-bold text-indigo-600">
                                        {product.seller?.store_name?.[0] || 'S'}
                                    </div>
                                    <div>
                                        <div className="font-semibold text-gray-900">{product.seller?.store_name}</div>
                                        <div className="text-sm text-gray-500">Verified Seller</div>
                                    </div>
                                </div>
                            </div>

                            {auth.user ? (
                                <form onSubmit={addToCart} className="space-y-6">
                                    <div className="rounded-2xl border border-gray-200 bg-white p-6">
                                        <label className="mb-3 block text-sm font-semibold text-gray-900">
                                            Quantity
                                        </label>
                                        <div className="flex items-center gap-3">
                                            <button
                                                type="button"
                                                onClick={() => setQuantity(Math.max(1, quantity - 1))}
                                                className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-300 bg-white font-semibold text-gray-700 hover:bg-gray-50"
                                            >
                                                −
                                            </button>
                                            <input
                                                type="number"
                                                min="1"
                                                max={product.stock}
                                                value={quantity}
                                                onChange={(e) => setQuantity(parseInt(e.target.value) || 1)}
                                                className="w-20 rounded-lg border-gray-300 text-center font-semibold"
                                            />
                                            <button
                                                type="button"
                                                onClick={() => setQuantity(Math.min(product.stock, quantity + 1))}
                                                className="flex h-10 w-10 items-center justify-center rounded-lg border border-gray-300 bg-white font-semibold text-gray-700 hover:bg-gray-50"
                                            >
                                                +
                                            </button>
                                        </div>
                                    </div>

                                    <button
                                        type="submit"
                                        disabled={processing || product.stock === 0}
                                        className="flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-4 text-lg font-semibold text-white shadow-xl shadow-indigo-500/30 transition hover:shadow-2xl hover:shadow-indigo-500/40 disabled:cursor-not-allowed disabled:opacity-50"
                                    >
                                        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                        </svg>
                                        {product.stock === 0 ? 'Out of Stock' : 'Add to Cart'}
                                    </button>
                                </form>
                            ) : (
                                <div className="rounded-2xl border-2 border-dashed border-gray-300 bg-gray-50 p-8 text-center">
                                    <svg className="mx-auto mb-4 h-12 w-12 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z" />
                                    </svg>
                                    <p className="mb-4 text-gray-700">Please sign in to add items to your cart</p>
                                    <Link
                                        href="/login"
                                        className="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
                                    >
                                        Sign In
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

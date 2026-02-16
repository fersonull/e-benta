import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

export default function Index({ products, categories, filters, auth }) {
    const [search, setSearch] = useState(filters.search || '');

    const handleSearch = (e) => {
        e.preventDefault();
        router.get('/products', { search }, { preserveState: true });
    };

    return (
        <>
            <Head title="Browse Products - e-benta" />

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
                                {auth.user ? (
                                    <>
                                        <Link href="/cart" className="text-sm font-medium text-gray-700 hover:text-indigo-600">
                                            Cart
                                        </Link>
                                        <Link
                                            href="/orders"
                                            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
                                        >
                                            My Orders
                                        </Link>
                                    </>
                                ) : (
                                    <>
                                        <Link href="/login" className="text-sm font-medium text-gray-700 hover:text-indigo-600">
                                            Sign In
                                        </Link>
                                        <Link
                                            href="/register"
                                            className="rounded-lg bg-indigo-600 px-4 py-2 text-sm font-semibold text-white hover:bg-indigo-700"
                                        >
                                            Get Started
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </nav>

                {/* Header */}
                <div className="border-b border-gray-200 bg-white">
                    <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                        <h1 className="text-3xl font-bold text-gray-900">Browse Products</h1>
                        <p className="mt-2 text-gray-600">Discover amazing products from verified sellers</p>
                    </div>
                </div>

                <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
                    {/* Search and Filters */}
                    <div className="mb-8">
                        <form onSubmit={handleSearch} className="flex gap-3">
                            <div className="relative flex-1">
                                <div className="pointer-events-none absolute inset-y-0 left-0 flex items-center pl-4">
                                    <svg className="h-5 w-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                    </svg>
                                </div>
                                <input
                                    type="text"
                                    value={search}
                                    onChange={(e) => setSearch(e.target.value)}
                                    placeholder="Search for products..."
                                    className="block w-full rounded-xl border-gray-300 pl-11 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                />
                            </div>
                            <button
                                type="submit"
                                className="rounded-xl bg-indigo-600 px-6 py-3 font-semibold text-white shadow-lg shadow-indigo-500/30 hover:bg-indigo-700"
                            >
                                Search
                            </button>
                        </form>
                    </div>

                    {/* Products Grid */}
                    {products.data.length > 0 ? (
                        <>
                            <div className="grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
                                {products.data.map((product) => (
                                    <Link
                                        key={product.id}
                                        href={`/products/${product.id}`}
                                        className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition hover:shadow-xl hover:shadow-indigo-100/50"
                                    >
                                        {/* Product Image */}
                                        <div className="aspect-square overflow-hidden bg-gray-100">
                                            {product.images?.[0] ? (
                                                <img
                                                    src={`/storage/${product.images[0].image_path}`}
                                                    alt={product.name}
                                                    className="h-full w-full object-cover transition duration-300 group-hover:scale-110"
                                                />
                                            ) : (
                                                <div className="flex h-full items-center justify-center">
                                                    <svg className="h-16 w-16 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16l4.586-4.586a2 2 0 012.828 0L16 16m-2-2l1.586-1.586a2 2 0 012.828 0L20 14m-6-6h.01M6 20h12a2 2 0 002-2V6a2 2 0 00-2-2H6a2 2 0 00-2 2v12a2 2 0 002 2z" />
                                                    </svg>
                                                </div>
                                            )}
                                        </div>

                                        {/* Product Info */}
                                        <div className="p-5">
                                            <h3 className="mb-2 line-clamp-2 text-lg font-semibold text-gray-900 group-hover:text-indigo-600">
                                                {product.name}
                                            </h3>
                                            <p className="mb-3 line-clamp-2 text-sm text-gray-600">
                                                {product.description}
                                            </p>
                                            
                                            <div className="flex items-center justify-between">
                                                <div>
                                                    <div className="text-2xl font-bold text-indigo-600">
                                                        ₱{parseFloat(product.price).toFixed(2)}
                                                    </div>
                                                    <div className="mt-1 text-xs text-gray-500">
                                                        {product.stock > 0 ? (
                                                            <span className="text-green-600">{product.stock} in stock</span>
                                                        ) : (
                                                            <span className="text-red-600">Out of stock</span>
                                                        )}
                                                    </div>
                                                </div>
                                                
                                                <div className="flex h-10 w-10 items-center justify-center rounded-full bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
                                                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 5l7 7-7 7" />
                                                    </svg>
                                                </div>
                                            </div>
                                        </div>

                                        {/* Hover Overlay */}
                                        <div className="absolute inset-0 -z-10 bg-gradient-to-t from-indigo-600/5 to-transparent opacity-0 transition group-hover:opacity-100"></div>
                                    </Link>
                                ))}
                            </div>

                            {/* Pagination */}
                            {products.links.length > 3 && (
                                <div className="mt-12 flex items-center justify-center gap-2">
                                    {products.links.map((link, index) => (
                                        <Link
                                            key={index}
                                            href={link.url || '#'}
                                            className={`min-w-[40px] rounded-lg px-4 py-2 text-sm font-medium transition ${
                                                link.active
                                                    ? 'bg-indigo-600 text-white shadow-lg shadow-indigo-500/30'
                                                    : 'border border-gray-300 bg-white text-gray-700 hover:border-indigo-600 hover:bg-indigo-50'
                                            }`}
                                            dangerouslySetInnerHTML={{ __html: link.label }}
                                        />
                                    ))}
                                </div>
                            )}
                        </>
                    ) : (
                        <div className="rounded-2xl border-2 border-dashed border-gray-300 bg-white py-24 text-center">
                            <svg className="mx-auto h-16 w-16 text-gray-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M20 13V6a2 2 0 00-2-2H6a2 2 0 00-2 2v7m16 0v5a2 2 0 01-2 2H6a2 2 0 01-2-2v-5m16 0h-2.586a1 1 0 00-.707.293l-2.414 2.414a1 1 0 01-.707.293h-3.172a1 1 0 01-.707-.293l-2.414-2.414A1 1 0 006.586 13H4" />
                            </svg>
                            <h3 className="mt-4 text-lg font-semibold text-gray-900">No products found</h3>
                            <p className="mt-2 text-gray-600">Try adjusting your search or filters</p>
                            <Link
                                href="/products"
                                className="mt-6 inline-flex items-center gap-2 rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700"
                            >
                                Clear Filters
                            </Link>
                        </div>
                    )}
                </div>
            </div>
        </>
    );
}

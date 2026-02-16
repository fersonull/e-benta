import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';

export default function Index({ products, categories, filters, auth }) {
    const [search, setSearch] = useState(filters.search || '');
    const [showDropdown, setShowDropdown] = useState(false);

    const handleSearch = (e) => {
        e.preventDefault();
        router.get('/products', { search }, { preserveState: true });
    };

    return (
        <>
            <Head title="Products" />

            <div className="min-h-screen bg-white">
                {/* Header */}
                <nav className="border-b border-gray-100">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="flex h-16 items-center justify-between">
                            <Link href="/" className="text-xl font-medium text-gray-900 tracking-tight">
                                e-benta
                            </Link>

                            <div className="flex items-center gap-8">
                                <Link href="/products" className="text-sm text-gray-900 font-medium">
                                    Products
                                </Link>
                                <Link href="/cart" className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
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
                        <h1 className="text-3xl font-medium text-gray-900">Products</h1>
                        <p className="mt-2 text-sm text-gray-600">
                            Discover quality products from trusted sellers
                        </p>
                    </div>

                    {/* Search & Filters */}
                    <div className="mt-8 flex gap-4">
                        <form onSubmit={handleSearch} className="flex-1">
                            <input
                                type="search"
                                value={search}
                                onChange={(e) => setSearch(e.target.value)}
                                placeholder="Search products..."
                                className="w-full px-4 py-2 text-sm border border-gray-200 focus:outline-none focus:border-gray-400 transition-colors"
                            />
                        </form>
                        <select className="px-4 py-2 text-sm border border-gray-200 focus:outline-none focus:border-gray-400 transition-colors">
                            <option>All Categories</option>
                            {categories?.map(cat => (
                                <option key={cat.id} value={cat.id}>{cat.name}</option>
                            ))}
                        </select>
                    </div>

                    {/* Products Grid */}
                    <div className="mt-12 grid gap-x-6 gap-y-10 sm:grid-cols-2 lg:grid-cols-4">
                        {products?.data?.map((product) => (
                            <Link
                                key={product.id}
                                href={`/products/${product.id}`}
                                className="group"
                            >
                                <div className="aspect-square w-full overflow-hidden bg-gray-100 border border-gray-100">
                                    <img
                                        src={product.primary_image || 'https://via.placeholder.com/400'}
                                        alt={product.name}
                                        className="h-full w-full object-cover object-center group-hover:opacity-90 transition-opacity"
                                    />
                                </div>
                                <div className="mt-4">
                                    <h3 className="text-sm font-medium text-gray-900">{product.name}</h3>
                                    <p className="mt-1 text-xs text-gray-500">{product.seller?.store_name}</p>
                                    <p className="mt-2 text-sm font-medium text-gray-900">
                                        ₱{parseFloat(product.price).toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                                    </p>
                                </div>
                            </Link>
                        ))}
                    </div>

                    {/* Empty State */}
                    {!products?.data?.length && (
                        <div className="mt-12 text-center py-16 border border-gray-100">
                            <p className="text-sm text-gray-500">No products found</p>
                        </div>
                    )}

                    {/* Pagination */}
                    {products?.links && (
                        <div className="mt-12 flex justify-center gap-2">
                            {products.links.map((link, index) => (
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
        </>
    );
}

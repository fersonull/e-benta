import { Link } from '@inertiajs/react';

export default function ProductCard({ product }) {
    return (
        <Link
            href={`/products/${product.id}`}
            className="group relative flex flex-col overflow-hidden rounded-2xl border border-gray-200 bg-white shadow-sm transition-all duration-300 hover:shadow-xl hover:scale-[1.02]"
        >
            {/* Image */}
            <div className="aspect-square w-full overflow-hidden bg-gray-100">
                <img
                    src={product.primary_image || 'https://via.placeholder.com/400x400?text=No+Image'}
                    alt={product.name}
                    className="h-full w-full object-cover object-center transition-transform duration-500 group-hover:scale-110"
                />
            </div>

            {/* Content */}
            <div className="flex flex-1 flex-col p-4">
                {/* Store Name */}
                <p className="text-xs font-medium text-indigo-600 mb-1">
                    {product.seller?.store_name}
                </p>

                {/* Product Name */}
                <h3 className="text-base font-semibold text-gray-900 line-clamp-2 mb-2">
                    {product.name}
                </h3>

                {/* Price & Stock */}
                <div className="mt-auto flex items-center justify-between">
                    <p className="text-2xl font-bold text-gray-900">
                        ₱{parseFloat(product.price).toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                    </p>
                    
                    {product.stock > 0 ? (
                        <span className="text-xs font-medium text-green-600">
                            {product.stock} in stock
                        </span>
                    ) : (
                        <span className="text-xs font-medium text-red-600">
                            Out of stock
                        </span>
                    )}
                </div>

                {/* Add to Cart Button */}
                <button
                    onClick={(e) => {
                        e.preventDefault();
                        // Add to cart logic
                    }}
                    disabled={product.stock === 0}
                    className="mt-4 w-full rounded-lg bg-gradient-to-r from-indigo-600 to-purple-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition-all hover:from-indigo-700 hover:to-purple-700 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                    {product.stock > 0 ? 'Add to Cart' : 'Out of Stock'}
                </button>
            </div>

            {/* Hover Overlay */}
            <div className="absolute inset-0 border-2 border-transparent group-hover:border-indigo-500 rounded-2xl transition-all duration-300 pointer-events-none" />
        </Link>
    );
}

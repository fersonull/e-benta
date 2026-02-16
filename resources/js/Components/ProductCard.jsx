import { Link } from '@inertiajs/react';

export default function ProductCard({ product }) {
    return (
        <Link href={`/products/${product.id}`} className="group block">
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
                {product.stock > 0 ? (
                    <p className="mt-1 text-xs text-gray-500">{product.stock} in stock</p>
                ) : (
                    <p className="mt-1 text-xs text-red-600">Out of stock</p>
                )}
            </div>
        </Link>
    );
}

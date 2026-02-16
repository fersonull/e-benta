import { Head, Link, router } from '@inertiajs/react';
import { useState } from 'react';
import SellerLayout from '@/Layouts/SellerLayout';
import ConfirmDialog from '@/Components/ConfirmDialog';
import Alert from '@/Components/Alert';

export default function Index({ auth, products }) {
    const [confirmDialog, setConfirmDialog] = useState(null);
    const [alert, setAlert] = useState(null);

    const handleDelete = (product) => {
        setConfirmDialog({
            title: 'Delete Product',
            message: `Are you sure you want to delete "${product.name}"? This action cannot be undone.`,
            confirmText: 'Delete',
            confirmAction: () => {
                router.delete(`/seller/products/${product.id}`, {
                    onSuccess: () => {
                        setConfirmDialog(null);
                        setAlert({
                            type: 'success',
                            message: 'Product deleted successfully! 🗑️'
                        });
                    },
                });
            },
        });
    };

    return (
        <SellerLayout user={auth.user}>
            <Head title="My Products" />

            {/* Toast Alert */}
            {alert && (
                <Alert
                    type={alert.type}
                    message={alert.message}
                    onClose={() => setAlert(null)}
                />
            )}

            {/* Confirmation Dialog */}
            {confirmDialog && (
                <ConfirmDialog
                    title={confirmDialog.title}
                    message={confirmDialog.message}
                    confirmText={confirmDialog.confirmText}
                    onConfirm={confirmDialog.confirmAction}
                    onCancel={() => setConfirmDialog(null)}
                />
            )}

            <div className="min-h-screen bg-white">

                <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
                    {/* Page Header */}
                    <div className="flex items-center justify-between border-b border-gray-100 pb-8">
                        <div>
                            <h1 className="text-3xl font-medium text-gray-900">Products</h1>
                            <p className="mt-2 text-sm text-gray-600">
                                Manage your product inventory
                            </p>
                        </div>
                        <Link
                            href="/seller/products/create"
                            className="px-4 py-2 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 transition-colors"
                        >
                            Add Product
                        </Link>
                    </div>

                    {/* Products Table */}
                    {products?.data?.length > 0 ? (
                        <div className="mt-8 border border-gray-100">
                            <table className="w-full">
                                <thead className="border-b border-gray-100 bg-gray-50">
                                    <tr>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-600">Product</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-600">Price</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-600">Stock</th>
                                        <th className="px-6 py-3 text-left text-xs font-medium text-gray-600">Status</th>
                                        <th className="px-6 py-3 text-right text-xs font-medium text-gray-600">Actions</th>
                                    </tr>
                                </thead>
                                <tbody className="divide-y divide-gray-100">
                                    {products.data.map((product) => (
                                        <tr key={product.id} className="hover:bg-gray-50">
                                            <td className="px-6 py-4">
                                                <div className="flex items-center gap-3">
                                                    <div className="h-12 w-12 flex-shrink-0 bg-gray-100">
                                                        <img
                                                            src={product.primary_image || 'https://via.placeholder.com/48'}
                                                            alt={product.name}
                                                            className="h-full w-full object-cover object-center"
                                                        />
                                                    </div>
                                                    <div>
                                                        <div className="text-sm font-medium text-gray-900">{product.name}</div>
                                                        <div className="text-xs text-gray-500">{product.category?.name}</div>
                                                    </div>
                                                </div>
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-900">
                                                ₱{parseFloat(product.price).toLocaleString('en-PH', { minimumFractionDigits: 2 })}
                                            </td>
                                            <td className="px-6 py-4 text-sm text-gray-900">{product.stock}</td>
                                            <td className="px-6 py-4 text-sm">
                                                <span className={`inline-block px-2 py-1 text-xs ${
                                                    product.status === 'active' ? 'bg-gray-900 text-white' :
                                                    product.status === 'draft' ? 'bg-gray-100 text-gray-600' :
                                                    'bg-gray-50 text-gray-500'
                                                }`}>
                                                    {product.status}
                                                </span>
                                            </td>
                                            <td className="px-6 py-4 text-right text-sm">
                                                <Link
                                                    href={`/seller/products/${product.id}/edit`}
                                                    className="text-gray-600 hover:text-gray-900 mr-4"
                                                >
                                                    Edit
                                                </Link>
                                                <button
                                                    onClick={() => handleDelete(product)}
                                                    className="text-gray-500 hover:text-gray-900"
                                                >
                                                    Delete
                                                </button>
                                            </td>
                                        </tr>
                                    ))}
                                </tbody>
                            </table>
                        </div>
                    ) : (
                        <div className="mt-8 border border-gray-100 p-12 text-center">
                            <p className="text-sm text-gray-500">No products yet</p>
                            <Link
                                href="/seller/products/create"
                                className="mt-4 inline-block px-6 py-2 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 transition-colors"
                            >
                                Add Your First Product
                            </Link>
                        </div>
                    )}

                    {/* Pagination */}
                    {products?.links && products.links.length > 3 && (
                        <div className="mt-8 flex justify-center gap-2">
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
        </SellerLayout>
    );
}

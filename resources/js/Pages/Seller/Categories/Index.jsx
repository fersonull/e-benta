import { Head, useForm, router } from '@inertiajs/react';
import { useState } from 'react';
import SellerLayout from '@/Layouts/SellerLayout';
import Alert from '@/Components/Alert';

export default function CategoriesIndex({ auth, categories }) {
    const [showForm, setShowForm] = useState(false);
    const [alert, setAlert] = useState(null);
    const { data, setData, post, processing, errors, reset } = useForm({
        name: '',
        description: '',
        parent_id: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('seller.categories.store'), {
            onSuccess: () => {
                reset();
                setShowForm(false);
                setAlert({
                    type: 'success',
                    message: 'Category created successfully! 🎉'
                });
            },
        });
    };

    const deleteCategory = (categoryId) => {
        if (confirm('Are you sure you want to delete this category?')) {
            router.delete(route('seller.categories.destroy', categoryId), {
                onSuccess: () => {
                    setAlert({
                        type: 'success',
                        message: 'Category deleted successfully! 🗑️'
                    });
                },
            });
        }
    };

    return (
        <SellerLayout user={auth.user}>
            <Head title="Product Categories" />

            {/* Toast Alert */}
            {alert && (
                <Alert
                    type={alert.type}
                    message={alert.message}
                    onClose={() => setAlert(null)}
                />
            )}

            <div className="min-h-screen bg-white">
                <div className="mx-auto max-w-4xl px-4 py-12">
                    {/* Header */}
                    <div className="mb-8 flex items-center justify-between">
                        <div>
                            <h1 className="text-2xl font-medium text-gray-900">Product Categories</h1>
                            <p className="mt-1 text-sm text-gray-600">
                                Manage your product categories
                            </p>
                        </div>
                        <button
                            onClick={() => setShowForm(!showForm)}
                            className="bg-gray-900 px-4 py-2 text-sm font-medium text-white hover:bg-gray-800"
                        >
                            {showForm ? 'Cancel' : 'New Category'}
                        </button>
                    </div>

                    {/* Create Form */}
                    {showForm && (
                        <div className="mb-8 border border-gray-200 p-6">
                            <h2 className="mb-4 text-base font-medium text-gray-900">Create Category</h2>
                            <form onSubmit={submit} className="space-y-4">
                                <div>
                                    <label htmlFor="name" className="block text-sm font-medium text-gray-900">
                                        Category Name
                                    </label>
                                    <input
                                        id="name"
                                        type="text"
                                        value={data.name}
                                        onChange={(e) => setData('name', e.target.value)}
                                        className="mt-1 block w-full border border-gray-300 px-3 py-2 text-sm focus:border-gray-900 focus:outline-none focus:ring-0"
                                        required
                                    />
                                    {errors.name && <p className="mt-1 text-sm text-red-600">{errors.name}</p>}
                                </div>

                                <div>
                                    <label htmlFor="description" className="block text-sm font-medium text-gray-900">
                                        Description
                                    </label>
                                    <textarea
                                        id="description"
                                        value={data.description}
                                        onChange={(e) => setData('description', e.target.value)}
                                        rows={3}
                                        className="mt-1 block w-full border border-gray-300 px-3 py-2 text-sm focus:border-gray-900 focus:outline-none focus:ring-0"
                                    />
                                    {errors.description && <p className="mt-1 text-sm text-red-600">{errors.description}</p>}
                                </div>

                                <div>
                                    <label htmlFor="parent_id" className="block text-sm font-medium text-gray-900">
                                        Parent Category (Optional)
                                    </label>
                                    <select
                                        id="parent_id"
                                        value={data.parent_id}
                                        onChange={(e) => setData('parent_id', e.target.value)}
                                        className="mt-1 block w-full border border-gray-300 px-3 py-2 text-sm focus:border-gray-900 focus:outline-none focus:ring-0"
                                    >
                                        <option value="">None (Top Level)</option>
                                        {categories.map((category) => (
                                            <option key={category.id} value={category.id}>
                                                {category.name}
                                            </option>
                                        ))}
                                    </select>
                                </div>

                                <button
                                    type="submit"
                                    disabled={processing}
                                    className="bg-gray-900 px-6 py-2 text-sm font-medium text-white hover:bg-gray-800 disabled:opacity-50"
                                >
                                    {processing ? 'Creating...' : 'Create Category'}
                                </button>
                            </form>
                        </div>
                    )}

                    {/* Categories List */}
                    <div className="space-y-4">
                        {categories.length === 0 ? (
                            <div className="border border-gray-200 p-8 text-center">
                                <p className="text-sm text-gray-600">
                                    No categories yet. Create your first category to organize your products.
                                </p>
                            </div>
                        ) : (
                            categories.map((category) => (
                                <div key={category.id} className="border border-gray-200 p-4">
                                    <div className="flex items-start justify-between">
                                        <div className="flex-1">
                                            <h3 className="text-base font-medium text-gray-900">{category.name}</h3>
                                            {category.description && (
                                                <p className="mt-1 text-sm text-gray-600">{category.description}</p>
                                            )}
                                            {category.children && category.children.length > 0 && (
                                                <div className="mt-3 space-y-2">
                                                    {category.children.map((child) => (
                                                        <div
                                                            key={child.id}
                                                            className="flex items-center justify-between border-l-2 border-gray-300 pl-4"
                                                        >
                                                            <div>
                                                                <p className="text-sm text-gray-900">{child.name}</p>
                                                                {child.description && (
                                                                    <p className="text-xs text-gray-600">{child.description}</p>
                                                                )}
                                                            </div>
                                                            <button
                                                                onClick={() => deleteCategory(child.id)}
                                                                className="text-sm text-red-600 hover:text-red-700"
                                                            >
                                                                Delete
                                                            </button>
                                                        </div>
                                                    ))}
                                                </div>
                                            )}
                                        </div>
                                        <button
                                            onClick={() => deleteCategory(category.id)}
                                            className="ml-4 text-sm text-red-600 hover:text-red-700"
                                        >
                                            Delete
                                        </button>
                                    </div>
                                </div>
                            ))
                        )}
                    </div>
                </div>
            </div>
        </SellerLayout>
    );
}

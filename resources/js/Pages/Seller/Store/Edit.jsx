import { Head, useForm } from '@inertiajs/react';
import { useState } from 'react';
import SellerLayout from '@/Layouts/SellerLayout';
import Alert from '@/Components/Alert';

export default function EditStore({ auth, seller }) {
    const { data, setData, post, processing, errors } = useForm({
        store_name: seller.store_name || '',
        store_description: seller.store_description || '',
        store_logo: null,
        _method: 'PATCH',
    });

    const [previewLogo, setPreviewLogo] = useState(
        seller.store_logo ? `/storage/${seller.store_logo}` : null
    );
    const [alert, setAlert] = useState(null);

    const handleLogoChange = (e) => {
        const file = e.target.files[0];
        if (!file) return;

        const maxSize = 2 * 1024 * 1024; // 2MB
        if (file.size > maxSize) {
            setAlert({
                type: 'error',
                message: 'Logo must be less than 2MB.'
            });
            e.target.value = '';
            return;
        }

        setData('store_logo', file);
        setPreviewLogo(URL.createObjectURL(file));
    };

    const removeLogo = () => {
        setData('store_logo', null);
        setPreviewLogo(seller.store_logo ? `/storage/${seller.store_logo}` : null);
    };

    const submit = (e) => {
        e.preventDefault();

        post(route('seller.store.update'), {
            forceFormData: true,
            preserveScroll: true,
            onSuccess: () => {
                setAlert({
                    type: 'success',
                    message: 'Store updated successfully! ✅'
                });
            },
            onError: () => {
                setAlert({
                    type: 'error',
                    message: 'Failed to update store. Please check the form.'
                });
            },
        });
    };

    return (
        <SellerLayout user={auth.user}>
            <Head title="Edit Store" />

            {alert && (
                <Alert
                    type={alert.type}
                    message={alert.message}
                    onClose={() => setAlert(null)}
                />
            )}

            <div className="min-h-screen bg-white">
                <div className="mx-auto max-w-3xl px-6 py-12">
                    <div className="border-b border-gray-100 pb-8">
                        <h1 className="text-3xl font-medium text-gray-900">Edit Store</h1>
                        <p className="mt-2 text-sm text-gray-600">Update your store information and branding</p>
                    </div>

                    <form onSubmit={submit} className="mt-8 space-y-8">
                        <div className="space-y-6">
                            {/* Store Name */}
                            <div>
                                <label className="block text-sm font-medium text-gray-900">
                                    Store Name <span className="text-red-600">*</span>
                                </label>
                                <input
                                    type="text"
                                    value={data.store_name}
                                    onChange={(e) => setData('store_name', e.target.value)}
                                    className="mt-2 block w-full border border-gray-200 px-3 py-2 text-sm text-gray-900 focus:border-gray-400 focus:outline-none"
                                    required
                                />
                                {errors.store_name && <p className="mt-1 text-sm text-red-600">{errors.store_name}</p>}
                            </div>

                            {/* Store Description */}
                            <div>
                                <label className="block text-sm font-medium text-gray-900">
                                    Store Description
                                </label>
                                <textarea
                                    value={data.store_description || ''}
                                    onChange={(e) => setData('store_description', e.target.value)}
                                    rows={4}
                                    className="mt-2 block w-full border border-gray-200 px-3 py-2 text-sm text-gray-900 focus:border-gray-400 focus:outline-none"
                                    placeholder="Tell customers about your store..."
                                />
                                {errors.store_description && <p className="mt-1 text-sm text-red-600">{errors.store_description}</p>}
                            </div>

                            {/* Store Logo */}
                            <div>
                                <label className="block text-sm font-medium text-gray-900">
                                    Store Logo
                                </label>
                                <p className="mt-1 text-xs text-gray-500">
                                    Max 2MB. Supported formats: JPEG, PNG, JPG, WEBP
                                </p>

                                {previewLogo && (
                                    <div className="mt-4">
                                        <div className="relative inline-block">
                                            <img
                                                src={previewLogo}
                                                alt="Store Logo"
                                                className="h-32 w-32 border border-gray-200 object-cover"
                                            />
                                            {data.store_logo && (
                                                <button
                                                    type="button"
                                                    onClick={removeLogo}
                                                    className="absolute right-0 top-0 bg-red-600 p-1 text-xs text-white hover:bg-red-700"
                                                >
                                                    Remove
                                                </button>
                                            )}
                                        </div>
                                    </div>
                                )}

                                <input
                                    type="file"
                                    accept="image/*"
                                    onChange={handleLogoChange}
                                    className="mt-4 block w-full text-sm text-gray-600 file:mr-4 file:border-0 file:bg-gray-900 file:px-4 file:py-2 file:text-sm file:font-medium file:text-white hover:file:bg-gray-800"
                                />
                                {errors.store_logo && <p className="mt-1 text-sm text-red-600">{errors.store_logo}</p>}
                            </div>

                            {/* Store Status */}
                            <div>
                                <label className="block text-sm font-medium text-gray-900">
                                    Store Status
                                </label>
                                <div className="mt-2 border border-gray-200 px-3 py-2">
                                    <span className={`text-sm ${
                                        seller.status === 'active' ? 'text-green-600' : 
                                        seller.status === 'pending' ? 'text-yellow-600' : 
                                        'text-red-600'
                                    }`}>
                                        {seller.status.charAt(0).toUpperCase() + seller.status.slice(1)}
                                    </span>
                                </div>
                                <p className="mt-1 text-xs text-gray-500">
                                    {seller.status === 'pending' && 'Your store is pending approval.'}
                                    {seller.status === 'active' && 'Your store is active and visible to customers.'}
                                    {seller.status === 'suspended' && 'Your store has been suspended. Contact support.'}
                                </p>
                            </div>
                        </div>

                        <div className="flex items-center justify-between border-t border-gray-100 pt-8">
                            <a
                                href={route('seller.dashboard')}
                                className="text-sm text-gray-600 hover:text-gray-900"
                            >
                                Cancel
                            </a>
                            <button
                                type="submit"
                                disabled={processing}
                                className="px-6 py-2 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 disabled:opacity-50 transition-colors"
                            >
                                {processing ? 'Updating...' : 'Update Store'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </SellerLayout>
    );
}

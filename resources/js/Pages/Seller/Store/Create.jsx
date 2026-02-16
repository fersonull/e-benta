import { Head, Link, useForm } from '@inertiajs/react';
import InputError from '@/Components/InputError';

export default function Create() {
    const { data, setData, post, processing, errors } = useForm({
        store_name: '',
        store_description: '',
        store_logo: null,
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('seller.store.store'));
    };

    return (
        <>
            <Head title="Create Store" />

            <div className="min-h-screen bg-white">
                {/* Header */}
                <nav className="border-b border-gray-100">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="flex h-16 items-center justify-between">
                            <Link href="/" className="text-xl font-medium text-gray-900 tracking-tight">
                                e-benta
                            </Link>
                        </div>
                    </div>
                </nav>

                <div className="mx-auto max-w-2xl px-6 py-12 lg:px-8">
                    {/* Page Header */}
                    <div className="border-b border-gray-100 pb-8">
                        <h1 className="text-3xl font-medium text-gray-900">Create your store</h1>
                        <p className="mt-2 text-sm text-gray-600">
                            Set up your seller profile to start listing products
                        </p>
                    </div>

                    {/* Form */}
                    <form onSubmit={submit} className="mt-8 space-y-8">
                        <div>
                            <label htmlFor="store_name" className="block text-sm font-medium text-gray-900 mb-2">
                                Store Name
                            </label>
                            <input
                                id="store_name"
                                type="text"
                                value={data.store_name}
                                onChange={(e) => setData('store_name', e.target.value)}
                                className="w-full px-3 py-2 text-sm border border-gray-200 focus:outline-none focus:border-gray-400 transition-colors"
                                required
                                autoFocus
                            />
                            <InputError message={errors.store_name} className="mt-1" />
                        </div>

                        <div>
                            <label htmlFor="store_description" className="block text-sm font-medium text-gray-900 mb-2">
                                Store Description
                            </label>
                            <textarea
                                id="store_description"
                                value={data.store_description}
                                onChange={(e) => setData('store_description', e.target.value)}
                                rows={4}
                                className="w-full px-3 py-2 text-sm border border-gray-200 focus:outline-none focus:border-gray-400 transition-colors resize-none"
                            />
                            <InputError message={errors.store_description} className="mt-1" />
                        </div>

                        <div>
                            <label htmlFor="store_logo" className="block text-sm font-medium text-gray-900 mb-2">
                                Store Logo
                            </label>
                            <input
                                id="store_logo"
                                type="file"
                                onChange={(e) => setData('store_logo', e.target.files[0])}
                                className="w-full text-sm text-gray-600 file:mr-4 file:py-2 file:px-4 file:border-0 file:text-sm file:font-medium file:bg-gray-900 file:text-white hover:file:bg-gray-800"
                                accept="image/*"
                            />
                            <InputError message={errors.store_logo} className="mt-1" />
                        </div>

                        <div className="border-t border-gray-100 pt-8">
                            <button
                                type="submit"
                                disabled={processing}
                                className="w-full py-2.5 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 transition-colors disabled:opacity-50"
                            >
                                {processing ? 'Creating...' : 'Create Store'}
                            </button>
                        </div>
                    </form>
                </div>
            </div>
        </>
    );
}

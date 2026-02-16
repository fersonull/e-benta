import { Head, useForm } from '@inertiajs/react';
import AuthenticatedLayout from '@/Layouts/AuthenticatedLayout';
import InputError from '@/Components/InputError';
import InputLabel from '@/Components/InputLabel';
import PrimaryButton from '@/Components/PrimaryButton';
import TextInput from '@/Components/TextInput';

export default function Create({ auth }) {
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
        <AuthenticatedLayout user={auth.user}>
            <Head title="Create Store" />

            <div className="py-12">
                <div className="mx-auto max-w-2xl sm:px-6 lg:px-8">
                    <div className="overflow-hidden bg-white shadow-sm sm:rounded-lg">
                        <div className="p-6">
                            <h2 className="mb-6 text-2xl font-semibold text-gray-900">
                                Create Your Store
                            </h2>

                            <form onSubmit={submit} className="space-y-6">
                                <div>
                                    <InputLabel htmlFor="store_name" value="Store Name" />
                                    <TextInput
                                        id="store_name"
                                        type="text"
                                        className="mt-1 block w-full"
                                        value={data.store_name}
                                        onChange={(e) => setData('store_name', e.target.value)}
                                        required
                                    />
                                    <InputError message={errors.store_name} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="store_description" value="Store Description" />
                                    <textarea
                                        id="store_description"
                                        className="mt-1 block w-full rounded-md border-gray-300 shadow-sm focus:border-indigo-500 focus:ring-indigo-500"
                                        rows="4"
                                        value={data.store_description}
                                        onChange={(e) => setData('store_description', e.target.value)}
                                    />
                                    <InputError message={errors.store_description} className="mt-2" />
                                </div>

                                <div>
                                    <InputLabel htmlFor="store_logo" value="Store Logo" />
                                    <input
                                        id="store_logo"
                                        type="file"
                                        className="mt-1 block w-full"
                                        accept="image/*"
                                        onChange={(e) => setData('store_logo', e.target.files[0])}
                                    />
                                    <InputError message={errors.store_logo} className="mt-2" />
                                </div>

                                <div className="flex items-center justify-end">
                                    <PrimaryButton disabled={processing}>
                                        Create Store
                                    </PrimaryButton>
                                </div>
                            </form>
                        </div>
                    </div>
                </div>
            </div>
        </AuthenticatedLayout>
    );
}

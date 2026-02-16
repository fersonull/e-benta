import InputError from '@/Components/InputError';
import { Head, useForm } from '@inertiajs/react';

export default function ConfirmPassword() {
    const { data, setData, post, processing, errors, reset } = useForm({
        password: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('password.confirm'), {
            onFinish: () => reset('password'),
        });
    };

    return (
        <>
            <Head title="Confirm Password" />

            <div className="min-h-screen flex items-center justify-center bg-white px-6">
                <div className="w-full max-w-sm">
                    {/* Logo */}
                    <div className="text-center">
                        <span className="text-2xl font-medium text-gray-900 tracking-tight">e-benta</span>
                    </div>

                    {/* Title */}
                    <h1 className="mt-12 text-2xl font-medium text-gray-900 text-center">
                        Confirm password
                    </h1>
                    <p className="mt-3 text-sm text-gray-600 text-center">
                        Please confirm your password before continuing
                    </p>

                    {/* Form */}
                    <form onSubmit={submit} className="mt-8 space-y-6">
                        <div>
                            <label htmlFor="password" className="block text-sm font-medium text-gray-900 mb-2">
                                Password
                            </label>
                            <input
                                id="password"
                                type="password"
                                name="password"
                                value={data.password}
                                onChange={(e) => setData('password', e.target.value)}
                                className="w-full px-3 py-2 text-sm border border-gray-200 focus:outline-none focus:border-gray-400 transition-colors"
                                autoFocus
                                required
                            />
                            <InputError message={errors.password} className="mt-1" />
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full py-2.5 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 transition-colors disabled:opacity-50"
                        >
                            {processing ? 'Confirming...' : 'Confirm'}
                        </button>
                    </form>
                </div>
            </div>
        </>
    );
}

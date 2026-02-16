import InputError from '@/Components/InputError';
import { Head, Link, useForm } from '@inertiajs/react';

export default function ForgotPassword({ status }) {
    const { data, setData, post, processing, errors } = useForm({
        email: '',
    });

    const submit = (e) => {
        e.preventDefault();
        post(route('password.email'));
    };

    return (
        <>
            <Head title="Forgot Password" />

            <div className="min-h-screen flex items-center justify-center bg-white px-6">
                <div className="w-full max-w-sm">
                    {/* Logo */}
                    <Link href="/" className="block text-center">
                        <span className="text-2xl font-medium text-gray-900 tracking-tight">e-benta</span>
                    </Link>

                    {/* Title */}
                    <h1 className="mt-12 text-2xl font-medium text-gray-900 text-center">
                        Reset your password
                    </h1>
                    <p className="mt-3 text-sm text-gray-600 text-center">
                        Enter your email and we'll send you a reset link
                    </p>

                    {status && (
                        <div className="mt-6 p-3 text-sm text-gray-600 bg-gray-50 border border-gray-100">
                            {status}
                        </div>
                    )}

                    {/* Form */}
                    <form onSubmit={submit} className="mt-8 space-y-6">
                        <div>
                            <label htmlFor="email" className="block text-sm font-medium text-gray-900 mb-2">
                                Email
                            </label>
                            <input
                                id="email"
                                type="email"
                                name="email"
                                value={data.email}
                                onChange={(e) => setData('email', e.target.value)}
                                className="w-full px-3 py-2 text-sm border border-gray-200 focus:outline-none focus:border-gray-400 transition-colors"
                                autoFocus
                                required
                            />
                            <InputError message={errors.email} className="mt-1" />
                        </div>

                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full py-2.5 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 transition-colors disabled:opacity-50"
                        >
                            {processing ? 'Sending...' : 'Send Reset Link'}
                        </button>
                    </form>

                    <p className="mt-8 text-center text-sm text-gray-600">
                        <Link href={route('login')} className="text-gray-900 font-medium hover:underline">
                            Back to sign in
                        </Link>
                    </p>
                </div>
            </div>
        </>
    );
}

import { Head, Link, useForm } from '@inertiajs/react';

export default function VerifyEmail({ status }) {
    const { post, processing } = useForm({});

    const submit = (e) => {
        e.preventDefault();
        post(route('verification.send'));
    };

    return (
        <>
            <Head title="Email Verification" />

            <div className="min-h-screen flex items-center justify-center bg-white px-6">
                <div className="w-full max-w-sm">
                    {/* Logo */}
                    <div className="text-center">
                        <span className="text-2xl font-medium text-gray-900 tracking-tight">e-benta</span>
                    </div>

                    {/* Title */}
                    <h1 className="mt-12 text-2xl font-medium text-gray-900 text-center">
                        Verify your email
                    </h1>
                    <p className="mt-3 text-sm text-gray-600 text-center">
                        We sent a verification link to your email address. Please click the link to verify your account.
                    </p>

                    {status === 'verification-link-sent' && (
                        <div className="mt-6 p-3 text-sm text-gray-600 bg-gray-50 border border-gray-100">
                            A new verification link has been sent to your email address.
                        </div>
                    )}

                    <form onSubmit={submit} className="mt-8 space-y-4">
                        <button
                            type="submit"
                            disabled={processing}
                            className="w-full py-2.5 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 transition-colors disabled:opacity-50"
                        >
                            {processing ? 'Sending...' : 'Resend Verification Email'}
                        </button>

                        <Link
                            href={route('logout')}
                            method="post"
                            as="button"
                            className="block w-full text-center text-sm text-gray-600 hover:text-gray-900"
                        >
                            Sign out
                        </Link>
                    </form>
                </div>
            </div>
        </>
    );
}

import { Head, Link } from '@inertiajs/react';
import DeleteUserForm from './Partials/DeleteUserForm';
import UpdatePasswordForm from './Partials/UpdatePasswordForm';
import UpdateProfileInformationForm from './Partials/UpdateProfileInformationForm';

export default function Edit({ mustVerifyEmail, status, auth }) {
    return (
        <>
            <Head title="Profile" />

            <div className="min-h-screen bg-white">
                {/* Header */}
                <nav className="border-b border-gray-100">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="flex h-16 items-center justify-between">
                            <Link href="/" className="text-xl font-medium text-gray-900 tracking-tight">
                                e-benta
                            </Link>

                            <div className="flex items-center gap-8">
                                <Link href={auth.user.role === 'seller' ? '/seller/dashboard' : '/products'} className="text-sm text-gray-600 hover:text-gray-900 transition-colors">
                                    {auth.user.role === 'seller' ? 'Dashboard' : 'Products'}
                                </Link>
                                <Link href="/profile" className="text-sm text-gray-900 font-medium">
                                    Account
                                </Link>
                            </div>
                        </div>
                    </div>
                </nav>

                <div className="mx-auto max-w-4xl px-6 py-12 lg:px-8">
                    {/* Page Header */}
                    <div className="border-b border-gray-100 pb-8">
                        <h1 className="text-3xl font-medium text-gray-900">Account Settings</h1>
                        <p className="mt-2 text-sm text-gray-600">
                            Manage your profile and account preferences
                        </p>
                    </div>

                    <div className="mt-8 space-y-8">
                        {/* Profile Information */}
                        <div className="border border-gray-100 p-8">
                            <UpdateProfileInformationForm
                                mustVerifyEmail={mustVerifyEmail}
                                status={status}
                            />
                        </div>

                        {/* Update Password */}
                        <div className="border border-gray-100 p-8">
                            <UpdatePasswordForm />
                        </div>

                        {/* Delete Account */}
                        <div className="border border-gray-100 p-8">
                            <DeleteUserForm />
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

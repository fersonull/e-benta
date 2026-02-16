import { Link, usePage } from '@inertiajs/react';
import { useState, useEffect } from 'react';
import Alert from '@/Components/Alert';

export default function SellerLayout({ user, children }) {
    const [showDropdown, setShowDropdown] = useState(false);
    const [alert, setAlert] = useState(null);
    const { flash } = usePage().props;

    useEffect(() => {
        if (flash?.success) {
            setAlert({ type: 'success', message: flash.success });
        } else if (flash?.error) {
            setAlert({ type: 'error', message: flash.error });
        } else if (flash?.warning) {
            setAlert({ type: 'warning', message: flash.warning });
        } else if (flash?.info) {
            setAlert({ type: 'info', message: flash.info });
        }
    }, [flash]);

    return (
        <div className="min-h-screen bg-white">
            {/* Toast Notification */}
            {alert && (
                <Alert
                    type={alert.type}
                    message={alert.message}
                    onClose={() => setAlert(null)}
                />
            )}
            {/* Navbar */}
            <nav className="border-b border-gray-200">
                <div className="mx-auto max-w-7xl px-4">
                    <div className="flex h-16 items-center justify-between">
                        {/* Logo - Left */}
                        <Link
                            href="/"
                            className="text-xl font-bold tracking-tighter text-gray-900"
                        >
                            e-benta
                        </Link>

                        {/* Navigation Links - Center */}
                        <div className="hidden items-center gap-8 md:flex">
                            <Link
                                href={route("seller.dashboard")}
                                className="text-sm text-gray-600 hover:text-gray-900"
                            >
                                Dashboard
                            </Link>
                            <Link
                                href={route("seller.products.index")}
                                className="text-sm text-gray-600 hover:text-gray-900"
                            >
                                Products
                            </Link>
                            <Link
                                href={route("seller.categories.index")}
                                className="text-sm text-gray-600 hover:text-gray-900"
                            >
                                Categories
                            </Link>
                            <Link
                                href={route("seller.orders.index")}
                                className="text-sm text-gray-600 hover:text-gray-900"
                            >
                                Orders
                            </Link>
                        </div>

                        {/* Account Dropdown - Right */}
                        <div className="relative">
                            <button
                                onClick={() => setShowDropdown(!showDropdown)}
                                className="flex items-center gap-2 text-sm text-gray-900 hover:text-gray-600"
                            >
                                <span>{user.name}</span>
                                <svg
                                    className={`h-4 w-4 transition-transform ${showDropdown ? 'rotate-180' : ''}`}
                                    fill="none"
                                    stroke="currentColor"
                                    viewBox="0 0 24 24"
                                >
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                                </svg>
                            </button>

                            {/* Dropdown Menu */}
                            {showDropdown && (
                                <div className="absolute right-0 mt-2 w-48 border border-gray-200 bg-white shadow-sm">
                                    <Link
                                        href={route("profile.edit")}
                                        className="block border-b border-gray-100 px-4 py-3 text-sm text-gray-900 hover:bg-gray-50"
                                    >
                                        Account Settings
                                    </Link>
                                    <Link
                                        href={route("seller.store.create")}
                                        className="block border-b border-gray-100 px-4 py-3 text-sm text-gray-900 hover:bg-gray-50"
                                    >
                                        Store Settings
                                    </Link>
                                    <Link
                                        href={route("logout")}
                                        method="post"
                                        as="button"
                                        className="block w-full px-4 py-3 text-left text-sm text-gray-900 hover:bg-gray-50"
                                    >
                                        Logout
                                    </Link>
                                </div>
                            )}
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main>{children}</main>
        </div>
    );
}

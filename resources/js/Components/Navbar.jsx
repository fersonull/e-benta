import { Link } from '@inertiajs/react';

export default function Navbar({ auth }) {
    return (
        <nav className="border-b border-gray-100">
            <div className="mx-auto max-w-7xl px-6 lg:px-8">
                <div className="flex h-16 items-center justify-between">
                    <Link href="/" className="text-xl font-medium text-gray-900 tracking-tight">
                        e-benta
                    </Link>

                    <div className="flex items-center gap-8">
                        <Link
                            href="/products"
                            className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                        >
                            Products
                        </Link>
                        
                        {auth.user ? (
                            <>
                                <Link
                                    href={auth.user.role === 'seller' ? '/seller/dashboard' : '/cart'}
                                    className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                                >
                                    {auth.user.role === 'seller' ? 'Dashboard' : 'Cart'}
                                </Link>
                                <Link
                                    href="/profile"
                                    className="text-sm text-gray-900 font-medium"
                                >
                                    {auth.user.name}
                                </Link>
                            </>
                        ) : (
                            <>
                                <Link
                                    href="/login"
                                    className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                                >
                                    Sign in
                                </Link>
                                <Link
                                    href="/register"
                                    className="px-4 py-2 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 transition-colors"
                                >
                                    Get Started
                                </Link>
                            </>
                        )}
                    </div>
                </div>
            </div>
        </nav>
    );
}

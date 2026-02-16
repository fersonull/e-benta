import { Link } from "@inertiajs/react";

export default function SellerLayout({ user, children }) {
    return (
        <div className="min-h-screen bg-white">
            {/* Navbar */}
            <nav className="border-b border-gray-200">
                <div className="mx-auto max-w-7xl px-4">
                    <div className="flex h-16 items-center justify-between">
                        {/* Logo */}
                        <Link
                            href="/"
                            className="text-xl  tracking-tighter text-gray-900 font-bold"
                        >
                            e-benta
                        </Link>

                        {/* Navigation Links */}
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
                            <Link
                                href={route("profile.edit")}
                                className="text-sm text-gray-600 hover:text-gray-900"
                            >
                                Settings
                            </Link>
                        </div>

                        {/* User Menu */}
                        <div className="flex items-center gap-4">
                            <span className="text-sm text-gray-600">
                                {user.name}
                            </span>
                            <Link
                                href={route("logout")}
                                method="post"
                                as="button"
                                className="text-sm text-gray-600 hover:text-gray-900"
                            >
                                Logout
                            </Link>
                        </div>
                    </div>
                </div>
            </nav>

            {/* Main Content */}
            <main>{children}</main>
        </div>
    );
}

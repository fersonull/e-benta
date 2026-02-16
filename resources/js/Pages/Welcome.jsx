import { Head, Link } from "@inertiajs/react";
import Navbar from "@/Components/Navbar";
import Footer from "@/Components/Footer";

export default function Welcome({ auth }) {
    return (
        <>
            <Head title="Welcome to e-benta" />

            <div className="min-h-screen bg-white">
                {/* Navigation */}
                <nav className="border-b border-gray-100">
                    <div className="mx-auto max-w-7xl px-6 lg:px-8">
                        <div className="flex h-16 items-center justify-between">
                            <Link
                                href="/"
                                className="text-xl font-medium text-gray-900 tracking-tight"
                            >
                                e-benta
                            </Link>

                            <div className="flex items-center gap-8">
                                <Link
                                    href={
                                        auth?.user
                                            ? auth.user.role === "seller"
                                                ? "/seller/products"
                                                : "/products"
                                            : "/products"
                                    }
                                    className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                                >
                                    Products
                                </Link>

                                {auth.user ? (
                                    <>
                                        <Link
                                            href={
                                                auth.user.role === "seller"
                                                    ? "/seller/dashboard"
                                                    : "/cart"
                                            }
                                            className="text-sm text-gray-600 hover:text-gray-900 transition-colors"
                                        >
                                            {auth.user.role === "seller"
                                                ? "Dashboard"
                                                : "Cart"}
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

                {/* Hero Section */}
                <div className="mx-auto max-w-7xl px-6 lg:px-8">
                    <div className="py-24 sm:py-32">
                        <div className="mx-auto max-w-2xl text-center">
                            <h1 className="text-5xl font-medium tracking-tight text-gray-900 sm:text-6xl">
                                Premium marketplace for modern commerce
                            </h1>
                            <p className="mt-6 text-lg leading-8 text-gray-600">
                                Connect with trusted sellers and discover unique
                                products. Built for those who appreciate quality
                                and simplicity.
                            </p>
                            <div className="mt-10 flex items-center justify-center gap-4">
                                <Link
                                    href="/products"
                                    className="px-6 py-3 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 transition-colors"
                                >
                                    Explore Products
                                </Link>
                                <Link
                                    href="/register"
                                    className="px-6 py-3 text-sm font-medium text-gray-900 border border-gray-200 hover:border-gray-300 transition-colors"
                                >
                                    Start Selling
                                </Link>
                            </div>
                        </div>
                    </div>

                    {/* Stats */}
                    <div className="border-y border-gray-100 py-16">
                        <div className="grid grid-cols-3 gap-8 text-center">
                            <div>
                                <div className="text-3xl font-medium text-gray-900">
                                    10,000+
                                </div>
                                <div className="mt-2 text-sm text-gray-600">
                                    Active Products
                                </div>
                            </div>
                            <div>
                                <div className="text-3xl font-medium text-gray-900">
                                    5,000+
                                </div>
                                <div className="mt-2 text-sm text-gray-600">
                                    Trusted Sellers
                                </div>
                            </div>
                            <div>
                                <div className="text-3xl font-medium text-gray-900">
                                    50,000+
                                </div>
                                <div className="mt-2 text-sm text-gray-600">
                                    Happy Customers
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Features */}
                    <div className="py-24">
                        <div className="grid gap-16 md:grid-cols-3">
                            <div>
                                <div className="text-base font-medium text-gray-900">
                                    For Buyers
                                </div>
                                <p className="mt-4 text-sm leading-6 text-gray-600">
                                    Curated products from verified sellers.
                                    Simple checkout, secure payments, and
                                    reliable delivery.
                                </p>
                            </div>
                            <div>
                                <div className="text-base font-medium text-gray-900">
                                    For Sellers
                                </div>
                                <p className="mt-4 text-sm leading-6 text-gray-600">
                                    Professional tools to manage your store.
                                    Real-time analytics and streamlined order
                                    processing.
                                </p>
                            </div>
                            <div>
                                <div className="text-base font-medium text-gray-900">
                                    Secure Platform
                                </div>
                                <p className="mt-4 text-sm leading-6 text-gray-600">
                                    Enterprise-grade security. Protected
                                    transactions and verified accounts for peace
                                    of mind.
                                </p>
                            </div>
                        </div>
                    </div>

                    {/* CTA */}
                    <div className="border-t border-gray-100 py-24">
                        <div className="mx-auto max-w-2xl text-center">
                            <h2 className="text-3xl font-medium tracking-tight text-gray-900">
                                Ready to get started?
                            </h2>
                            <p className="mt-4 text-sm text-gray-600">
                                Join thousands of users who trust e-benta for
                                their online commerce needs.
                            </p>
                            <div className="mt-8">
                                <Link
                                    href="/register"
                                    className="inline-block px-6 py-3 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 transition-colors"
                                >
                                    Create Your Account
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <footer className="border-t border-gray-100">
                    <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
                        <div className="text-center text-sm text-gray-500">
                            <p>
                                © 2026 e-benta. Built with precision and care.
                            </p>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}

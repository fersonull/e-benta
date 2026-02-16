import { Link } from '@inertiajs/react';

export default function Footer() {
    return (
        <footer className="border-t border-gray-100">
            <div className="mx-auto max-w-7xl px-6 py-12 lg:px-8">
                <div className="grid gap-8 md:grid-cols-4">
                    {/* Brand */}
                    <div>
                        <h3 className="text-base font-medium text-gray-900">
                            e-benta
                        </h3>
                        <p className="mt-4 text-sm text-gray-600">
                            Premium marketplace for modern commerce.
                        </p>
                    </div>

                    {/* Shop */}
                    <div>
                        <h4 className="text-sm font-medium text-gray-900 mb-4">
                            Shop
                        </h4>
                        <ul className="space-y-3 text-sm text-gray-600">
                            <li>
                                <Link href="/products" className="hover:text-gray-900 transition-colors">
                                    Browse Products
                                </Link>
                            </li>
                            <li>
                                <Link href="/categories" className="hover:text-gray-900 transition-colors">
                                    Categories
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Sell */}
                    <div>
                        <h4 className="text-sm font-medium text-gray-900 mb-4">
                            Sell
                        </h4>
                        <ul className="space-y-3 text-sm text-gray-600">
                            <li>
                                <Link href="/register" className="hover:text-gray-900 transition-colors">
                                    Start Selling
                                </Link>
                            </li>
                            <li>
                                <Link href="/seller/dashboard" className="hover:text-gray-900 transition-colors">
                                    Seller Dashboard
                                </Link>
                            </li>
                        </ul>
                    </div>

                    {/* Support */}
                    <div>
                        <h4 className="text-sm font-medium text-gray-900 mb-4">
                            Support
                        </h4>
                        <ul className="space-y-3 text-sm text-gray-600">
                            <li>
                                <Link href="/help" className="hover:text-gray-900 transition-colors">
                                    Help Center
                                </Link>
                            </li>
                            <li>
                                <Link href="/contact" className="hover:text-gray-900 transition-colors">
                                    Contact Us
                                </Link>
                            </li>
                        </ul>
                    </div>
                </div>

                <div className="mt-12 border-t border-gray-100 pt-8">
                    <p className="text-center text-sm text-gray-500">
                        © {new Date().getFullYear()} e-benta. Built with precision and care.
                    </p>
                </div>
            </div>
        </footer>
    );
}

import { Head, Link } from '@inertiajs/react';

export default function Welcome({ auth }) {
    return (
        <>
            <Head title="e-benta - Your Premier Multi-Vendor Marketplace" />

            <div className="min-h-screen bg-white">
                {/* Premium Navigation */}
                <nav className="fixed top-0 z-50 w-full border-b border-gray-100 bg-white/80 backdrop-blur-lg">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="flex h-20 items-center justify-between">
                            <div className="flex items-center gap-12">
                                <Link href="/" className="flex items-center gap-2">
                                    <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-600 to-purple-600">
                                        <span className="text-xl font-bold text-white">E</span>
                                    </div>
                                    <span className="text-2xl font-bold text-gray-900">e-benta</span>
                                </Link>
                                <div className="hidden items-center gap-8 lg:flex">
                                    <Link href="/products" className="text-sm font-medium text-gray-700 transition hover:text-indigo-600">
                                        Products
                                    </Link>
                                    <Link href="/products" className="text-sm font-medium text-gray-700 transition hover:text-indigo-600">
                                        Categories
                                    </Link>
                                    <Link href="/products" className="text-sm font-medium text-gray-700 transition hover:text-indigo-600">
                                        Deals
                                    </Link>
                                </div>
                            </div>

                            <div className="flex items-center gap-4">
                                {auth.user ? (
                                    <>
                                        {auth.user.role === 'seller' ? (
                                            <Link
                                                href="/seller/dashboard"
                                                className="rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:shadow-xl hover:shadow-indigo-500/40"
                                            >
                                                Dashboard
                                            </Link>
                                        ) : (
                                            <>
                                                <Link href="/cart" className="text-sm font-medium text-gray-700 transition hover:text-indigo-600">
                                                    Cart
                                                </Link>
                                                <Link
                                                    href="/orders"
                                                    className="rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:shadow-xl hover:shadow-indigo-500/40"
                                                >
                                                    My Orders
                                                </Link>
                                            </>
                                        )}
                                    </>
                                ) : (
                                    <>
                                        <Link href="/login" className="text-sm font-medium text-gray-700 transition hover:text-indigo-600">
                                            Sign In
                                        </Link>
                                        <Link
                                            href="/register"
                                            className="rounded-xl bg-gradient-to-r from-indigo-600 to-purple-600 px-6 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-500/30 transition hover:shadow-xl hover:shadow-indigo-500/40"
                                        >
                                            Get Started
                                        </Link>
                                    </>
                                )}
                            </div>
                        </div>
                    </div>
                </nav>

                {/* Hero Section - Premium Design */}
                <div className="relative overflow-hidden pt-20">
                    {/* Background Gradients */}
                    <div className="absolute inset-0 -z-10">
                        <div className="absolute left-1/2 top-0 -translate-x-1/2 blur-3xl">
                            <div className="h-[600px] w-[600px] rounded-full bg-gradient-to-r from-indigo-200 via-purple-200 to-pink-200 opacity-30"></div>
                        </div>
                    </div>

                    <div className="mx-auto max-w-7xl px-4 pb-24 pt-16 sm:px-6 lg:px-8">
                        <div className="text-center">
                            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-indigo-200 bg-indigo-50 px-4 py-2 text-sm font-medium text-indigo-700">
                                <span className="relative flex h-2 w-2">
                                    <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-indigo-400 opacity-75"></span>
                                    <span className="relative inline-flex h-2 w-2 rounded-full bg-indigo-500"></span>
                                </span>
                                Now Live - Join 10,000+ Users
                            </div>
                            
                            <h1 className="mx-auto max-w-4xl text-6xl font-extrabold tracking-tight text-gray-900 sm:text-7xl lg:text-8xl">
                                The Future of
                                <span className="block bg-gradient-to-r from-indigo-600 via-purple-600 to-pink-600 bg-clip-text text-transparent">
                                    Online Shopping
                                </span>
                            </h1>
                            
                            <p className="mx-auto mt-8 max-w-2xl text-lg leading-relaxed text-gray-600 sm:text-xl">
                                Discover unique products from thousands of trusted sellers, or launch your own store and reach millions of customers worldwide.
                            </p>

                            <div className="mt-12 flex flex-col items-center justify-center gap-4 sm:flex-row">
                                <Link
                                    href="/products"
                                    className="group relative inline-flex items-center gap-2 overflow-hidden rounded-2xl bg-gradient-to-r from-indigo-600 to-purple-600 px-8 py-4 text-base font-semibold text-white shadow-2xl shadow-indigo-500/50 transition hover:shadow-indigo-500/60"
                                >
                                    <span>Explore Products</span>
                                    <svg className="h-5 w-5 transition group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                    </svg>
                                </Link>
                                
                                <Link
                                    href="/register"
                                    className="inline-flex items-center gap-2 rounded-2xl border-2 border-gray-300 bg-white px-8 py-4 text-base font-semibold text-gray-900 transition hover:border-indigo-600 hover:bg-gray-50"
                                >
                                    <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                    </svg>
                                    <span>Start Selling</span>
                                </Link>
                            </div>

                            {/* Trust Badges */}
                            <div className="mt-16 flex flex-wrap items-center justify-center gap-8 text-sm text-gray-500">
                                <div className="flex items-center gap-2">
                                    <svg className="h-5 w-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                    <span>Secure Checkout</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <svg className="h-5 w-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                    <span>Verified Sellers</span>
                                </div>
                                <div className="flex items-center gap-2">
                                    <svg className="h-5 w-5 text-green-500" fill="currentColor" viewBox="0 0 20 20">
                                        <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                                    </svg>
                                    <span>Fast Delivery</span>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Stats Section */}
                <div className="border-y border-gray-100 bg-gray-50/50 py-16">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="grid grid-cols-2 gap-8 lg:grid-cols-4">
                            <div className="text-center">
                                <div className="text-4xl font-bold text-gray-900">10K+</div>
                                <div className="mt-2 text-sm text-gray-600">Active Users</div>
                            </div>
                            <div className="text-center">
                                <div className="text-4xl font-bold text-gray-900">5K+</div>
                                <div className="mt-2 text-sm text-gray-600">Products Listed</div>
                            </div>
                            <div className="text-center">
                                <div className="text-4xl font-bold text-gray-900">1K+</div>
                                <div className="mt-2 text-sm text-gray-600">Verified Sellers</div>
                            </div>
                            <div className="text-center">
                                <div className="text-4xl font-bold text-gray-900">99%</div>
                                <div className="mt-2 text-sm text-gray-600">Satisfaction Rate</div>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Features Grid */}
                <div className="py-24">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="text-center">
                            <h2 className="text-4xl font-bold text-gray-900">Everything you need</h2>
                            <p className="mt-4 text-lg text-gray-600">Powerful features for buyers and sellers</p>
                        </div>

                        <div className="mt-16 grid gap-8 md:grid-cols-2 lg:grid-cols-3">
                            {[
                                {
                                    icon: (
                                        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0z" />
                                        </svg>
                                    ),
                                    title: 'Smart Search',
                                    description: 'Find exactly what you need with our advanced search and filtering system'
                                },
                                {
                                    icon: (
                                        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M3 10h18M7 15h1m4 0h1m-7 4h12a3 3 0 003-3V8a3 3 0 00-3-3H6a3 3 0 00-3 3v8a3 3 0 003 3z" />
                                        </svg>
                                    ),
                                    title: 'Secure Payments',
                                    description: 'Multiple payment options with bank-level security and encryption'
                                },
                                {
                                    icon: (
                                        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M13 10V3L4 14h7v7l9-11h-7z" />
                                        </svg>
                                    ),
                                    title: 'Lightning Fast',
                                    description: 'Optimized performance for seamless browsing and quick checkouts'
                                },
                                {
                                    icon: (
                                        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
                                        </svg>
                                    ),
                                    title: 'Verified Sellers',
                                    description: 'All sellers go through our rigorous verification process'
                                },
                                {
                                    icon: (
                                        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M16 11V7a4 4 0 00-8 0v4M5 9h14l1 12H4L5 9z" />
                                        </svg>
                                    ),
                                    title: 'Easy Shopping',
                                    description: 'Intuitive cart and checkout process for hassle-free purchases'
                                },
                                {
                                    icon: (
                                        <svg className="h-6 w-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                            <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 19v-6a2 2 0 00-2-2H5a2 2 0 00-2 2v6a2 2 0 002 2h2a2 2 0 002-2zm0 0V9a2 2 0 012-2h2a2 2 0 012 2v10m-6 0a2 2 0 002 2h2a2 2 0 002-2m0 0V5a2 2 0 012-2h2a2 2 0 012 2v14a2 2 0 01-2 2h-2a2 2 0 01-2-2z" />
                                        </svg>
                                    ),
                                    title: 'Analytics Dashboard',
                                    description: 'Track your sales, revenue, and customer insights in real-time'
                                },
                            ].map((feature, index) => (
                                <div
                                    key={index}
                                    className="group relative overflow-hidden rounded-2xl border border-gray-200 bg-white p-8 transition hover:border-indigo-200 hover:shadow-xl hover:shadow-indigo-100/50"
                                >
                                    <div className="mb-4 inline-flex h-12 w-12 items-center justify-center rounded-xl bg-gradient-to-br from-indigo-500 to-purple-600 text-white shadow-lg shadow-indigo-500/50">
                                        {feature.icon}
                                    </div>
                                    <h3 className="mb-3 text-xl font-semibold text-gray-900">{feature.title}</h3>
                                    <p className="text-gray-600">{feature.description}</p>
                                </div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* CTA Section */}
                <div className="relative overflow-hidden bg-gradient-to-br from-indigo-600 via-purple-600 to-pink-600 py-24">
                    <div className="absolute inset-0 -z-10 opacity-10">
                        <div className="absolute left-0 top-0 h-96 w-96 rounded-full bg-white blur-3xl"></div>
                        <div className="absolute bottom-0 right-0 h-96 w-96 rounded-full bg-white blur-3xl"></div>
                    </div>
                    
                    <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
                        <h2 className="text-4xl font-bold text-white sm:text-5xl">
                            Ready to get started?
                        </h2>
                        <p className="mt-6 text-xl text-indigo-100">
                            Join thousands of buyers and sellers on e-benta today
                        </p>
                        <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:justify-center">
                            <Link
                                href="/register"
                                className="inline-flex items-center justify-center gap-2 rounded-2xl bg-white px-8 py-4 text-base font-semibold text-indigo-600 shadow-2xl transition hover:bg-gray-50"
                            >
                                Create Free Account
                                <svg className="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 8l4 4m0 0l-4 4m4-4H3" />
                                </svg>
                            </Link>
                            <Link
                                href="/products"
                                className="inline-flex items-center justify-center gap-2 rounded-2xl border-2 border-white/20 bg-white/10 px-8 py-4 text-base font-semibold text-white backdrop-blur-sm transition hover:bg-white/20"
                            >
                                Browse Products
                            </Link>
                        </div>
                    </div>
                </div>

                {/* Footer */}
                <footer className="border-t border-gray-100 bg-white py-12">
                    <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
                        <div className="flex flex-col items-center justify-between gap-4 sm:flex-row">
                            <div className="flex items-center gap-2">
                                <div className="flex h-8 w-8 items-center justify-center rounded-lg bg-gradient-to-br from-indigo-600 to-purple-600">
                                    <span className="text-sm font-bold text-white">E</span>
                                </div>
                                <span className="text-lg font-bold text-gray-900">e-benta</span>
                            </div>
                            <p className="text-sm text-gray-500">
                                © 2026 e-benta. Built with Laravel, Inertia.js, React & Tailwind CSS
                            </p>
                            <div className="flex gap-6">
                                <a href="#" className="text-gray-400 transition hover:text-gray-600">
                                    <span className="sr-only">Twitter</span>
                                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path d="M8.29 20.251c7.547 0 11.675-6.253 11.675-11.675 0-.178 0-.355-.012-.53A8.348 8.348 0 0022 5.92a8.19 8.19 0 01-2.357.646 4.118 4.118 0 001.804-2.27 8.224 8.224 0 01-2.605.996 4.107 4.107 0 00-6.993 3.743 11.65 11.65 0 01-8.457-4.287 4.106 4.106 0 001.27 5.477A4.072 4.072 0 012.8 9.713v.052a4.105 4.105 0 003.292 4.022 4.095 4.095 0 01-1.853.07 4.108 4.108 0 003.834 2.85A8.233 8.233 0 012 18.407a11.616 11.616 0 006.29 1.84" />
                                    </svg>
                                </a>
                                <a href="#" className="text-gray-400 transition hover:text-gray-600">
                                    <span className="sr-only">GitHub</span>
                                    <svg className="h-5 w-5" fill="currentColor" viewBox="0 0 24 24">
                                        <path fillRule="evenodd" d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0112 6.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0022 12.017C22 6.484 17.522 2 12 2z" clipRule="evenodd" />
                                    </svg>
                                </a>
                            </div>
                        </div>
                    </div>
                </footer>
            </div>
        </>
    );
}

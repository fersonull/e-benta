import { Head, Link, useForm } from '@inertiajs/react';
import { useState } from 'react';
import Alert from '@/Components/Alert';

export default function Checkout({ cart, addresses }) {
    const [alert, setAlert] = useState(null);
    const [showAddressForm, setShowAddressForm] = useState(false);
    
    const { data, setData, post, processing } = useForm({
        shipping_address_id: '',
        payment_method: 'mock',
    });

    const addressForm = useForm({
        type: 'shipping',
        full_name: '',
        phone: '',
        address_line1: '',
        address_line2: '',
        city: '',
        state: '',
        postal_code: '',
        country: 'Philippines',
        is_default: false,
    });

    const submitAddress = (e) => {
        e.preventDefault();
        addressForm.post(route('buyer.addresses.store'), {
            preserveScroll: true,
            onSuccess: () => {
                addressForm.reset();
                setShowAddressForm(false);
                setAlert({ type: 'success', message: 'Address added successfully!' });
            },
        });
    };

    const submitOrder = (e) => {
        e.preventDefault();
        
        if (!data.shipping_address_id) {
            setAlert({ type: 'error', message: 'Please select a shipping address' });
            return;
        }

        post(route('buyer.checkout.store'), {
            onSuccess: () => {
                setAlert({ type: 'success', message: 'Order placed successfully!' });
            },
            onError: () => {
                setAlert({ type: 'error', message: 'Failed to place order. Please try again.' });
            },
        });
    };

    const subtotal = cart?.items?.reduce((sum, item) => sum + (item.price * item.quantity), 0) || 0;
    const shipping = 0;
    const total = subtotal + shipping;

    return (
        <>
            <Head title="Checkout" />

            {alert && (
                <Alert
                    type={alert.type}
                    message={alert.message}
                    onClose={() => setAlert(null)}
                />
            )}

            <div className="min-h-screen bg-white">
                <div className="mx-auto max-w-7xl px-6 py-12">
                    <h1 className="text-2xl font-medium text-gray-900">Checkout</h1>

                    <div className="mt-8 grid gap-8 lg:grid-cols-3">
                        <div className="lg:col-span-2 space-y-8">
                            {/* Shipping Address Section - keeping existing code */}
                            <div className="border border-gray-200 p-6">
                                <div className="flex items-center justify-between mb-4">
                                    <h2 className="text-base font-medium text-gray-900">Shipping Address</h2>
                                    <button
                                        type="button"
                                        onClick={() => setShowAddressForm(!showAddressForm)}
                                        className="text-sm text-gray-600 hover:text-gray-900"
                                    >
                                        {showAddressForm ? 'Cancel' : '+ Add New Address'}
                                    </button>
                                </div>

                                {showAddressForm && (
                                    <form onSubmit={submitAddress} className="mb-6 border-t border-gray-100 pt-4 space-y-4">
                                        <div className="grid grid-cols-2 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-900">Full Name *</label>
                                                <input
                                                    type="text"
                                                    value={addressForm.data.full_name}
                                                    onChange={(e) => addressForm.setData('full_name', e.target.value)}
                                                    className="mt-1 block w-full border border-gray-300 px-3 py-2 text-sm"
                                                    required
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-900">Phone *</label>
                                                <input
                                                    type="tel"
                                                    value={addressForm.data.phone}
                                                    onChange={(e) => addressForm.setData('phone', e.target.value)}
                                                    className="mt-1 block w-full border border-gray-300 px-3 py-2 text-sm"
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-900">Address Line 1 *</label>
                                            <input
                                                type="text"
                                                value={addressForm.data.address_line1}
                                                onChange={(e) => addressForm.setData('address_line1', e.target.value)}
                                                className="mt-1 block w-full border border-gray-300 px-3 py-2 text-sm"
                                                required
                                            />
                                        </div>
                                        <div>
                                            <label className="block text-sm font-medium text-gray-900">Address Line 2</label>
                                            <input
                                                type="text"
                                                value={addressForm.data.address_line2}
                                                onChange={(e) => addressForm.setData('address_line2', e.target.value)}
                                                className="mt-1 block w-full border border-gray-300 px-3 py-2 text-sm"
                                            />
                                        </div>
                                        <div className="grid grid-cols-3 gap-4">
                                            <div>
                                                <label className="block text-sm font-medium text-gray-900">City *</label>
                                                <input
                                                    type="text"
                                                    value={addressForm.data.city}
                                                    onChange={(e) => addressForm.setData('city', e.target.value)}
                                                    className="mt-1 block w-full border border-gray-300 px-3 py-2 text-sm"
                                                    required
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-900">State *</label>
                                                <input
                                                    type="text"
                                                    value={addressForm.data.state}
                                                    onChange={(e) => addressForm.setData('state', e.target.value)}
                                                    className="mt-1 block w-full border border-gray-300 px-3 py-2 text-sm"
                                                    required
                                                />
                                            </div>
                                            <div>
                                                <label className="block text-sm font-medium text-gray-900">Postal Code *</label>
                                                <input
                                                    type="text"
                                                    value={addressForm.data.postal_code}
                                                    onChange={(e) => addressForm.setData('postal_code', e.target.value)}
                                                    className="mt-1 block w-full border border-gray-300 px-3 py-2 text-sm"
                                                    required
                                                />
                                            </div>
                                        </div>
                                        <button
                                            type="submit"
                                            disabled={addressForm.processing}
                                            className="px-6 py-2 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 disabled:opacity-50"
                                        >
                                            {addressForm.processing ? 'Saving...' : 'Save Address'}
                                        </button>
                                    </form>
                                )}

                                <div className="space-y-3">
                                    {addresses && addresses.length > 0 ? (
                                        addresses.map((address) => (
                                            <label
                                                key={address.id}
                                                className="flex items-start p-4 border border-gray-200 cursor-pointer hover:border-gray-400"
                                            >
                                                <input
                                                    type="radio"
                                                    name="shipping_address"
                                                    value={address.id}
                                                    checked={data.shipping_address_id === address.id.toString()}
                                                    onChange={(e) => setData('shipping_address_id', e.target.value)}
                                                    className="mt-1 mr-3"
                                                />
                                                <div className="flex-1">
                                                    <div className="font-medium text-gray-900">{address.full_name}</div>
                                                    <div className="text-sm text-gray-600">{address.phone}</div>
                                                    <div className="text-sm text-gray-600">
                                                        {address.address_line1}
                                                        {address.address_line2 && `, ${address.address_line2}`}
                                                    </div>
                                                    <div className="text-sm text-gray-600">
                                                        {address.city}, {address.state} {address.postal_code}
                                                    </div>
                                                </div>
                                            </label>
                                        ))
                                    ) : (
                                        <p className="text-sm text-gray-600">No saved addresses. Please add a new address.</p>
                                    )}
                                </div>
                            </div>

                            {/* Payment Method */}
                            <div className="border border-gray-200 p-6">
                                <h2 className="text-base font-medium text-gray-900 mb-4">Payment Method</h2>
                                <div className="space-y-3">
                                    <label className="flex items-center p-4 border border-gray-200 cursor-pointer hover:border-gray-400">
                                        <input
                                            type="radio"
                                            name="payment_method"
                                            value="card"
                                            checked={data.payment_method === 'card'}
                                            onChange={(e) => setData('payment_method', e.target.value)}
                                            className="mr-3"
                                        />
                                        <div className="flex-1">
                                            <div className="font-medium text-gray-900">Credit / Debit Card</div>
                                            <div className="text-sm text-gray-600">Visa, Mastercard, AmEx</div>
                                        </div>
                                    </label>

                                    <label className="flex items-center p-4 border border-gray-200 cursor-pointer hover:border-gray-400">
                                        <input
                                            type="radio"
                                            name="payment_method"
                                            value="paypal"
                                            checked={data.payment_method === 'paypal'}
                                            onChange={(e) => setData('payment_method', e.target.value)}
                                            className="mr-3"
                                        />
                                        <div className="flex-1">
                                            <div className="font-medium text-gray-900">PayPal</div>
                                            <div className="text-sm text-gray-600">Pay with your PayPal account</div>
                                        </div>
                                    </label>

                                    <label className="flex items-center p-4 border border-gray-200 cursor-pointer hover:border-gray-400">
                                        <input
                                            type="radio"
                                            name="payment_method"
                                            value="gcash"
                                            checked={data.payment_method === 'gcash'}
                                            onChange={(e) => setData('payment_method', e.target.value)}
                                            className="mr-3"
                                        />
                                        <div className="flex-1">
                                            <div className="font-medium text-gray-900">GCash</div>
                                            <div className="text-sm text-gray-600">Pay using GCash wallet</div>
                                        </div>
                                    </label>

                                    <label className="flex items-center p-4 border border-gray-200 cursor-pointer hover:border-gray-400">
                                        <input
                                            type="radio"
                                            name="payment_method"
                                            value="cod"
                                            checked={data.payment_method === 'cod'}
                                            onChange={(e) => setData('payment_method', e.target.value)}
                                            className="mr-3"
                                        />
                                        <div className="flex-1">
                                            <div className="font-medium text-gray-900">Cash on Delivery</div>
                                            <div className="text-sm text-gray-600">Pay when you receive your order</div>
                                        </div>
                                    </label>

                                    <label className="flex items-center p-4 border border-gray-200 cursor-pointer hover:border-gray-400 bg-gray-50">
                                        <input
                                            type="radio"
                                            name="payment_method"
                                            value="mock"
                                            checked={data.payment_method === 'mock'}
                                            onChange={(e) => setData('payment_method', e.target.value)}
                                            className="mr-3"
                                        />
                                        <div className="flex-1">
                                            <div className="font-medium text-gray-900">Mock Payment (Test)</div>
                                            <div className="text-sm text-gray-600">For development testing only</div>
                                        </div>
                                    </label>
                                </div>

                                <div className="mt-4 p-3 bg-gray-50 border-l-2 border-gray-400">
                                    <p className="text-xs text-gray-600">
                                        <strong>Note:</strong> All payment methods are mockups for demonstration purposes. 
                                        No actual payment processing will occur.
                                    </p>
                                </div>
                            </div>
                        </div>

                        {/* Right Column - Order Summary */}
                        <div className="lg:col-span-1">
                            <div className="border border-gray-200 p-6 sticky top-4">
                                <h2 className="text-base font-medium text-gray-900 mb-4">Order Summary</h2>

                                <div className="space-y-3 mb-6 border-b border-gray-100 pb-6">
                                    {cart?.items?.map((item) => (
                                        <div key={item.id} className="flex gap-3">
                                            <div className="flex-1">
                                                <div className="text-sm font-medium text-gray-900">{item.product.name}</div>
                                                <div className="text-sm text-gray-600">Qty: {item.quantity}</div>
                                            </div>
                                            <div className="text-sm text-gray-900">
                                                ₱{(item.price * item.quantity).toFixed(2)}
                                            </div>
                                        </div>
                                    ))}
                                </div>

                                <div className="space-y-2 mb-6">
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Subtotal</span>
                                        <span className="text-gray-900">₱{subtotal.toFixed(2)}</span>
                                    </div>
                                    <div className="flex justify-between text-sm">
                                        <span className="text-gray-600">Shipping</span>
                                        <span className="text-gray-900">
                                            {shipping === 0 ? 'Free' : `₱${shipping.toFixed(2)}`}
                                        </span>
                                    </div>
                                    <div className="flex justify-between border-t border-gray-200 pt-2">
                                        <span className="font-medium text-gray-900">Total</span>
                                        <span className="font-medium text-gray-900">₱{total.toFixed(2)}</span>
                                    </div>
                                </div>

                                <button
                                    onClick={submitOrder}
                                    disabled={processing || !data.shipping_address_id}
                                    className="w-full py-3 text-sm font-medium text-white bg-gray-900 hover:bg-gray-800 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {processing ? 'Processing...' : 'Place Order'}
                                </button>

                                <Link
                                    href={route('buyer.cart.index')}
                                    className="block text-center mt-4 text-sm text-gray-600 hover:text-gray-900"
                                >
                                    ← Back to Cart
                                </Link>
                            </div>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}

<?php

declare(strict_types=1);

namespace App\Services;

use App\Enums\PaymentMethod;
use App\Enums\PaymentStatus;
use App\Events\PaymentCompleted;
use App\Models\Order;
use App\Models\Payment;

class PaymentService
{
    public function createPayment(Order $order, PaymentMethod $method): Payment
    {
        return Payment::create([
            'order_id' => $order->id,
            'payment_method' => $method,
            'amount' => $order->total,
            'status' => PaymentStatus::PENDING,
        ]);
    }

    public function processPayment(Payment $payment, array $paymentData = []): Payment
    {
        switch ($payment->payment_method) {
            case PaymentMethod::MOCK:
                return $this->processMockPayment($payment, $paymentData);
            case PaymentMethod::STRIPE:
                return $this->processStripePayment($payment, $paymentData);
            case PaymentMethod::PAYPAL:
                return $this->processPaypalPayment($payment, $paymentData);
            default:
                throw new \InvalidArgumentException('Invalid payment method');
        }
    }

    protected function processMockPayment(Payment $payment, array $data): Payment
    {
        $transactionId = 'MOCK-' . strtoupper(uniqid());

        $payment->update([
            'status' => PaymentStatus::COMPLETED,
            'transaction_id' => $transactionId,
            'metadata' => ['mock' => true, 'data' => $data],
        ]);

        event(new PaymentCompleted($payment));

        return $payment->fresh();
    }

    protected function processStripePayment(Payment $payment, array $data): Payment
    {
        // Stripe integration would go here
        throw new \RuntimeException('Stripe integration not implemented');
    }

    protected function processPaypalPayment(Payment $payment, array $data): Payment
    {
        // PayPal integration would go here
        throw new \RuntimeException('PayPal integration not implemented');
    }

    public function refundPayment(Payment $payment): Payment
    {
        if ($payment->status !== PaymentStatus::COMPLETED) {
            throw new \RuntimeException('Can only refund completed payments');
        }

        $payment->update(['status' => PaymentStatus::REFUNDED]);

        return $payment->fresh();
    }
}

<?php

declare(strict_types=1);

namespace App\Enums;

enum PaymentMethod: string
{
    case STRIPE = 'stripe';
    case PAYPAL = 'paypal';
    case MOCK = 'mock';
}

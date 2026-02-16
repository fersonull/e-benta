<?php

declare(strict_types=1);

namespace App\Enums;

enum SellerStatus: string
{
    case PENDING = 'pending';
    case ACTIVE = 'active';
    case SUSPENDED = 'suspended';
}

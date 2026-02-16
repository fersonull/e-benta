<?php

namespace App\Policies;

use App\Models\Seller;
use App\Models\User;
use Illuminate\Auth\Access\Response;

class SellerPolicy
{
    public function viewAny(User $user): bool
    {
        return $user->isAdmin();
    }

    public function view(User $user, Seller $seller): bool
    {
        return $user->isAdmin() || $seller->user_id === $user->id;
    }

    public function create(User $user): bool
    {
        return $user->isSeller() && !$user->seller;
    }

    public function update(User $user, Seller $seller): bool
    {
        return $seller->user_id === $user->id || $user->isAdmin();
    }

    public function delete(User $user, Seller $seller): bool
    {
        return $user->isAdmin();
    }

    public function restore(User $user, Seller $seller): bool
    {
        return $user->isAdmin();
    }

    public function forceDelete(User $user, Seller $seller): bool
    {
        return $user->isAdmin();
    }
}

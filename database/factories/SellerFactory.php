<?php

declare(strict_types=1);

namespace Database\Factories;

use App\Enums\SellerStatus;
use App\Models\User;
use Illuminate\Database\Eloquent\Factories\Factory;

class SellerFactory extends Factory
{
    public function definition(): array
    {
        return [
            'user_id' => User::factory(),
            'store_name' => fake()->company(),
            'store_description' => fake()->paragraph(),
            'store_logo' => null,
            'status' => SellerStatus::ACTIVE,
        ];
    }

    public function pending(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => SellerStatus::PENDING,
        ]);
    }

    public function suspended(): static
    {
        return $this->state(fn (array $attributes) => [
            'status' => SellerStatus::SUSPENDED,
        ]);
    }
}

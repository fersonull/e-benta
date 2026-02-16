<?php

declare(strict_types=1);

namespace App\Services;

use App\Enums\ProductStatus;
use App\Models\Product;
use App\Models\Seller;
use Illuminate\Http\UploadedFile;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Str;

class ProductService
{
    public function create(Seller $seller, array $data): Product
    {
        return DB::transaction(function () use ($seller, $data) {
            $product = $seller->products()->create([
                'category_id' => $data['category_id'],
                'name' => $data['name'],
                'slug' => Str::slug($data['name']),
                'description' => $data['description'],
                'price' => $data['price'],
                'stock' => $data['stock'] ?? 0,
                'status' => $data['status'] ?? ProductStatus::DRAFT,
            ]);

            if (isset($data['images']) && is_array($data['images'])) {
                $this->uploadImages($product, $data['images']);
            }

            return $product;
        });
    }

    public function update(Product $product, array $data): Product
    {
        return DB::transaction(function () use ($product, $data) {
            $updateData = array_filter([
                'category_id' => $data['category_id'] ?? null,
                'name' => $data['name'] ?? null,
                'slug' => isset($data['name']) ? Str::slug($data['name']) : null,
                'description' => $data['description'] ?? null,
                'price' => $data['price'] ?? null,
                'stock' => $data['stock'] ?? null,
                'status' => $data['status'] ?? null,
            ], fn($value) => $value !== null);

            $product->update($updateData);

            // Handle deleted images
            if (isset($data['deleted_images']) && is_array($data['deleted_images'])) {
                $this->deleteImages($product, $data['deleted_images']);
            }

            // Upload new images
            if (isset($data['images']) && is_array($data['images'])) {
                $this->uploadImages($product, $data['images']);
            }

            return $product->fresh();
        });
    }

    public function uploadImages(Product $product, array $images, bool $replaceExisting = false): void
    {
        if ($replaceExisting) {
            foreach ($product->images as $image) {
                Storage::disk('public')->delete($image->image_path);
                $image->delete();
            }
        }

        $isPrimary = $product->images()->count() === 0;

        foreach ($images as $index => $image) {
            if ($image instanceof UploadedFile) {
                $path = $image->store('products', 'public');

                $product->images()->create([
                    'image_path' => $path,
                    'is_primary' => $isPrimary && $index === 0,
                    'sort_order' => $index,
                ]);
            }
        }
    }

    public function deleteImages(Product $product, array $imageIds): void
    {
        $images = $product->images()->whereIn('id', $imageIds)->get();
        
        foreach ($images as $image) {
            Storage::disk('public')->delete($image->image_path);
            $image->delete();
        }
    }

    public function delete(Product $product): void
    {
        DB::transaction(function () use ($product) {
            foreach ($product->images as $image) {
                Storage::disk('public')->delete($image->image_path);
                $image->delete();
            }

            $product->delete();
        });
    }
}

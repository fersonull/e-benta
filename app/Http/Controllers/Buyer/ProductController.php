<?php

declare(strict_types=1);

namespace App\Http\Controllers\Buyer;

use App\Enums\ProductStatus;
use App\Http\Controllers\Controller;
use App\Models\Category;
use App\Models\Product;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function index(Request $request): Response
    {
        $query = Product::with(['seller', 'category', 'images'])
            ->where('status', ProductStatus::ACTIVE)
            ->where('stock', '>', 0);

        if ($request->filled('search')) {
            $query->where('name', 'like', '%' . $request->search . '%');
        }

        if ($request->filled('category')) {
            $query->where('category_id', $request->category);
        }

        if ($request->filled('min_price')) {
            $query->where('price', '>=', $request->min_price);
        }

        if ($request->filled('max_price')) {
            $query->where('price', '<=', $request->max_price);
        }

        $products = $query->latest()->paginate(12);
        $categories = Category::whereNull('parent_id')->with('children')->get();

        return Inertia::render('Buyer/Products/Index', [
            'products' => $products,
            'categories' => $categories,
            'filters' => $request->only(['search', 'category', 'min_price', 'max_price']),
        ]);
    }

    public function show(Product $product): Response
    {
        $product->load(['seller.user', 'category', 'images']);

        return Inertia::render('Buyer/Products/Show', [
            'product' => $product,
        ]);
    }
}

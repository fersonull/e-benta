<?php

declare(strict_types=1);

namespace App\Http\Controllers\Seller;

use App\Http\Controllers\Controller;
use App\Http\Requests\Seller\StoreProductRequest;
use App\Http\Requests\Seller\UpdateProductRequest;
use App\Models\Category;
use App\Models\Product;
use App\Services\ProductService;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Inertia\Inertia;
use Inertia\Response;

class ProductController extends Controller
{
    public function __construct(private ProductService $productService)
    {
    }

    public function index(Request $request): Response
    {
        $seller = $request->user()->seller;

        $products = $seller->products()
            ->with(['category', 'images'])
            ->latest()
            ->paginate(15);

        return Inertia::render('Seller/Products/Index', [
            'products' => $products,
        ]);
    }

    public function create(): Response
    {
        $categories = Category::whereNull('parent_id')->with('children')->get();

        return Inertia::render('Seller/Products/Create', [
            'categories' => $categories,
        ]);
    }

    public function store(StoreProductRequest $request): RedirectResponse
    {
        $seller = $request->user()->seller;

        $product = $this->productService->create($seller, $request->validated());

        return redirect()->route('seller.products.index')
            ->with('success', 'Product created successfully');
    }

    public function edit(Product $product): Response
    {
        $this->authorize('update', $product);

        $categories = Category::whereNull('parent_id')->with('children')->get();
        $product->load('images');

        return Inertia::render('Seller/Products/Edit', [
            'product' => $product,
            'categories' => $categories,
        ]);
    }

    public function update(UpdateProductRequest $request, Product $product): RedirectResponse
    {
        $this->authorize('update', $product);

        $this->productService->update($product, $request->validated());

        return redirect()->route('seller.products.index')
            ->with('success', 'Product updated successfully');
    }

    public function destroy(Product $product): RedirectResponse
    {
        $this->authorize('delete', $product);

        $this->productService->delete($product);

        return redirect()->route('seller.products.index')
            ->with('success', 'Product deleted successfully');
    }
}

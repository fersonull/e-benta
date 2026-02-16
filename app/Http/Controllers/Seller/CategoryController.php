<?php

declare(strict_types=1);

namespace App\Http\Controllers\Seller;

use App\Http\Controllers\Controller;
use App\Http\Requests\Seller\StoreCategoryRequest;
use App\Models\Category;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Inertia\Inertia;
use Inertia\Response;

class CategoryController extends Controller
{
    public function index(Request $request): Response
    {
        $seller = $request->user()->seller;

        if (!$seller) {
            return redirect()->route('seller.store.create')
                ->with('error', 'Please create your seller store first');
        }

        $categories = Category::where('seller_id', $seller->id)
            ->whereNull('parent_id')
            ->with('children')
            ->latest()
            ->get();

        return Inertia::render('Seller/Categories/Index', [
            'categories' => $categories,
        ]);
    }

    public function store(StoreCategoryRequest $request): RedirectResponse
    {
        $seller = $request->user()->seller;

        if (!$seller) {
            return back()->with('error', 'Please create your seller store first');
        }

        Category::create([
            'seller_id' => $seller->id,
            'name' => $request->name,
            'slug' => Str::slug($request->name),
            'description' => $request->description,
            'parent_id' => $request->parent_id,
        ]);

        return back()->with('success', 'Category created successfully! 🎉');
    }

    public function destroy(Request $request, Category $category): RedirectResponse
    {
        abort_unless($category->seller_id === $request->user()->seller->id, 403);

        $category->delete();

        return back()->with('success', 'Category deleted successfully! 🗑️');
    }
}

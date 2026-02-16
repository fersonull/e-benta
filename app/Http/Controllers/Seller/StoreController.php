<?php

declare(strict_types=1);

namespace App\Http\Controllers\Seller;

use App\Http\Controllers\Controller;
use App\Http\Requests\Seller\StoreSellerRequest;
use App\Models\Seller;
use Illuminate\Http\RedirectResponse;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;
use Inertia\Inertia;
use Inertia\Response;

class StoreController extends Controller
{
    public function create(): Response
    {
        return Inertia::render('Seller/Store/Create');
    }

    public function store(StoreSellerRequest $request): RedirectResponse
    {
        $data = $request->validated();

        if ($request->hasFile('store_logo')) {
            $data['store_logo'] = $request->file('store_logo')->store('stores', 'public');
        }

        $request->user()->seller()->create($data);

        return redirect()->route('seller.dashboard')
            ->with('success', 'Store created successfully');
    }

    public function edit(Request $request): Response
    {
        $seller = $request->user()->seller;

        $this->authorize('update', $seller);

        return Inertia::render('Seller/Store/Edit', [
            'seller' => $seller,
        ]);
    }

    public function update(StoreSellerRequest $request): RedirectResponse
    {
        $seller = $request->user()->seller;

        $this->authorize('update', $seller);

        $data = $request->validated();

        if ($request->hasFile('store_logo')) {
            if ($seller->store_logo) {
                Storage::disk('public')->delete($seller->store_logo);
            }
            $data['store_logo'] = $request->file('store_logo')->store('stores', 'public');
        }

        $seller->update($data);

        return redirect()->route('seller.dashboard')
            ->with('success', 'Store updated successfully');
    }
}

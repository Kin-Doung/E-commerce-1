<?php

namespace App\Http\Controllers;

use App\Models\ProductImage;
use Illuminate\Http\Request;

class ProductImageController extends Controller
{
    public function index()
    {
        return response()->json(ProductImage::with('product')->get());
    }

    public function store(Request $request)
    {
        $request->validate([
            'product_id' => 'required|exists:products,id',
            'image' => 'required|image|mimes:jpg,jpeg,png',
            'alt_text' => 'nullable|string',
        ]);

        $data = $request->all();

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('products', 'public');
        }

        $productImage = ProductImage::create($data);
        return response()->json($productImage, 201);
    }

    public function show(string $id)
    {
        $productImage = ProductImage::with('product')->findOrFail($id);
        return response()->json($productImage);
    }

    public function update(Request $request, string $id)
    {
        $productImage = ProductImage::findOrFail($id);

        $request->validate([
            'alt_text' => 'nullable|string',
            'image' => 'nullable|image|mimes:jpg,jpeg,png',
        ]);

        $data = $request->all();

        if ($request->hasFile('image')) {
            $data['image'] = $request->file('image')->store('products', 'public');
        }

        $productImage->update($data);
        return response()->json($productImage);
    }

    public function destroy(string $id)
    {
        $productImage = ProductImage::findOrFail($id);
        $productImage->delete();

        return response()->json(['message' => 'Product image deleted']);
    }
}

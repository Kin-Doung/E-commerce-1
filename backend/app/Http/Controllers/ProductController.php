<?php

namespace App\Http\Controllers;

use App\Models\Product;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Storage;

class ProductController extends Controller
{
    /**
     * Display all products
     */
    // In your ProductController index method
    public function index()
    {
        $products = Product::with('category')->get();

        // Add full URLs to each product
        $products->each(function ($product) {
            if ($product->image && !str_starts_with($product->image, 'http')) {
                $product->image_url = url('storage/' . $product->image);
            }
        });

        return response()->json($products);
    }

    /**
     * Store product
     */
    public function store(Request $request)
    {
        $request->validate([
            'name' => 'required|string',
            'category_id' => 'required|exists:categories,id',
            'description' => 'nullable|string',
            'price' => 'required|numeric|min:0',
            'stock' => 'required|integer|min:0',
            'image' => 'nullable|image|mimes:jpg,jpeg,png|max:5120',
        ]);

        $data = $request->except('image');

        if ($request->hasFile('image')) {
            // Store in storage/app/public/products
            $path = $request->file('image')->store('products', 'public');

            // Save only relative path like: products/image.jpg
            $data['image'] = $path;
        }

        $product = Product::create($data);
        return response()->json($product, 201);
    }

    /**
     * Show single product
     */
    public function show($id)
    {
        return response()->json(
            Product::with('category')->findOrFail($id)
        );
    }

    /**
     * Update product
     */
    public function update(Request $request, $id)
    {
        $product = Product::findOrFail($id);

        $request->validate([
            'name' => 'sometimes|required|string',
            'category_id' => 'sometimes|required|exists:categories,id',
            'description' => 'nullable|string',
            'price' => 'sometimes|required|numeric|min:0',
            'stock' => 'sometimes|required|integer|min:0',
            'image' => 'nullable|image|mimes:jpg,jpeg,png|max:5120',
        ]);

        $data = $request->except('image');

        if ($request->hasFile('image')) {

            // Delete old image if exists
            if ($product->image && Storage::disk('public')->exists($product->image)) {
                Storage::disk('public')->delete($product->image);
            }

            // Store new image
            $path = $request->file('image')->store('products', 'public');
            $data['image'] = $path;
        }

        $product->update($data);
        return response()->json($product);
    }

    /**
     * Delete product
     */
    public function destroy($id)
    {
        $product = Product::findOrFail($id);

        // Delete file
        if ($product->image && Storage::disk('public')->exists($product->image)) {
            Storage::disk('public')->delete($product->image);
        }

        $product->delete();

        return response()->json(['message' => 'Product deleted']);
    }

    /**
     * Import CSV
     */
    public function import(Request $request)
    {
        $request->validate([
            'file' => 'required|file|mimes:csv,txt|max:10240'
        ]);

        try {
            $file = $request->file('file');

            $rows = array_map('str_getcsv', file($file));
            $headers = array_map('trim', array_shift($rows)); // FIX header case

            $imported = 0;
            $errors = [];

            foreach ($rows as $row) {

                if (count($row) !== count($headers)) {
                    $errors[] = "Invalid row skipped";
                    continue;
                }

                $data = array_combine($headers, $row);

                try {
                    Product::create([
                        'name' => $data['name'] ?? $data['Name'] ?? null,
                        'description' => $data['description'] ?? $data['Description'] ?? null,
                        'price' => $data['price'] ?? $data['Price'] ?? 0,
                        'stock' => $data['stock'] ?? $data['Stock'] ?? 0,
                        'category_id' => $data['category_id'] ?? $data['Category'] ?? 1,
                    ]);

                    $imported++;

                } catch (\Exception $e) {
                    $errors[] = $e->getMessage();
                }
            }

            return response()->json([
                'message' => "Imported {$imported} products",
                'errors' => $errors
            ]);

        } catch (\Exception $e) {
            return response()->json([
                'message' => 'Import failed',
                'error' => $e->getMessage()
            ], 500);
        }
    }
}

<?php

namespace App\Http\Controllers;

use App\Models\CartItem;
use Illuminate\Http\Request;

class CartItemController extends Controller
{
    /**
     * Show all cart items.
     */
    public function index()
    {
        return response()->json(
            CartItem::with(['cart', 'product'])->get()
        );
    }

    /**
     * Add product to cart.
     */
    public function store(Request $request)
    {
        $request->validate([
            'cart_id' => 'required|exists:carts,id',
            'product_id' => 'required|exists:products,id',
            'quantity' => 'required|integer|min:1',
            'price' => 'required|numeric|min:0',
        ]);

        $item = CartItem::create($request->all());
        return response()->json($item, 201);
    }

    /**
     * Show one cart item.
     */
    public function show(string $id)
    {
        $item = CartItem::with(['cart', 'product'])->findOrFail($id);
        return response()->json($item);
    }

    /**
     * Update cart item.
     */
    public function update(Request $request, string $id)
    {
        $item = CartItem::findOrFail($id);

        $request->validate([
            'quantity' => 'sometimes|required|integer|min:1',
            'price' => 'sometimes|required|numeric|min:0',
        ]);

        $item->update($request->all());
        return response()->json($item);
    }

    /**
     * Remove product from cart.
     */
    public function destroy(string $id)
    {
        $item = CartItem::findOrFail($id);
        $item->delete();

        return response()->json(['message' => 'Cart item deleted']);
    }
}

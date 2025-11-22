<?php

namespace App\Http\Controllers;

use App\Models\Cart;
use Illuminate\Http\Request;

class CartController extends Controller
{
    /**
     * Display all carts.
     */
    public function index()
    {
        return response()->json(
            Cart::with(['user', 'items.product'])->get()
        );
    }

    /**
     * Create a new cart.
     */
    public function store(Request $request)
    {
        $request->validate([
            'user_id' => 'required|exists:users,id',
        ]);

        $cart = Cart::create([
            'user_id' => $request->user_id,
            'total_price' => 0,
        ]);

        return response()->json($cart, 201);
    }

    /**
     * Display a single cart.
     */
    public function show(string $id)
    {
        $cart = Cart::with(['user', 'items.product'])->findOrFail($id);
        return response()->json($cart);
    }

    /**
     * Update a cart.
     */
    public function update(Request $request, string $id)
    {
        $cart = Cart::findOrFail($id);

        $request->validate([
            'total_price' => 'sometimes|required|numeric|min:0',
        ]);

        $cart->update($request->all());
        return response()->json($cart);
    }

    /**
     * Delete a cart.
     */
    public function destroy(string $id)
    {
        $cart = Cart::findOrFail($id);
        $cart->delete();

        return response()->json(['message' => 'Cart deleted']);
    }
}

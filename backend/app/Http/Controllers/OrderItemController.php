<?php

namespace App\Http\Controllers;

use App\Models\OrderItem;
use Illuminate\Http\Request;

class OrderItemController extends Controller
{
    /**
     * Display all order items.
     */
    public function index()
    {
        return response()->json(OrderItem::with(['order', 'product'])->get());
    }

    /**
     * Store a newly created order item.
     */
    public function store(Request $request)
    {
        $request->validate([
            'order_id' => 'required|exists:orders,id',
            'product_id' => 'required|exists:products,id',
            'quantity' => 'required|integer|min:1',
            'price' => 'required|numeric|min:0',
        ]);

        $item = OrderItem::create($request->all());
        return response()->json($item, 201);
    }

    /**
     * Display a single order item.
     */
    public function show(string $id)
    {
        $item = OrderItem::with(['order', 'product'])->findOrFail($id);
        return response()->json($item);
    }

    /**
     * Update an order item.
     */
    public function update(Request $request, string $id)
    {
        $item = OrderItem::findOrFail($id);

        $request->validate([
            'quantity' => 'sometimes|required|integer|min:1',
            'price' => 'sometimes|required|numeric|min:0',
        ]);

        $item->update($request->all());
        return response()->json($item);
    }

    /**
     * Remove an order item.
     */
    public function destroy(string $id)
    {
        $item = OrderItem::findOrFail($id);
        $item->delete();

        return response()->json(['message' => 'Order item deleted']);
    }
}

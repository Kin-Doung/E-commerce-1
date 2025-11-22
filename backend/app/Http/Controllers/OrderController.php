<?php

namespace App\Http\Controllers;

use App\Models\Order;
use Illuminate\Http\Request;

class OrderController extends Controller
{
    /**
     * Display all orders.
     */
    public function index()
    {
        return response()->json(
            Order::with(['user', 'items.product'])->get()
        );
    }

    /**
     * Store a new order.
     */
    public function store(Request $request)
    {
        $request->validate([
            'user_id' => 'required|exists:users,id',
        ]);

        $order = Order::create([
            'user_id' => $request->user_id,
            'total_price' => 0,
            'status' => 'pending',
        ]);

        return response()->json($order, 201);
    }

    /**
     * Display a single order.
     */
    public function show(string $id)
    {
        $order = Order::with(['user', 'items.product'])->findOrFail($id);
        return response()->json($order);
    }

    /**
     * Update an order.
     */
    public function update(Request $request, string $id)
    {
        $order = Order::findOrFail($id);

        $request->validate([
            'status' => 'sometimes|required|in:pending,processing,completed,cancelled',
        ]);

        $order->update($request->all());

        return response()->json($order);
    }

    /**
     * Delete an order.
     */
    public function destroy(string $id)
    {
        $order = Order::findOrFail($id);
        $order->delete();

        return response()->json(['message' => 'Order deleted']);
    }
}

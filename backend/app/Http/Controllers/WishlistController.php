<?php

namespace App\Http\Controllers;

use App\Models\Wishlist;
use Illuminate\Http\Request;

class WishlistController extends Controller
{
    public function index()
    {
        return response()->json(Wishlist::with(['user', 'product'])->get());
    }

    public function store(Request $request)
    {
        $request->validate([
            'user_id' => 'required|exists:users,id',
            'product_id' => 'required|exists:products,id',
        ]);

        $wishlist = Wishlist::create($request->all());
        return response()->json($wishlist, 201);
    }

    public function show(string $id)
    {
        $wishlist = Wishlist::with(['user', 'product'])->findOrFail($id);
        return response()->json($wishlist);
    }

    public function update(Request $request, string $id)
    {
        $wishlist = Wishlist::findOrFail($id);

        $request->validate([
            'user_id' => 'sometimes|required|exists:users,id',
            'product_id' => 'sometimes|required|exists:products,id',
        ]);

        $wishlist->update($request->all());
        return response()->json($wishlist);
    }

    public function destroy(string $id)
    {
        $wishlist = Wishlist::findOrFail($id);
        $wishlist->delete();

        return response()->json(['message' => 'Wishlist item deleted']);
    }
}
 
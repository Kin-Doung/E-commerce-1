<?php

namespace App\Http\Controllers;

use App\Models\Address;
use Illuminate\Http\Request;

class AddressController extends Controller
{
    public function index()
    {
        return response()->json(Address::with('user')->get());
    }

    public function store(Request $request)
    {
        $request->validate([
            'user_id' => 'required|exists:users,id',
            'recipient_name' => 'required|string',
            'phone' => 'required|string',
            'address_line1' => 'required|string',
            'address_line2' => 'nullable|string',
            'city' => 'required|string',
            'state' => 'nullable|string',
            'postal_code' => 'required|string',
            'country' => 'required|string',
            'label' => 'nullable|string',
        ]);

        $address = Address::create($request->all());
        return response()->json($address, 201);
    }

    public function show(string $id)
    {
        $address = Address::with('user')->findOrFail($id);
        return response()->json($address);
    }

    public function update(Request $request, string $id)
    {
        $address = Address::findOrFail($id);

        $request->validate([
            'recipient_name' => 'sometimes|required|string',
            'phone' => 'sometimes|required|string',
            'address_line1' => 'sometimes|required|string',
            'address_line2' => 'nullable|string',
            'city' => 'sometimes|required|string',
            'state' => 'nullable|string',
            'postal_code' => 'sometimes|required|string',
            'country' => 'sometimes|required|string',
            'label' => 'nullable|string',
        ]);

        $address->update($request->all());
        return response()->json($address);
    }

    public function destroy(string $id)
    {
        $address = Address::findOrFail($id);
        $address->delete();

        return response()->json(['message' => 'Address deleted']);
    }
}

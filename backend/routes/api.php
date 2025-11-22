<?php

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\CategoryController;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\OrderController;
use App\Http\Controllers\OrderItemController;
use App\Http\Controllers\CartController;
use App\Http\Controllers\CartItemController;
use App\Http\Controllers\PaymentController;
use App\Http\Controllers\AddressController;
use App\Http\Controllers\WishlistController;
use App\Http\Controllers\ProductImageController;
use App\Http\Controllers\ReviewController;
use App\Http\Controllers\AuthController;

/*
|--------------------------------------------------------------------------
| API Routes
|--------------------------------------------------------------------------
|
| Here is where you can register API routes for your application. These
| routes are loaded by the RouteServiceProvider and all of them will
| be assigned to the "api" middleware group. Make something great!
|
*/

// Public routes
Route::post('register', [AuthController::class, 'register']);
Route::post('login', [AuthController::class, 'login']);

// Public product routes (accessible without auth)
Route::get('products', [ProductController::class, 'index']);
Route::get('products/{id}', [ProductController::class, 'show']);
Route::get('categories', [CategoryController::class, 'index']);
Route::get('categories/{id}', [CategoryController::class, 'show']);
Route::get('products/category/{categoryId}', [ProductController::class, 'getByCategory']);
Route::post('/products/import', [ProductController::class, 'import'])->middleware('auth:sanctum');

// Public review routes
Route::get('products/{productId}/reviews', [ReviewController::class, 'getProductReviews']);

// Protected routes
Route::middleware('auth:sanctum')->group(function () {
    // Auth routes
    Route::post('logout', [AuthController::class, 'logout']);
    Route::get('me', [AuthController::class, 'me']);
    Route::post('refresh', [AuthController::class, 'refresh']);

    // User-specific routes
    Route::prefix('user')->group(function () {
        Route::get('cart', [CartController::class, 'getUserCart']);
        Route::get('orders', [OrderController::class, 'getUserOrders']);
        Route::get('wishlist', [WishlistController::class, 'getUserWishlist']);
        Route::get('addresses', [AddressController::class, 'getUserAddresses']);
    });

    // CRUD routes
    Route::apiResource('categories', CategoryController::class)->except(['index', 'show']);
    Route::apiResource('products', ProductController::class)->except(['index', 'show']);
    Route::apiResource('orders', OrderController::class);
    Route::apiResource('order-items', OrderItemController::class);
    Route::apiResource('carts', CartController::class);
    Route::apiResource('cart-items', CartItemController::class);
    Route::apiResource('payments', PaymentController::class);
    Route::apiResource('addresses', AddressController::class);
    Route::apiResource('wishlists', WishlistController::class);
    Route::apiResource('product-images', ProductImageController::class);
    Route::apiResource('reviews', ReviewController::class);

    // Additional custom routes
    Route::post('cart/add-item', [CartController::class, 'addItem']);
    Route::post('cart/update-item', [CartController::class, 'updateItem']);
    Route::post('cart/remove-item', [CartController::class, 'removeItem']);
    Route::post('cart/clear', [CartController::class, 'clearCart']);
    
    Route::post('wishlist/toggle', [WishlistController::class, 'toggleProduct']);
    
    Route::post('orders/{id}/cancel', [OrderController::class, 'cancelOrder']);
    Route::post('orders/{id}/status', [OrderController::class, 'updateStatus']);
});

// Admin only routes
Route::middleware(['auth:sanctum', 'admin'])->group(function () {
    Route::get('admin/dashboard', [AuthController::class, 'adminDashboard']);
    Route::get('admin/users', [AuthController::class, 'getAllUsers']);
    Route::get('admin/orders', [OrderController::class, 'getAllOrders']);
    Route::get('admin/products', [ProductController::class, 'getAllProducts']);
});

// Fallback route
Route::fallback(function () {
    return response()->json([
        'success' => false,
        'message' => 'API endpoint not found'
    ], 404);
});
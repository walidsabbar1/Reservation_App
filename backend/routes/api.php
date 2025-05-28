<?php

use App\Http\Controllers\Home\HomepageController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;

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

Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

## khadija code :

use App\Http\Controllers\UserController;
use App\Http\Controllers\AdminController;
use App\Http\Controllers\AdminAuthController;

Route::prefix('admin')->group(function () {
    // Users routes
    Route::get('/users', [UserController::class, 'index']);
    Route::put('/users/{id}', [UserController::class, 'update']);
    Route::delete('/users/{id}', [UserController::class, 'destroy']);
    
    // Admins routes
    Route::get('/admins', [AdminController::class, 'index']);
    Route::post('/admins', [AdminController::class, 'store']);
    Route::put('/admins/{id}', [AdminController::class, 'update']);
    Route::delete('/admins/{id}', [AdminController::class, 'destroy']);
    // Authentication routes
    Route::post('/login', [AdminAuthController::class, 'login']);
    Route::post('/logout', [AdminAuthController::class, 'logout'])->middleware('auth:sanctum');

  
    Route::middleware('auth:admin')->get('/verify-token', function (Request $request) {
            return response()->json([
                'admin' => $request->user(),
                'valid' => true
            ]);
        });

    // Protected admin routes
    Route::middleware('auth:admin')->group(function() {
        Route::get('/user', function(Request $request) {
            return $request->user();
        });
    });
});


use App\Http\Controllers\LocalController;
use App\Http\Controllers\ReservationController;

Route::get('/locals', [LocalController::class, 'index']);
Route::middleware('auth:sanctum')->group(function () {
    // ... other routes ...
    Route::post('/reservations', [ReservationController::class, 'store']);
});

// Add authentication routes if needed
Route::middleware('auth:sanctum')->get('/user', function (Request $request) {
    return $request->user();
});

































































































## end khadija code :

## imad code :
use App\Http\Controllers\AuthController;
Route::post('/login', [AuthController::class, 'login']);
Route::post('/logout', [AuthController::class, 'logout'])->middleware('auth:sanctum');


Route::middleware('auth:sanctum')->get('/verify-token', function (Request $request) {
    return response()->json([
        'user' => $request->user(),
        'valid' => true
    ]);
});
Route::post('/send-reset-code', [AuthController::class, 'sendResetCode']);
Route::post('/reset-password', [AuthController::class, 'resetPassword']);

// HADI DYAL ADMIN DYAL KHADIJA BACH MAYBQACH YLOGGE OUT WHEN I REFRESH THE PAGE
Route::middleware('auth:sanctum')->get('/admin/user', function (Request $request) {
    return $request->user();
});


Route::prefix('admin')->group(function () {
    Route::post('/send-reset-code', [AdminAuthController::class, 'sendResetCode']);
    Route::post('/reset-password', [AdminAuthController::class, 'resetPassword']);
});

Route::post('/register', [AuthController::class, 'register']);

// routes/api.php

use App\Http\Controllers\FaqController;

Route::get('/faqs/categories', [FaqController::class, 'categories']);
Route::get('/faqs', [FaqController::class, 'index']);
Route::get('/faqs/search', [FaqController::class, 'search']);


Route::post('/login/qrcode', [AuthController::class, 'qrCodeLogin']);

use Illuminate\Support\Facades\Response;
use SimpleSoftwareIO\QrCode\Facades\QrCode;

Route::get('/qr-code/{token}', function ($token) {
    return Response::make(
        QrCode::format('png')->size(200)->generate($token),
        200,
        ['Content-Type' => 'image/png']
    );
})->name('qr.code');

Route::post('/qr-login', [AuthController::class, 'qrLogin']);



























































































































## end imad code 302:
## walid code 303:
use App\Http\Controllers\InvoiceController;
use App\Http\Controllers\CategoryController;


Route::middleware('auth:sanctum')->group(function () {
    // Mettre à jour le profil de l'utilisateur connecté
    Route::put('/user/profile', [UserController::class, 'updateProfile']);
    
    // Supprimer le compte de l'utilisateur connecté
    Route::delete('/user', [UserController::class, 'destroyCurrentUser']);
});


Route::middleware('auth:sanctum')->put('/user', function (Request $request) {
    $user = $request->user();
    $user->update($request->only('name', 'prenom', 'tele'));
    return response()->json($user);
});


Route::get('/locals', [App\Http\Controllers\LocalController::class, 'index']);

Route::get('/locals/{id}', [LocalController::class, 'show']);




Route::get('/invoices', [InvoiceController::class, 'index']);
Route::get('/categories', [CategoryController::class, 'index']);






## end walid code 392:

































































































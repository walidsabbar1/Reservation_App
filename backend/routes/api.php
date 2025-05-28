<?php

use App\Http\Controllers\Home\HomepageController;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\GererCategoryController;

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

    // Category Management Routes
    Route::get('/categories', [GererCategoryController::class, 'index']);
    Route::post('/categories', [GererCategoryController::class, 'store']);
    Route::get('/categories/{id}', [GererCategoryController::class, 'show']);
    Route::put('/categories/{id}', [GererCategoryController::class, 'update']);
    Route::delete('/categories/{id}', [GererCategoryController::class, 'destroy']);

    // Equipment Management Routes
    Route::get('/equipment', [GererCategoryController::class, 'indexEquipment']);
    Route::post('/equipment', [GererCategoryController::class, 'storeEquipment']);
    Route::get('/equipment/{id}', [GererCategoryController::class, 'showEquipment']);
    Route::put('/equipment/{id}', [GererCategoryController::class, 'updateEquipment']);
    Route::delete('/equipment/{id}', [GererCategoryController::class, 'destroyEquipment']);
    Route::get('/equipment/status/{status}', [GererCategoryController::class, 'getEquipmentByStatus']);
    Route::get('/equipment/maintenance/schedule', [GererCategoryController::class, 'getMaintenanceSchedule']);
    Route::put('/equipment/{id}/status', [GererCategoryController::class, 'updateEquipmentStatus']);
    Route::put('/equipment/{id}/maintenance', [GererCategoryController::class, 'updateMaintenanceDates']);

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

Route::get('/locals/{id}', [LocalController::class, 'show']);

Route::get('/locals/{localId}/reservations', [ReservationController::class, 'getLocalReservations']);
Route::post('/reservations', [ReservationController::class, 'store']);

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




use App\Http\Controllers\GererLocauxController;


Route::prefix('admin')->group(function () {
    Route::get('/locaux', [GererLocauxController::class, 'index']);
    Route::post('/locaux', [GererLocauxController::class, 'store']);
    Route::get('/locaux/{id}', [GererLocauxController::class, 'show']);
    Route::post('/locaux/{id}', [GererLocauxController::class, 'update']);
    Route::delete('/locaux/{id}', [GererLocauxController::class, 'destroy']);
    Route::get('/categories', [GererLocauxController::class, 'getCategories']);
});




















































































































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

































































































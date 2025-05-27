<?php

namespace App\Http\Controllers;

use App\Models\Local; // Assuming your Local model is in App\Models
use Illuminate\Http\Request;

class LocalController extends Controller
{
    public function index()
    {
        $locals = Local::with(['images' => function ($query) {
            $query->orderBy('is_primary', 'desc')->orderBy('order');
        }])->get(); // Fetch all locals with their images
        return response()->json($locals); // Return the locals as JSON
    }

    public function show($id)
{
    $local = Local::with([
        'category',
        'equipment',
        'reservations' => function($query) {
            $query->where('status', 'confirmed')
                  ->where('end_time', '>', now());
        },
        'images' => function($query) {
            $query->orderBy('is_primary', 'desc')
                  ->orderBy('order');
        },
        'reviews.user',
        'admin'
    ])->findOrFail($id);

    return response()->json($local);
}
}
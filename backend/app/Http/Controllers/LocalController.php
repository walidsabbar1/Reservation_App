<?php

namespace App\Http\Controllers;

use App\Models\Local;
use App\Models\Equipment;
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
                // optionally filter reservations to only show upcoming/confirmed ones
            },
            'images' => function($query) {
                $query->orderBy('is_primary', 'desc')
                      ->orderBy('order');
            },
            'reviews.user',
            'admin'
        ])->find($id);

        if (!$local) {
            return response()->json(['error' => 'Local not found'], 404);
        }

        return response()->json($local);
    }
}
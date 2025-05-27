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
}
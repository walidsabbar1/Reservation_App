<?php


namespace App\Http\Controllers;

use App\Models\Faq;
use Illuminate\Http\Request;

class FaqController extends Controller
{
    public function index(Request $request)
    {
        $selectedCategory = $request->input('category');
        
        $faqs = Faq::when($selectedCategory, function($query) use ($selectedCategory) {
            return $query->where('category', $selectedCategory);
        })
        ->orderBy('order')
        ->get();

        return response()->json([
            'success' => true,
            'data' => $faqs
        ]);
    }

   // In your FaqController.php
public function categories()
{
    try {
        $categories = Faq::select('category')
                        ->distinct()
                        ->orderBy('category')
                        ->pluck('category');
                        
        if ($categories->isEmpty()) {
            return response()->json([
                'success' => false,
                'message' => 'No categories found',
                'data' => []
            ], 404);
        }
        
        return response()->json([
            'success' => true,
            'data' => $categories
        ]);
        
    } catch (\Exception $e) {
        return response()->json([
            'success' => false,
            'message' => 'Server error',
            'error' => $e->getMessage()
        ], 500);
    }
}

    public function search(Request $request)
    {
        $query = $request->input('query');
        
        $faqs = Faq::where('question', 'like', "%$query%")
            ->orWhere('answer', 'like', "%$query%")
            ->get();
            
        return response()->json([
            'success' => true,
            'data' => $faqs
        ]);
    }
}
<?php

namespace App\Http\Controllers;

use App\Models\Local;
use App\Models\Category;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Log;

class GererLocauxController extends Controller
{
    // Get all locaux for admin_id = 1
    public function index()
    {
        try {
            $locaux = Local::with('category')->get();
            return response()->json($locaux);
        } catch (\Exception $e) {
            Log::error('Error fetching locaux: ' . $e->getMessage());
            return response()->json(['message' => 'Error fetching locaux: ' . $e->getMessage()], 500);
        }
    }

    // Get all categories for the select dropdown
    public function getCategories()
    {
        try {
            $categories = Category::all();
            return response()->json($categories);
        } catch (\Exception $e) {
            Log::error('Error fetching categories: ' . $e->getMessage());
            return response()->json(['message' => 'Error fetching categories: ' . $e->getMessage()], 500);
        }
    }

    // Store a new local with admin_id = 1
    public function store(Request $request)
    {
        try {
            $validator = Validator::make($request->all(), [
                'name' => 'required|string|max:255',
                'description' => 'nullable|string',
                'category_id' => 'required|integer|exists:categories,id',
                'capacity' => 'nullable|integer',
                'price_per_hour' => 'nullable|numeric',
                'price_per_day' => 'nullable|numeric',
                'opening_time' => 'nullable|string',
                'closing_time' => 'nullable|string',
                'address' => 'nullable|string',
                'city' => 'nullable|string',
                'zip_code' => 'nullable|string',
                'latitude' => 'nullable|numeric',
                'longitude' => 'nullable|numeric',
                'is_active' => 'nullable|boolean',
                'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048'
            ], [
                'name.required' => 'The name field is required.',
                'name.max' => 'The name cannot exceed 255 characters.',
                'category_id.required' => 'Please select a category.',
                'category_id.exists' => 'The selected category is invalid.',
                'capacity.integer' => 'The capacity must be a whole number.',
                'price_per_hour.numeric' => 'The price per hour must be a number.',
                'price_per_day.numeric' => 'The price per day must be a number.',
                'latitude.numeric' => 'The latitude must be a number.',
                'longitude.numeric' => 'The longitude must be a number.',
                'image.image' => 'The file must be an image.',
                'image.mimes' => 'The image must be a file of type: jpeg, png, jpg, gif.',
                'image.max' => 'The image may not be greater than 2MB.'
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'message' => 'Validation failed',
                    'errors' => $validator->errors()
                ], 422);
            }

            // Log the incoming request data
            Log::info('Incoming request data:', $request->all());

            $data = $request->all();
            
            // Handle image upload
            if ($request->hasFile('image')) {
                $image = $request->file('image');
                $imageName = time() . '.' . $image->getClientOriginalExtension();
                $image->storeAs('public/locaux', $imageName);
                $data['image'] = 'storage/locaux/' . $imageName;
            }

            $data['admin_id'] = 1; // Set admin_id to 1 for all locaux
            
            // Log the data being saved
            Log::info('Creating local with data:', $data);
            
            $local = Local::create($data);
            
            // Load the category relationship
            $local->load('category');
            
            return response()->json($local, 201);
        } catch (\Exception $e) {
            Log::error('Error creating local: ' . $e->getMessage());
            Log::error($e->getTraceAsString());
            return response()->json([
                'message' => 'Error creating local: ' . $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ], 500);
        }
    }

    // Show a specific local
    public function show($id)
    {
        try {
            $local = Local::with('category')->findOrFail($id);
            return response()->json($local);
        } catch (\Exception $e) {
            Log::error('Error fetching local: ' . $e->getMessage());
            return response()->json(['message' => 'Error fetching local: ' . $e->getMessage()], 500);
        }
    }

    // Update a specific local
    public function update(Request $request, $id)
    {
        try {
            $validator = Validator::make($request->all(), [
                'name' => 'required|string',
                'description' => 'nullable|string',
                'category_id' => 'required|integer|exists:categories,id',
                'capacity' => 'nullable|integer',
                'price_per_hour' => 'nullable|numeric',
                'price_per_day' => 'nullable|numeric',
                'opening_time' => 'nullable|string',
                'closing_time' => 'nullable|string',
                'address' => 'nullable|string',
                'city' => 'nullable|string',
                'zip_code' => 'nullable|string',
                'latitude' => 'nullable|numeric',
                'longitude' => 'nullable|numeric',
                'is_active' => 'nullable|boolean',
                'image' => 'nullable|image|mimes:jpeg,png,jpg,gif|max:2048'
            ]);

            if ($validator->fails()) {
                return response()->json([
                    'message' => 'Validation failed',
                    'errors' => $validator->errors()
                ], 422);
            }

            $local = Local::findOrFail($id);
            $data = $request->all();

            // Handle image upload
            if ($request->hasFile('image')) {
                // Delete old image if exists
                if ($local->image && Storage::exists('public/' . str_replace('storage/', '', $local->image))) {
                    Storage::delete('public/' . str_replace('storage/', '', $local->image));
                }

                $image = $request->file('image');
                $imageName = time() . '.' . $image->getClientOriginalExtension();
                $image->storeAs('public/locaux', $imageName);
                $data['image'] = 'storage/locaux/' . $imageName;
            }

            // Log the data being updated
            Log::info('Updating local with data:', $data);
            
            $local->update($data);
            $local->load('category');
            
            return response()->json($local);
        } catch (\Exception $e) {
            Log::error('Error updating local: ' . $e->getMessage());
            Log::error($e->getTraceAsString());
            return response()->json([
                'message' => 'Error updating local: ' . $e->getMessage(),
                'trace' => $e->getTraceAsString()
            ], 500);
        }
    }

    // Delete a specific local
    public function destroy($id)
    {
        try {
            $local = Local::findOrFail($id);
            
            // Delete image if exists
            if ($local->image && Storage::exists('public/' . str_replace('storage/', '', $local->image))) {
                Storage::delete('public/' . str_replace('storage/', '', $local->image));
            }

            $local->delete();
            return response()->json(['message' => 'Local deleted successfully']);
        } catch (\Exception $e) {
            Log::error('Error deleting local: ' . $e->getMessage());
            return response()->json(['message' => 'Error deleting local: ' . $e->getMessage()], 500);
        }
    }
}

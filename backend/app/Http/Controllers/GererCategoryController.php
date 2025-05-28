<?php

namespace App\Http\Controllers;

use App\Models\Category;
use App\Models\Equipment;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;

class GererCategoryController extends Controller
{
    // Category Methods
    public function index()
    {
        $categories = Category::all();
        return response()->json($categories);
    }

    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'icon_class' => 'nullable|string|max:255',
            'image_url' => 'nullable|string|max:255'
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $category = Category::create($request->all());
        return response()->json($category, 201);
    }

    public function show($id)
    {
        $category = Category::findOrFail($id);
        return response()->json($category);
    }

    public function update(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'icon_class' => 'nullable|string|max:255',
            'image_url' => 'nullable|string|max:255'
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $category = Category::findOrFail($id);
        $category->update($request->all());
        return response()->json($category);
    }

    public function destroy($id)
    {
        $category = Category::findOrFail($id);
        $category->delete();
        return response()->json(null, 204);
    }

    // Equipment Methods
    public function indexEquipment()
    {
        $equipment = Equipment::all();
        return response()->json($equipment);
    }

    public function storeEquipment(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'status' => 'required|string|in:available,maintenance,out_of_service',
            'serial_number' => 'nullable|string|max:255',
            'purchase_date' => 'nullable|date',
            'last_maintenance_date' => 'nullable|date',
            'next_maintenance_date' => 'nullable|date',
            'notes' => 'nullable|string'
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $equipment = Equipment::create($request->all());
        return response()->json($equipment, 201);
    }

    public function showEquipment($id)
    {
        $equipment = Equipment::findOrFail($id);
        return response()->json($equipment);
    }

    public function updateEquipment(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'name' => 'required|string|max:255',
            'description' => 'nullable|string',
            'status' => 'required|string|in:available,maintenance,out_of_service',
            'serial_number' => 'nullable|string|max:255',
            'purchase_date' => 'nullable|date',
            'last_maintenance_date' => 'nullable|date',
            'next_maintenance_date' => 'nullable|date',
            'notes' => 'nullable|string'
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $equipment = Equipment::findOrFail($id);
        $equipment->update($request->all());
        return response()->json($equipment);
    }

    public function destroyEquipment($id)
    {
        $equipment = Equipment::findOrFail($id);
        $equipment->delete();
        return response()->json(null, 204);
    }

    // Get equipment by status
    public function getEquipmentByStatus($status)
    {
        $equipment = Equipment::where('status', $status)->get();
        return response()->json($equipment);
    }

    // Get equipment maintenance schedule
    public function getMaintenanceSchedule()
    {
        $equipment = Equipment::whereNotNull('next_maintenance_date')
            ->orderBy('next_maintenance_date', 'asc')
            ->get();
        return response()->json($equipment);
    }

    // Update equipment status
    public function updateEquipmentStatus(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'status' => 'required|string|in:available,maintenance,out_of_service'
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $equipment = Equipment::findOrFail($id);
        $equipment->update(['status' => $request->status]);
        return response()->json($equipment);
    }

    // Update maintenance dates
    public function updateMaintenanceDates(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'last_maintenance_date' => 'required|date',
            'next_maintenance_date' => 'required|date|after:last_maintenance_date'
        ]);

        if ($validator->fails()) {
            return response()->json(['errors' => $validator->errors()], 422);
        }

        $equipment = Equipment::findOrFail($id);
        $equipment->update([
            'last_maintenance_date' => $request->last_maintenance_date,
            'next_maintenance_date' => $request->next_maintenance_date
        ]);
        return response()->json($equipment);
    }
} 
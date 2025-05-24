<?php

namespace App\Http\Controllers;

use App\Models\Administrateur;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Hash;

class AdminController extends Controller
{
    public function index()
    {
        $admins = Administrateur::select('id_admin', 'nom', 'prenom', 'email', 'tele')
                    ->orderBy('id_admin')
                    ->get();
        
        return response()->json($admins);
    }

    public function store(Request $request)
    {
        $validated = $request->validate([
            'nom' => 'required|string|max:255',
            'prenom' => 'required|string|max:255',
            'email' => 'required|email|unique:administrateur,email',
            'tele' => 'required|string|max:20',
            'mot_de_passe' => 'required|string|min:8'
        ]);

        $validated['mot_de_passe'] = Hash::make($validated['mot_de_passe']);

        $admin = Administrateur::create($validated);
        
        return response()->json($admin, 201);
    }

    public function update(Request $request, $id)
{
    try {
        $admin = Administrateur::findOrFail($id);
        
        $validated = $request->validate([
            'nom' => 'sometimes|string|max:255',
            'prenom' => 'sometimes|string|max:255',
            'email' => 'sometimes|email|unique:administrateur,email,'.$admin->id_admin.',id_admin',
            'tele' => 'sometimes|string|max:20',
            'mot_de_passe' => 'sometimes|string|min:8'
        ]);

        if (isset($validated['mot_de_passe'])) {
            $validated['mot_de_passe'] = Hash::make($validated['mot_de_passe']);
        }

        $admin->update($validated);
        
        return response()->json($admin);
    } catch (\Exception $e) {
        return response()->json([
            'message' => 'Update failed',
            'error' => $e->getMessage()
        ], 500);
    }
}

    public function destroy($id)
    {
        $admin = Administrateur::findOrFail($id);
        $admin->delete();
        
        return response()->json(['message' => 'Admin deleted successfully']);
    }
}
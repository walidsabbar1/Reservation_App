<?php

namespace App\Http\Controllers;

use App\Models\User;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Illuminate\Support\Facades\Hash;

class UserController extends Controller
{
    public function index()
    {
        $users = User::select('id', 'name', 'prenom', 'email', 'tele', 'created_at')
                    ->orderBy('created_at', 'desc')
                    ->get();
        
        return response()->json($users);
    }

    public function update(Request $request, $id)
    {
        $user = User::findOrFail($id);
        
        $validated = $request->validate([
            'name' => 'sometimes|string|max:255',
            'prenom' => 'sometimes|string|max:255',
            'email' => 'sometimes|email|unique:users,email,'.$user->id,
            'tele' => 'sometimes|string|max:20'
        ]);

        $user->update($validated);
        
        return response()->json($user);
    }


    public function destroy($id)
    {
        $user = User::findOrFail($id);
        $user->delete();
        
        return response()->json(['message' => 'User deleted successfully']);
    }

    public function destroyCurrentUser(Request $request)
{
    $user = $request->user();
    
    if (!Hash::check($request->password, $user->password)) {
        return response()->json(['error' => 'Mot de passe incorrect'], 401);
    }

    $user->delete();
    
    return response()->json(null, 204); // Retourne un statut 204 No Content
}

    /**
     * Met à jour le profil de l'utilisateur connecté
     */
    public function updateProfile(Request $request)
    {
        $user = $request->user();
        
        $validated = $request->validate([
            'prenom' => 'sometimes|string|max:255',
            'name' => 'sometimes|string|max:255',
            'email' => 'sometimes|email|unique:users,email,'.$user->id,
            'tele' => 'sometimes|string|max:20'
        ]);

        $user->update($validated);
        
        return response()->json($user);
    }
}
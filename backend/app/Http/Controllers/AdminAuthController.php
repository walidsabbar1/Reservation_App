<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Models\Administrateur;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Password;
use Illuminate\Auth\Events\PasswordReset;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Mail;
use App\Mail\PasswordAdminResetMail;
use Carbon\Carbon;


class AdminAuthController extends Controller
{
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required|string|min:8'
        ]);

        $admin = Administrateur::where('email', $request->email)->first();

        if (!$admin || !Hash::check($request->password, $admin->mot_de_passe)) {
            return response()->json([
                'message' => 'Invalid admin credentials'
            ], 401);
        }

        // Generate token
        $token = $admin->createToken('admin_auth_token')->plainTextToken;

        return response()->json([
            'token' => $token,
            'admin' => $admin->only(['id_admin', 'nom', 'prenom', 'email', 'tele']),
            'message' => 'Admin login successful'
        ]);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'message' => 'Admin logout successful'
        ]);
    }

     public function sendResetCode(Request $request)
    {
        $request->validate(['email' => 'required|email']);
        
        $admin = Administrateur::where('email', $request->email)->first();
        
        if (!$admin) {
            return response()->json([
                'success' => false,
                'message' => 'Aucun administrateur trouvé avec cette adresse email.'
            ], 404);
        }
        
        $code = Str::random(6); // Generate a 6-digit code
        $admin->code = $code;
        $admin->expires_at = Carbon::now()->addMinutes(5); // Code expires in 30 minutes
        $admin->save();
        
        // Send email with the code
        Mail::to($admin->email)->send(new PasswordAdminResetMail($code));
        
        return response()->json([
            'success' => true,
            'message' => 'Un code de vérification a été envoyé à votre adresse email administrateur'
        ]);
    }
    
    public function resetPassword(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'code' => 'required|string',
            'password' => 'required|string|min:8|confirmed',
        ]);
        
        $admin = Administrateur::where('email', $request->email)
            ->where('code', $request->code)
            ->where('expires_at', '>', Carbon::now())
            ->first();
            
        if (!$admin) {
            return response()->json([
                'success' => false,
                'message' => 'Code de vérification invalide ou expiré'
            ], 400);
        }
        
        $admin->mot_de_passe = Hash::make($request->password);
        $admin->code = null;
        $admin->expires_at = null;
        $admin->save();
        
        return response()->json([
            'success' => true,
            'message' => 'Mot de passe réinitialisé avec succès'
        ]);
    }
}
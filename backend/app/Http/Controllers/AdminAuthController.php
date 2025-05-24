<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Models\Administrateur;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Password;
use Illuminate\Auth\Events\PasswordReset;
use Illuminate\Support\Str;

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
                'message' => 'No admin found with this email'
            ], 404);
        }

        // Generate and save verification code (6 digits)
        $code = str_pad(mt_rand(0, 999999), 6, '0', STR_PAD_LEFT);
        $admin->verification_code = Hash::make($code);
        $admin->verification_code_expires_at = now()->addMinutes(30);
        $admin->save();

        // TODO: Send email with verification code
        // Mail::to($admin->email)->send(new AdminPasswordResetMail($code));

        return response()->json([
            'message' => 'Verification code sent to admin email'
        ]);
    }

    public function resetPassword(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'verification_code' => 'required|string',
            'new_password' => 'required|string|min:8|confirmed'
        ]);

        $admin = Administrateur::where('email', $request->email)->first();

        if (!$admin) {
            return response()->json([
                'message' => 'No admin found with this email'
            ], 404);
        }

        // Verify code
        if (!Hash::check($request->verification_code, $admin->verification_code)) {
            return response()->json([
                'message' => 'Invalid verification code'
            ], 400);
        }

        // Check if code is expired
        if ($admin->verification_code_expires_at < now()) {
            return response()->json([
                'message' => 'Verification code has expired'
            ], 400);
        }

        // Update password
        $admin->mot_de_passe = Hash::make($request->new_password);
        $admin->verification_code = null;
        $admin->verification_code_expires_at = null;
        $admin->save();

        // Invalidate all tokens
        $admin->tokens()->delete();

        return response()->json([
            'message' => 'Admin password reset successfully'
        ]);
    }
}
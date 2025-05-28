<?php

namespace App\Http\Controllers;

use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use App\Models\User;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Mail;
use App\Mail\PasswordResetMail;
use Carbon\Carbon;
use App\Mail\QrCodeMail;
use SimpleSoftwareIO\QrCode\Facades\QrCode;
class AuthController extends Controller
{
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required|string|min:8'
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            return response()->json([
                'message' => 'Identifiants invalides'
            ], 401);
        }

        // Generate token
        $token = $user->createToken('auth_token')->plainTextToken;

        return response()->json([
            'token' => $token,
             'user' => $user->only(['id', 'name', 'prenom', 'email', 'tele']),
            'message' => 'Connexion réussie'
        ]);
    }

    public function logout(Request $request)
    {
        $request->user()->currentAccessToken()->delete();

        return response()->json([
            'message' => 'Déconnexion réussie'
        ]);
    }
     public function register(Request $request)
{
    $validated = $request->validate([
        'name' => 'required|string|max:255',
        'prenom' => 'required|string|max:255',
        'email' => 'required|string|email|max:255|unique:users',
        'password' => 'required|string|min:8|confirmed',
    ]);

    // Generate a unique token for QR code that includes email
    $tokenData = [
        'email' => $validated['email'],
        'token' => Str::random(40),
        'timestamp' => time()
    ];
    
    $qrToken = base64_encode(json_encode($tokenData));
    $now = Carbon::now();

    $user = User::create([
        'name' => $validated['name'],
        'prenom' => $validated['prenom'],
        'email' => $validated['email'],
        'password' => $validated['password'],
        'qr_code_token' => $qrToken,
        'qr_code_generated_at' => $now
    ]);

    // Send email with QR code
    Mail::to($user->email)->send(new QrCodeMail($qrToken, $user->name));

    return response()->json([
        'message' => 'Inscription réussie',
        'user' => $user,
        'qr_token' => $qrToken
    ], 201);
}

      public function sendResetCode(Request $request)
    {
        $request->validate(['email' => 'required|email']);

        $user = User::where('email', $request->email)->first();

        if (!$user) {
            return response()->json(['message' => 'Email non trouvé'], 404);
        }

        // Generate 6-digit code
        $code = str_pad(random_int(0, 999999), 6, '0', STR_PAD_LEFT);
        $expiresAt = Carbon::now()->addMinutes(5);

        $user->update([
            'reset_code' => $code,
            'reset_code_expires_at' => $expiresAt
        ]);

        // Send email
        Mail::to($user->email)->send(new PasswordResetMail($code));

        return response()->json(['message' => 'Code envoyé avec succès']);
    }

    public function resetPassword(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'code' => 'required|string|size:6',
            'new_password' => 'required|string|min:8|confirmed'
        ]);

        $user = User::where('email', $request->email)
                   ->where('reset_code', $request->code)
                   ->where('reset_code_expires_at', '>', Carbon::now())
                   ->first();

        if (!$user) {
            return response()->json(['message' => 'Code invalide ou expiré'], 400);
        }

        $user->update([
            'password' => $request->new_password,
            'reset_code' => null,
            'reset_code_expires_at' => null
        ]);

        return response()->json(['message' => 'Mot de passe réinitialisé avec succès']);
    }



    // Add this new method for QR code login
    // public function qrCodeLogin(Request $request)
    // {
    //     $request->validate([
    //         'qr_token' => 'required|string'
    //     ]);

    //     $user = User::where('qr_code_token', $request->qr_token)->first();

    //     if (!$user) {
    //         return response()->json([
    //             'message' => 'QR code invalide'
    //         ], 401);
    //     }

    //     // Generate token
    //     $token = $user->createToken('auth_token')->plainTextToken;
        
    //     // Update last login time
    //     $user->update(['last_login_at' => Carbon::now()]);

    //     return response()->json([
    //         'token' => $token,
    //         'user' => $user->only(['id', 'name', 'prenom', 'email', 'tele']),
    //         'message' => 'Connexion réussie'
    //     ]);
    // }

public function qrLogin(Request $request)
{
    $request->validate([
        'qr_token' => 'required|string',
        'email' => 'required|email'
    ]);

    try {
        // Decode the QR token to get email and token
        $decodedData = json_decode(base64_decode($request->qr_token), true);
        
        if (!$decodedData) {
            return response()->json([
                'message' => 'Format de QR code invalide'
            ], 401);
        }

        if (!isset($decodedData['email']) || !isset($decodedData['token'])) {
            return response()->json([
                'message' => 'QR code invalide'
            ], 401);
        }

        // Verify that the email in the QR code matches the provided email
        if ($decodedData['email'] !== $request->email) {
            return response()->json([
                'message' => 'Email ne correspond pas au QR code'
            ], 401);
        }

        $user = User::where('email', $request->email)
                   ->where('qr_code_token', $request->qr_token)
                   ->first();

        if (!$user) {
            return response()->json([
                'message' => 'QR code invalide'
            ], 401);
        }

        // Check if QR code is expired (15 minutes)
        if (!$user->qr_code_generated_at || Carbon::parse($user->qr_code_generated_at)->diffInMinutes(Carbon::now()) > 15) {
            return response()->json([
                'message' => 'QR code expiré'
            ], 401);
        }

        $token = $user->createToken('auth_token')->plainTextToken;

        // Update last login time
        $user->update(['last_login_at' => Carbon::now()]);

        return response()->json([
            'token' => $token,
            'user' => $user->only(['id', 'name', 'prenom', 'email', 'tele']),
            'message' => 'Connexion réussie'
        ]);
    } catch (\Exception $e) {
        \Log::error('QR Login Error: ' . $e->getMessage());
        return response()->json([
            'message' => 'Erreur lors de la lecture du QR code'
        ], 401);
    }
}



}
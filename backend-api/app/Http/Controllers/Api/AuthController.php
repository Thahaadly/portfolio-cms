<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class AuthController extends Controller
{
    public function login(Request $request)
    {
        // 1. Validasi inputan harus diisi
        $request->validate([
            'email' => 'required|email',
            'password' => 'required',
        ]);

        // 2. Cek apakah email dan password cocok di database
        if (Auth::attempt(['email' => $request->email, 'password' => $request->password])) {
            /** @var \App\Models\User $user */
            $user = Auth::user();
            
            // 3. Buatkan tiket/kunci masuk (Token API)
            $token = $user->createToken('auth_token')->plainTextToken;

            return response()->json([
                'success' => true,
                'message' => 'Login Berhasil!',
                'data'    => $user,
                'token'   => $token
            ], 200);
        }

        // 4. Kalau gagal login
        return response()->json([
            'success' => false,
            'message' => 'Email atau Password salah!',
        ], 401);
    }
}
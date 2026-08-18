<?php

namespace App\Http\Middleware;

use Closure;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;
use Symfony\Component\HttpFoundation\Response;

class EnsureNotDemoUser
{
    /**
     * Handle an incoming request.
     *
     * @param  \Closure(\Illuminate\Http\Request): (\Symfony\Component\HttpFoundation\Response)  $next
     */
    public function handle(Request $request, Closure $next): Response
    {
        $user = Auth::user();
        
        if ($user && $user->email === 'demo@thaha.com') {
            return response()->json([
                'success' => false,
                'message' => 'Aksi ditolak: Anda menggunakan mode Demo (Read-Only). Anda tidak diizinkan mengubah data portofolio asli.'
            ], 403);
        }

        return $next($request);
    }
}

<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\ProjectController;
use App\Http\Controllers\Api\AuthController;

// --- JALUR PUBLIK (Tanpa Token) ---
Route::post('/login', [AuthController::class, 'login']);
Route::get('/projects', [ProjectController::class, 'index']); // Pengunjung melihat daftar proyek
Route::get('/projects/{id}', [ProjectController::class, 'show']); // Pengunjung melihat detail proyek

// --- JALUR RAHASIA ADMIN (Wajib bawa Token) ---
Route::middleware(['auth:sanctum', 'not.demo'])->group(function () {
    Route::post('/projects', [ProjectController::class, 'store']);    // Tambah proyek
    Route::put('/projects/{id}', [ProjectController::class, 'update']);     // Edit proyek
    Route::delete('/projects/{id}', [ProjectController::class, 'destroy']); // Hapus proyek
});
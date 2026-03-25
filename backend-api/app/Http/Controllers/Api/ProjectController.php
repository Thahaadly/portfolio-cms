<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\Project;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Auth;

class ProjectController extends Controller
{
    public function index()
    {
        // Mengambil semua data proyek dari database, diurutkan dari yang terbaru
        $projects = Project::latest()->get();

        // Mengembalikan data dalam format JSON yang mudah dibaca oleh React
        return response()->json([
            'success' => true,
            'message' => 'Daftar Data Portofolio',
            'data'    => $projects
        ], 200);
    }

    // Fungsi untuk melihat detail satu proyek (publik)
    public function show($id)
    {
        $project = Project::find($id);

        if (!$project) {
            return response()->json([
                'success' => false,
                'message' => 'Proyek tidak ditemukan!'
            ], 404);
        }

        return response()->json([
            'success' => true,
            'message' => 'Detail Data Proyek',
            'data' => $project,
        ], 200);
    }

    // Fungsi untuk menambah proyek baru
    public function store(Request $request)
    {
        $user = Auth::user();
        if ($user && $user->email === 'demo@thaha.com') {
            return response()->json([
                'message' => 'Aksi ditolak: Anda menggunakan mode Demo (Read-Only). Anda tidak diizinkan mengubah data portofolio asli.'
            ], 403);
        }

        // 1. Validasi data yang dikirim (sesuaikan dengan kolom di tabel projects kamu)
        $request->validate([
            'title'       => 'required|string',
            'description' => 'required|string',
            'image'       => 'nullable|string|max:2048',
            'tech_stack'  => 'nullable|string|max:255',
        ]);

        // 2. Simpan ke database
        $project = Project::create([
            'title'       => $request->title,
            'description' => $request->description,
            'image'       => $request->image,
            'tech_stack'  => $request->tech_stack,
        ]);

        // 3. Kembalikan respons sukses
        return response()->json([
            'success' => true,
            'message' => 'Proyek baru berhasil ditambahkan!',
            'data'    => $project
        ], 201);
    }
    // Fungsi untuk Mengedit/Update Proyek
    public function update(Request $request, $id)
    {
        $user = Auth::user();
        if ($user && $user->email === 'demo@thaha.com') {
            return response()->json([
                'message' => 'Aksi ditolak: Anda menggunakan mode Demo (Read-Only). Anda tidak diizinkan mengubah data portofolio asli.'
            ], 403);
        }

        $project = Project::find($id); // Cari proyek berdasarkan ID

        // Kalau proyeknya tidak ada di database
        if (!$project) {
            return response()->json(['message' => 'Proyek tidak ditemukan!'], 404);
        }

        $request->validate([
            'title'       => 'required|string',
            'description' => 'required|string',
            'image'       => 'nullable|string|max:2048',
            'tech_stack'  => 'nullable|string|max:255',
        ]);

        // Simpan perubahan
        $project->update([
            'title'       => $request->title,
            'description' => $request->description,
            'image'       => $request->image,
            'tech_stack'  => $request->tech_stack,
        ]);

        return response()->json([
            'success' => true,
            'message' => 'Proyek berhasil diupdate!',
            'data'    => $project
        ]);
    }

    // Fungsi untuk Menghapus Proyek
    public function destroy($id)
    {
        $user = Auth::user();
        if ($user && $user->email === 'demo@thaha.com') {
            return response()->json([
                'message' => 'Aksi ditolak: Anda menggunakan mode Demo (Read-Only). Anda tidak diizinkan mengubah data portofolio asli.'
            ], 403);
        }

        $project = Project::find($id);

        if (!$project) {
            return response()->json(['message' => 'Proyek tidak ditemukan!'], 404);
        }

        $project->delete(); // Eksekusi hapus

        return response()->json([
            'success' => true,
            'message' => 'Proyek berhasil dihapus!'
        ]);
    }
}
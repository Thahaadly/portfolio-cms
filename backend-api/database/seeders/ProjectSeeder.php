<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use App\Models\Project; // Memanggil model Project

class ProjectSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $projects = [
            [
                'title' => 'NLP: Klasifikasi Teks Laporan Bencana Alam',
                'description' => 'Membangun model pemrosesan bahasa alami (NLP) untuk mengklasifikasikan 9.000 data teks laporan bencana. Melakukan fine-tuning pada model XLM-RoBERTa yang menghasilkan Akurasi 84,33% dan F1-Score 84,37%.',
            ],
            [
                'title' => 'Data Analysis & Clustering: Statistik Pemain NBA',
                'description' => 'Mengeksplorasi dataset berisi 213 metrik statistik pemain NBA. Mengimplementasikan algoritma K-Means Clustering untuk mengelompokkan profil performa pemain dengan hasil Silhouette Score 0,3 (K=5).',
            ],
            [
                'title' => 'EDA & Visualization: Brazilian E-Commerce (Olist)',
                'description' => 'Melakukan pembersihan data dan Exploratory Data Analysis (EDA) pada dataset publik e-commerce Olist untuk menggali insight bisnis dan memvisualisasikan tren penjualan.',
            ],
            [
                'title' => 'Data Analysis & Visualization: Tren Pasar Otomotif',
                'description' => 'Menganalisis dan memvisualisasikan data tren pasar otomotif untuk mengidentifikasi pola penjualan dan preferensi konsumen.',
            ],
            [
                'title' => 'Sistem Informasi Web Arsip Internal BPPKS',
                'description' => 'Merancang sistem informasi berbasis web untuk mendigitalisasi dokumen instansi. Membangun struktur database relasional MySQL untuk keamanan dan kemudahan akses data.',
            ],
            [
                'title' => 'Frontend Development: React & React Native',
                'description' => 'Mempelajari dan mengimplementasikan fondasi pengembangan antarmuka pengguna (UI) modern untuk platform Web dan Mobile (cross-platform) melalui program intensif di Hacktiv Teknologi Indonesia.',
            ],
            [
                'title' => 'Fullstack Creative Portfolio & Interaktif CMS',
                'description' => 'Membangun web portofolio SPA menggunakan React JS dan Tailwind CSS, terintegrasi dengan backend Laravel untuk menyediakan sistem CMS rahasia berbasis Role-Based Access Control.',
            ],
            [
                'title' => 'Web Movie: TMovie (React)',
                'description' => 'Membangun website katalog film dengan React yang menampilkan daftar film, pencarian, serta layout card modern untuk menelusuri film favorit.',
            ],
            [
                'title' => 'Web Shopping: Clothing Store (React + API)',
                'description' => 'Membangun landing page dan katalog belanja online menggunakan React yang terintegrasi API untuk menampilkan data produk secara dinamis.',
            ],
            [
                'title' => 'Aplikasi Android Hotel Booking (React Native)',
                'description' => 'Mengembangkan aplikasi mobile Android berbasis React Native untuk menampilkan rekomendasi hotel, favorit, dan alur reservasi sederhana.',
            ],
            [
                'title' => 'Web Berita Covid News (React + API)',
                'description' => 'Membangun portal berita bertema Covid menggunakan React dan API, lengkap dengan fitur kategori, bookmark, dan daftar berita terbaru.',
            ],
            [
                'title' => 'Web Portfolio Pribadi (React)',
                'description' => 'Membangun website portfolio pribadi dengan React untuk menampilkan profil, skill, pengalaman, serta showcase project secara interaktif.',
            ],
        ];

        // Bersihkan data ganda berdasarkan title, simpan hanya record pertama.
        $duplicateTitles = Project::query()
            ->select('title')
            ->groupBy('title')
            ->havingRaw('COUNT(*) > 1')
            ->pluck('title');

        foreach ($duplicateTitles as $title) {
            $keepId = Project::query()->where('title', $title)->orderBy('id')->value('id');

            Project::query()
                ->where('title', $title)
                ->where('id', '!=', $keepId)
                ->delete();
        }

        // Pastikan seeder tidak membuat duplikasi saat dijalankan berkali-kali.
        foreach ($projects as $project) {
            Project::query()->updateOrCreate(
                ['title' => $project['title']],
                ['description' => $project['description']]
            );
        }
    }
}
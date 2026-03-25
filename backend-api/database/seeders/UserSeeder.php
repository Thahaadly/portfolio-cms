<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User;
use Illuminate\Support\Facades\Hash;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        User::create([
            'name' => 'Thaha Wafiq',
            'email' => 'admin@thaha.com',
            'password' => Hash::make('password123'), // Ini password login kamu nanti
        ]);
    }
}
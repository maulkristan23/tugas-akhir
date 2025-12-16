<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\User; // <--- Jangan lupa import Model User
use Illuminate\Support\Facades\Hash; // <--- Import Hash untuk password

class UserSeeder extends Seeder
{
    public function run(): void
    {
        // Membuat 1 Akun Admin Tetap
        User::create([
            'name' => 'Super Admin',
            'email' => 'admin@usm.ac.id',
            'password' => Hash::make('password123'), // Password aman
        ]);
        
        // Membuat 1 Akun Mahasiswa Tetap
        User::create([
            'name' => 'Mahasiswa Test',
            'email' => 'mhs@usm.ac.id',
            'password' => Hash::make('12345678'),
        ]);
    }
}
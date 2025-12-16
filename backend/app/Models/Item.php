<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory; 
use Illuminate\Database\Eloquent\Model;

class Item extends Model
{
    use HasFactory;

    // Kita harus mendefinisikan kolom mana saja yang boleh diisi user
    protected $fillable = [
        'nama',
        'deskripsi',
        'jumlah',
        'satuan',
    ];
}
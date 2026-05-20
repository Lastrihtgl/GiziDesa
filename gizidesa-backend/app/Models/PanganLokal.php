<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class PanganLokal extends Model
{
    use HasFactory;

    protected $table = 'pangan_lokals';

    protected $fillable = [
        'nama_pangan',
        'kategori',
        'manfaat_gizi',
        'kandungan_utama',
        'estimasi_harga',
        'satuan_harga',
        'cara_pemanfaatan',
        'is_active',
    ];

    protected $casts = [
        'estimasi_harga' => 'decimal:2',
        'is_active' => 'boolean',
    ];
}
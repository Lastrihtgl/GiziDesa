<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class Intervensi extends Model
{
    use HasFactory;

    protected $table = 'intervensis';

    protected $fillable = [
        'wilayah_id',
        'periode',
        'jenis_intervensi',
        'judul',
        'deskripsi',
        'tanggal_intervensi',
        'status',
        'hasil_intervensi',
        'catatan',
        'created_by',
    ];

    protected $casts = [
        'tanggal_intervensi' => 'date',
    ];

    public function wilayah(): BelongsTo
    {
        return $this->belongsTo(Wilayah::class);
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }
}
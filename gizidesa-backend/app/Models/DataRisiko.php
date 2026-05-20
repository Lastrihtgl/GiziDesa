<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;
use Illuminate\Database\Eloquent\Relations\HasOne;

class DataRisiko extends Model
{
    use HasFactory;

    protected $table = 'data_risikos';

    protected $fillable = [
        'wilayah_id',
        'periode',
        'jumlah_ibu_hamil',
        'jumlah_ibu_hamil_kek',
        'jumlah_ibu_hamil_anc_tidak_rutin',
        'akses_air_bersih',
        'kondisi_sanitasi',
        'tingkat_ekonomi',
        'akses_layanan_kesehatan',
        'pemanfaatan_pangan_lokal',
        'catatan',
        'created_by',
    ];

    public function wilayah(): BelongsTo
    {
        return $this->belongsTo(Wilayah::class);
    }

    public function creator(): BelongsTo
    {
        return $this->belongsTo(User::class, 'created_by');
    }

    public function indeksRisiko(): HasOne
    {
        return $this->hasOne(IndeksRisiko::class);
    }
}
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\BelongsTo;

class IndeksRisiko extends Model
{
    use HasFactory;

    protected $table = 'indeks_risikos';

    protected $fillable = [
        'data_risiko_id',
        'wilayah_id',
        'periode',
        'skor_irs',
        'kategori_risiko',
        'faktor_dominan',
        'detail_skor',
        'rekomendasi_awal',
    ];

    protected $casts = [
        'skor_irs' => 'decimal:2',
        'detail_skor' => 'array',
    ];

    public function dataRisiko(): BelongsTo
    {
        return $this->belongsTo(DataRisiko::class);
    }

    public function wilayah(): BelongsTo
    {
        return $this->belongsTo(Wilayah::class);
    }
}
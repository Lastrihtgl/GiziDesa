<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;
use Illuminate\Database\Eloquent\Relations\HasMany;
use App\Models\Intervensi;

class Wilayah extends Model
{
    use HasFactory;

    protected $table = 'wilayah';

    protected $fillable = [
        'nama_dusun',
        'nama_rt',
        'kode_wilayah',
        'keterangan',
    ];

    public function dataRisikos(): HasMany
    {
        return $this->hasMany(DataRisiko::class);
    }

    public function intervensis(): HasMany
    {
        return $this->hasMany(Intervensi::class);
    }
}
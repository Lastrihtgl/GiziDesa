<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class PanganLokalResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'nama_pangan' => $this->nama_pangan,
            'kategori' => $this->kategori,
            'manfaat_gizi' => $this->manfaat_gizi,
            'kandungan_utama' => $this->kandungan_utama,
            'estimasi_harga' => $this->estimasi_harga,
            'satuan_harga' => $this->satuan_harga,
            'cara_pemanfaatan' => $this->cara_pemanfaatan,
            'is_active' => $this->is_active,
            'created_at' => $this->created_at?->format('Y-m-d H:i:s'),
            'updated_at' => $this->updated_at?->format('Y-m-d H:i:s'),
        ];
    }
}
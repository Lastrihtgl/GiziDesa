<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class IntervensiResource extends JsonResource
{
    public function toArray(Request $request): array
    {
        return [
            'id' => $this->id,
            'wilayah' => [
                'id' => $this->wilayah?->id,
                'nama_dusun' => $this->wilayah?->nama_dusun,
                'nama_rt' => $this->wilayah?->nama_rt,
                'kode_wilayah' => $this->wilayah?->kode_wilayah,
            ],
            'periode' => $this->periode,
            'jenis_intervensi' => $this->jenis_intervensi,
            'judul' => $this->judul,
            'deskripsi' => $this->deskripsi,
            'tanggal_intervensi' => $this->tanggal_intervensi?->format('Y-m-d'),
            'status' => $this->status,
            'hasil_intervensi' => $this->hasil_intervensi,
            'catatan' => $this->catatan,
            'created_by' => [
                'id' => $this->creator?->id,
                'name' => $this->creator?->name,
                'role' => $this->creator?->role,
            ],
            'created_at' => $this->created_at?->format('Y-m-d H:i:s'),
            'updated_at' => $this->updated_at?->format('Y-m-d H:i:s'),
        ];
    }
}
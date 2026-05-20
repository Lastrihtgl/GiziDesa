<?php

namespace App\Http\Resources;

use Illuminate\Http\Request;
use Illuminate\Http\Resources\Json\JsonResource;

class DataRisikoResource extends JsonResource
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
            'indikator' => [
                'jumlah_ibu_hamil' => $this->jumlah_ibu_hamil,
                'jumlah_ibu_hamil_kek' => $this->jumlah_ibu_hamil_kek,
                'jumlah_ibu_hamil_anc_tidak_rutin' => $this->jumlah_ibu_hamil_anc_tidak_rutin,
                'akses_air_bersih' => $this->akses_air_bersih,
                'kondisi_sanitasi' => $this->kondisi_sanitasi,
                'tingkat_ekonomi' => $this->tingkat_ekonomi,
                'akses_layanan_kesehatan' => $this->akses_layanan_kesehatan,
                'pemanfaatan_pangan_lokal' => $this->pemanfaatan_pangan_lokal,
            ],
            'irs' => $this->indeksRisiko ? [
                'skor_irs' => $this->indeksRisiko->skor_irs,
                'kategori_risiko' => $this->indeksRisiko->kategori_risiko,
                'faktor_dominan' => $this->indeksRisiko->faktor_dominan,
                'detail_skor' => $this->indeksRisiko->detail_skor,
                'rekomendasi_awal' => $this->indeksRisiko->rekomendasi_awal,
            ] : null,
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
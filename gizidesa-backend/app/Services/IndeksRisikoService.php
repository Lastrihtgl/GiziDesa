<?php

namespace App\Services;

use App\Models\DataRisiko;
use App\Models\IndeksRisiko;

class IndeksRisikoService
{
    public function hitungDanSimpan(DataRisiko $dataRisiko): IndeksRisiko
    {
        $detailSkor = $this->hitungDetailSkor($dataRisiko);

        $skorIrs = array_sum($detailSkor);

        $kategoriRisiko = $this->tentukanKategori($skorIrs);
        $faktorDominan = $this->tentukanFaktorDominan($detailSkor);
        $rekomendasiAwal = $this->buatRekomendasi($faktorDominan);

        return IndeksRisiko::updateOrCreate(
            [
                'data_risiko_id' => $dataRisiko->id,
            ],
            [
                'wilayah_id' => $dataRisiko->wilayah_id,
                'periode' => $dataRisiko->periode,
                'skor_irs' => $skorIrs,
                'kategori_risiko' => $kategoriRisiko,
                'faktor_dominan' => $faktorDominan,
                'detail_skor' => $detailSkor,
                'rekomendasi_awal' => $rekomendasiAwal,
            ]
        );
    }

    private function hitungDetailSkor(DataRisiko $dataRisiko): array
    {
        return [
            'ibu_hamil_kek' => $this->skorIbuHamilKek($dataRisiko) * 0.20,
            'anc_tidak_rutin' => $this->skorAncTidakRutin($dataRisiko) * 0.15,
            'air_bersih' => $this->skorKategori($dataRisiko->akses_air_bersih, [
                'baik' => 0,
                'cukup' => 50,
                'buruk' => 100,
            ]) * 0.15,
            'sanitasi' => $this->skorKategori($dataRisiko->kondisi_sanitasi, [
                'baik' => 0,
                'cukup' => 50,
                'buruk' => 100,
            ]) * 0.20,
            'ekonomi' => $this->skorKategori($dataRisiko->tingkat_ekonomi, [
                'tinggi' => 0,
                'sedang' => 50,
                'rendah' => 100,
            ]) * 0.15,
            'akses_layanan' => $this->skorKategori($dataRisiko->akses_layanan_kesehatan, [
                'mudah' => 0,
                'sedang' => 50,
                'sulit' => 100,
            ]) * 0.10,
            'pangan_lokal' => $this->skorKategori($dataRisiko->pemanfaatan_pangan_lokal, [
                'baik' => 0,
                'cukup' => 50,
                'kurang' => 100,
            ]) * 0.05,
        ];
    }

    private function skorIbuHamilKek(DataRisiko $dataRisiko): float
    {
        if ($dataRisiko->jumlah_ibu_hamil === 0) {
            return 0;
        }

        return min(($dataRisiko->jumlah_ibu_hamil_kek / $dataRisiko->jumlah_ibu_hamil) * 100, 100);
    }

    private function skorAncTidakRutin(DataRisiko $dataRisiko): float
    {
        if ($dataRisiko->jumlah_ibu_hamil === 0) {
            return 0;
        }

        return min(($dataRisiko->jumlah_ibu_hamil_anc_tidak_rutin / $dataRisiko->jumlah_ibu_hamil) * 100, 100);
    }

    private function skorKategori(string $nilai, array $pemetaan): float
    {
        return $pemetaan[$nilai] ?? 0;
    }

    private function tentukanKategori(float $skorIrs): string
    {
        if ($skorIrs <= 39) {
            return 'rendah';
        }

        if ($skorIrs <= 69) {
            return 'sedang';
        }

        return 'tinggi';
    }

    private function tentukanFaktorDominan(array $detailSkor): string
    {
        arsort($detailSkor);

        return array_key_first($detailSkor);
    }

    private function buatRekomendasi(?string $faktorDominan): string
    {
        return match ($faktorDominan) {
            'ibu_hamil_kek' => 'Prioritaskan pendampingan ibu hamil KEK, edukasi gizi, dan pemantauan konsumsi makanan bergizi.',
            'anc_tidak_rutin' => 'Lakukan pengingat ANC, kunjungan kader, dan koordinasi dengan bidan desa.',
            'air_bersih' => 'Prioritaskan edukasi penggunaan air bersih dan pemetaan keluarga dengan akses air minum kurang layak.',
            'sanitasi' => 'Prioritaskan edukasi PHBS, pendataan jamban, dan intervensi sanitasi lingkungan.',
            'ekonomi' => 'Koordinasikan bantuan sosial, dukungan pangan, dan pemantauan keluarga rentan.',
            'akses_layanan' => 'Perkuat kunjungan kader dan koordinasi layanan kesehatan terdekat.',
            'pangan_lokal' => 'Dorong edukasi pangan lokal bergizi seperti ikan, daun kelor, ubi lokal, tempe, dan bahan pangan setempat.',
            default => 'Lakukan pemantauan berkala dan validasi kondisi wilayah bersama kader, bidan, dan perangkat desa.',
        };
    }
}
<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\DataRisiko;
use App\Models\IndeksRisiko;
use App\Models\Intervensi;
use App\Models\PanganLokal;
use App\Models\Wilayah;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class LaporanController extends Controller
{
    public function ringkasan(Request $request): JsonResponse
    {
        $periode = $request->get('periode');

        $indeksQuery = IndeksRisiko::with('wilayah');

        if ($periode) {
            $indeksQuery->where('periode', $periode);
        }

        $indeksRisikos = $indeksQuery
            ->orderByDesc('skor_irs')
            ->get();

        $intervensiQuery = Intervensi::with('wilayah');

        if ($periode) {
            $intervensiQuery->where('periode', $periode);
        }

        $intervensis = $intervensiQuery
            ->latest('tanggal_intervensi')
            ->get();

        $dataRisikoQuery = DataRisiko::query();

        if ($periode) {
            $dataRisikoQuery->where('periode', $periode);
        }

        $totalDataRisiko = $dataRisikoQuery->count();

        $ringkasanRisiko = [
            'rendah' => $indeksRisikos->where('kategori_risiko', 'rendah')->count(),
            'sedang' => $indeksRisikos->where('kategori_risiko', 'sedang')->count(),
            'tinggi' => $indeksRisikos->where('kategori_risiko', 'tinggi')->count(),
        ];

        $wilayahPrioritas = $indeksRisikos
            ->take(10)
            ->map(function ($item) {
                return [
                    'wilayah_id' => $item->wilayah_id,
                    'nama_dusun' => $item->wilayah?->nama_dusun,
                    'nama_rt' => $item->wilayah?->nama_rt,
                    'kode_wilayah' => $item->wilayah?->kode_wilayah,
                    'periode' => $item->periode,
                    'skor_irs' => $item->skor_irs,
                    'kategori_risiko' => $item->kategori_risiko,
                    'faktor_dominan' => $item->faktor_dominan,
                    'rekomendasi_awal' => $item->rekomendasi_awal,
                ];
            })
            ->values();

        $rekapFaktorDominan = $indeksRisikos
            ->groupBy('faktor_dominan')
            ->map(function ($items, $faktor) {
                return [
                    'faktor' => $faktor,
                    'jumlah' => $items->count(),
                ];
            })
            ->sortByDesc('jumlah')
            ->values();

        $rekapIntervensiStatus = $intervensis
            ->groupBy('status')
            ->map(function ($items, $status) {
                return [
                    'status' => $status,
                    'jumlah' => $items->count(),
                ];
            })
            ->values();

        $rekapIntervensiJenis = $intervensis
            ->groupBy('jenis_intervensi')
            ->map(function ($items, $jenis) {
                return [
                    'jenis_intervensi' => $jenis,
                    'jumlah' => $items->count(),
                ];
            })
            ->sortByDesc('jumlah')
            ->values();

        return response()->json([
            'message' => 'Laporan ringkasan berhasil diambil.',
            'data' => [
                'periode' => $periode ?? 'semua_periode',
                'statistik_umum' => [
                    'total_wilayah' => Wilayah::count(),
                    'total_data_risiko' => $totalDataRisiko,
                    'total_indeks_risiko' => $indeksRisikos->count(),
                    'total_intervensi' => $intervensis->count(),
                    'total_pangan_lokal_aktif' => PanganLokal::where('is_active', true)->count(),
                ],
                'ringkasan_risiko' => $ringkasanRisiko,
                'wilayah_prioritas' => $wilayahPrioritas,
                'rekap_faktor_dominan' => $rekapFaktorDominan,
                'rekap_intervensi_status' => $rekapIntervensiStatus,
                'rekap_intervensi_jenis' => $rekapIntervensiJenis,
            ],
        ]);
    }

    public function detailWilayah(Request $request, Wilayah $wilayah): JsonResponse
    {
        $periode = $request->get('periode');

        $dataRisikoQuery = $wilayah->dataRisikos()
            ->with(['creator', 'indeksRisiko']);

        if ($periode) {
            $dataRisikoQuery->where('periode', $periode);
        }

        $dataRisikos = $dataRisikoQuery
            ->latest()
            ->get();

        $intervensiQuery = $wilayah->intervensis()
            ->with('creator');

        if ($periode) {
            $intervensiQuery->where('periode', $periode);
        }

        $intervensis = $intervensiQuery
            ->latest('tanggal_intervensi')
            ->get();

        return response()->json([
            'message' => 'Laporan detail wilayah berhasil diambil.',
            'data' => [
                'periode' => $periode ?? 'semua_periode',
                'wilayah' => [
                    'id' => $wilayah->id,
                    'nama_dusun' => $wilayah->nama_dusun,
                    'nama_rt' => $wilayah->nama_rt,
                    'kode_wilayah' => $wilayah->kode_wilayah,
                    'keterangan' => $wilayah->keterangan,
                ],
                'data_risiko' => $dataRisikos->map(function ($item) {
                    return [
                        'id' => $item->id,
                        'periode' => $item->periode,
                        'jumlah_ibu_hamil' => $item->jumlah_ibu_hamil,
                        'jumlah_ibu_hamil_kek' => $item->jumlah_ibu_hamil_kek,
                        'jumlah_ibu_hamil_anc_tidak_rutin' => $item->jumlah_ibu_hamil_anc_tidak_rutin,
                        'akses_air_bersih' => $item->akses_air_bersih,
                        'kondisi_sanitasi' => $item->kondisi_sanitasi,
                        'tingkat_ekonomi' => $item->tingkat_ekonomi,
                        'akses_layanan_kesehatan' => $item->akses_layanan_kesehatan,
                        'pemanfaatan_pangan_lokal' => $item->pemanfaatan_pangan_lokal,
                        'catatan' => $item->catatan,
                        'irs' => $item->indeksRisiko ? [
                            'skor_irs' => $item->indeksRisiko->skor_irs,
                            'kategori_risiko' => $item->indeksRisiko->kategori_risiko,
                            'faktor_dominan' => $item->indeksRisiko->faktor_dominan,
                            'rekomendasi_awal' => $item->indeksRisiko->rekomendasi_awal,
                        ] : null,
                    ];
                })->values(),
                'intervensi' => $intervensis->map(function ($item) {
                    return [
                        'id' => $item->id,
                        'periode' => $item->periode,
                        'jenis_intervensi' => $item->jenis_intervensi,
                        'judul' => $item->judul,
                        'tanggal_intervensi' => $item->tanggal_intervensi?->format('Y-m-d'),
                        'status' => $item->status,
                        'hasil_intervensi' => $item->hasil_intervensi,
                        'catatan' => $item->catatan,
                    ];
                })->values(),
            ],
        ]);
    }
}
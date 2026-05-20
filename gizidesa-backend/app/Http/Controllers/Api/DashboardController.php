<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Models\IndeksRisiko;
use App\Models\Wilayah;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class DashboardController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $periode = $request->get('periode');

        $query = IndeksRisiko::with('wilayah');

        if ($periode) {
            $query->where('periode', $periode);
        }

        $indeksRisikos = $query
            ->orderByDesc('skor_irs')
            ->get();

        $totalWilayah = Wilayah::count();
        $totalDataRisiko = $indeksRisikos->count();

        $jumlahRisikoRendah = $indeksRisikos
            ->where('kategori_risiko', 'rendah')
            ->count();

        $jumlahRisikoSedang = $indeksRisikos
            ->where('kategori_risiko', 'sedang')
            ->count();

        $jumlahRisikoTinggi = $indeksRisikos
            ->where('kategori_risiko', 'tinggi')
            ->count();

        $wilayahPrioritas = $indeksRisikos
            ->take(5)
            ->map(function ($item) {
                return [
                    'id' => $item->id,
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

        $faktorDominan = $indeksRisikos
            ->groupBy('faktor_dominan')
            ->map(function ($items, $faktor) {
                return [
                    'faktor' => $faktor,
                    'jumlah' => $items->count(),
                ];
            })
            ->sortByDesc('jumlah')
            ->values();

        return response()->json([
            'message' => 'Dashboard prioritas wilayah berhasil diambil.',
            'data' => [
                'periode' => $periode ?? 'semua_periode',
                'ringkasan' => [
                    'total_wilayah' => $totalWilayah,
                    'total_data_risiko' => $totalDataRisiko,
                    'risiko_rendah' => $jumlahRisikoRendah,
                    'risiko_sedang' => $jumlahRisikoSedang,
                    'risiko_tinggi' => $jumlahRisikoTinggi,
                ],
                'wilayah_prioritas' => $wilayahPrioritas,
                'faktor_dominan' => $faktorDominan,
            ],
        ]);
    }
}
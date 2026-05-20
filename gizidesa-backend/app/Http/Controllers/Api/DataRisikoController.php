<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\DataRisikoRequest;
use App\Http\Resources\DataRisikoResource;
use App\Models\DataRisiko;
use App\Services\IndeksRisikoService;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class DataRisikoController extends Controller
{
    /**
     * Menampilkan daftar data risiko.
     * 
     * Data dapat difilter berdasarkan wilayah_id dan periode.
     * Endpoint ini boleh diakses oleh admin_desa, kader_posyandu, dan bidan_desa.
     */
    public function index(Request $request): JsonResponse
    {
        $dataRisikos = DataRisiko::with(['wilayah', 'creator', 'indeksRisiko'])
            ->when($request->filled('wilayah_id'), function ($query) use ($request) {
                $query->where('wilayah_id', $request->wilayah_id);
            })
            ->when($request->filled('periode'), function ($query) use ($request) {
                $query->where('periode', $request->periode);
            })
            ->latest()
            ->paginate(10);

        return response()->json([
            'message' => 'Data risiko berhasil diambil.',
            'data' => DataRisikoResource::collection($dataRisikos),
            'meta' => [
                'current_page' => $dataRisikos->currentPage(),
                'last_page' => $dataRisikos->lastPage(),
                'per_page' => $dataRisikos->perPage(),
                'total' => $dataRisikos->total(),
            ],
        ]);
    }

    /**
     * Menyimpan data risiko baru.
     * 
     * Setelah data risiko disimpan, sistem langsung menghitung IRS
     * menggunakan IndeksRisikoService.
     */
    public function store(
        DataRisikoRequest $request,
        IndeksRisikoService $indeksRisikoService
    ): JsonResponse {
        $validated = $request->validated();

        $validated['created_by'] = $request->user()->id;

        $dataRisiko = DataRisiko::create($validated);

        $indeksRisikoService->hitungDanSimpan($dataRisiko);

        $dataRisiko->load(['wilayah', 'creator', 'indeksRisiko']);

        return response()->json([
            'message' => 'Data risiko berhasil ditambahkan dan IRS berhasil dihitung.',
            'data' => new DataRisikoResource($dataRisiko),
        ], 201);
    }

    /**
     * Menampilkan detail satu data risiko.
     */
    public function show(DataRisiko $dataRisiko): JsonResponse
    {
        $dataRisiko->load(['wilayah', 'creator', 'indeksRisiko']);

        return response()->json([
            'message' => 'Detail data risiko berhasil diambil.',
            'data' => new DataRisikoResource($dataRisiko),
        ]);
    }

    /**
     * Memperbarui data risiko.
     * 
     * Setelah data diperbarui, IRS dihitung ulang agar skor tetap sesuai
     * dengan perubahan indikator risiko.
     */
    public function update(
        DataRisikoRequest $request,
        DataRisiko $dataRisiko,
        IndeksRisikoService $indeksRisikoService
    ): JsonResponse {
        $dataRisiko->update($request->validated());

        $indeksRisikoService->hitungDanSimpan($dataRisiko);

        $dataRisiko->load(['wilayah', 'creator', 'indeksRisiko']);

        return response()->json([
            'message' => 'Data risiko berhasil diperbarui dan IRS berhasil dihitung ulang.',
            'data' => new DataRisikoResource($dataRisiko),
        ]);
    }

    /**
     * Menghapus data risiko.
     * 
     * Data IRS yang terhubung akan ikut terhapus karena relasi di migration
     * memakai cascadeOnDelete.
     */
    public function destroy(DataRisiko $dataRisiko): JsonResponse
    {
        $dataRisiko->delete();

        return response()->json([
            'message' => 'Data risiko berhasil dihapus.',
        ]);
    }
}
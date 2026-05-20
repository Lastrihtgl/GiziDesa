<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\PanganLokalRequest;
use App\Http\Resources\PanganLokalResource;
use App\Models\PanganLokal;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class PanganLokalController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $panganLokals = PanganLokal::query()
            ->when($request->filled('search'), function ($query) use ($request) {
                $search = $request->search;

                $query->where('nama_pangan', 'like', "%{$search}%")
                    ->orWhere('kategori', 'like', "%{$search}%")
                    ->orWhere('manfaat_gizi', 'like', "%{$search}%");
            })
            ->when($request->filled('is_active'), function ($query) use ($request) {
                $query->where('is_active', filter_var($request->is_active, FILTER_VALIDATE_BOOLEAN));
            })
            ->orderBy('nama_pangan')
            ->paginate(10);

        return response()->json([
            'message' => 'Data pangan lokal berhasil diambil.',
            'data' => PanganLokalResource::collection($panganLokals),
            'meta' => [
                'current_page' => $panganLokals->currentPage(),
                'last_page' => $panganLokals->lastPage(),
                'per_page' => $panganLokals->perPage(),
                'total' => $panganLokals->total(),
            ],
        ]);
    }

    public function store(PanganLokalRequest $request): JsonResponse
    {
        $panganLokal = PanganLokal::create($request->validated());

        return response()->json([
            'message' => 'Data pangan lokal berhasil ditambahkan.',
            'data' => new PanganLokalResource($panganLokal),
        ], 201);
    }

    public function show(PanganLokal $panganLokal): JsonResponse
    {
        return response()->json([
            'message' => 'Detail pangan lokal berhasil diambil.',
            'data' => new PanganLokalResource($panganLokal),
        ]);
    }

    public function update(PanganLokalRequest $request, PanganLokal $panganLokal): JsonResponse
    {
        $panganLokal->update($request->validated());

        return response()->json([
            'message' => 'Data pangan lokal berhasil diperbarui.',
            'data' => new PanganLokalResource($panganLokal),
        ]);
    }

    public function destroy(PanganLokal $panganLokal): JsonResponse
    {
        $panganLokal->delete();

        return response()->json([
            'message' => 'Data pangan lokal berhasil dihapus.',
        ]);
    }
}
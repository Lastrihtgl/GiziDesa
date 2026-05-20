<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use App\Http\Requests\IntervensiRequest;
use App\Http\Resources\IntervensiResource;
use App\Models\Intervensi;
use Illuminate\Http\JsonResponse;
use Illuminate\Http\Request;

class IntervensiController extends Controller
{
    public function index(Request $request): JsonResponse
    {
        $intervensis = Intervensi::with(['wilayah', 'creator'])
            ->when($request->filled('wilayah_id'), function ($query) use ($request) {
                $query->where('wilayah_id', $request->wilayah_id);
            })
            ->when($request->filled('periode'), function ($query) use ($request) {
                $query->where('periode', $request->periode);
            })
            ->when($request->filled('status'), function ($query) use ($request) {
                $query->where('status', $request->status);
            })
            ->when($request->filled('jenis_intervensi'), function ($query) use ($request) {
                $query->where('jenis_intervensi', $request->jenis_intervensi);
            })
            ->latest('tanggal_intervensi')
            ->paginate(10);

        return response()->json([
            'message' => 'Data intervensi berhasil diambil.',
            'data' => IntervensiResource::collection($intervensis),
            'meta' => [
                'current_page' => $intervensis->currentPage(),
                'last_page' => $intervensis->lastPage(),
                'per_page' => $intervensis->perPage(),
                'total' => $intervensis->total(),
            ],
        ]);
    }

    public function store(IntervensiRequest $request): JsonResponse
    {
        $validated = $request->validated();
        $validated['created_by'] = $request->user()->id;

        $intervensi = Intervensi::create($validated);
        $intervensi->load(['wilayah', 'creator']);

        return response()->json([
            'message' => 'Data intervensi berhasil ditambahkan.',
            'data' => new IntervensiResource($intervensi),
        ], 201);
    }

    public function show(Intervensi $intervensi): JsonResponse
    {
        $intervensi->load(['wilayah', 'creator']);

        return response()->json([
            'message' => 'Detail intervensi berhasil diambil.',
            'data' => new IntervensiResource($intervensi),
        ]);
    }

    public function update(IntervensiRequest $request, Intervensi $intervensi): JsonResponse
    {
        $intervensi->update($request->validated());
        $intervensi->load(['wilayah', 'creator']);

        return response()->json([
            'message' => 'Data intervensi berhasil diperbarui.',
            'data' => new IntervensiResource($intervensi),
        ]);
    }

    public function destroy(Intervensi $intervensi): JsonResponse
    {
        $intervensi->delete();

        return response()->json([
            'message' => 'Data intervensi berhasil dihapus.',
        ]);
    }
}
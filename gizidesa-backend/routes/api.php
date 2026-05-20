<?php

use App\Http\Controllers\Api\AuthController;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\WilayahController;
use App\Http\Controllers\Api\DataRisikoController;
use App\Http\Controllers\Api\DashboardController;
use App\Http\Controllers\Api\PanganLokalController;
use App\Http\Controllers\Api\IntervensiController;
use App\Http\Controllers\Api\LaporanController;

Route::get('/health', function () {
    return response()->json([
        'message' => 'GiziDesa API is running',
    ]);
});

Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/me', [AuthController::class, 'me']);
    Route::post('/logout', [AuthController::class, 'logout']);
});

Route::middleware(['auth:sanctum', 'role:admin_desa'])->get('/admin-only', function () {
    return response()->json([
        'message' => 'Berhasil masuk sebagai Admin Desa',
    ]);
});

Route::middleware(['auth:sanctum', 'role:kader_posyandu'])->get('/kader-only', function () {
    return response()->json([
        'message' => 'Berhasil masuk sebagai Kader Posyandu',
    ]);
});

Route::middleware(['auth:sanctum', 'role:bidan_desa'])->get('/bidan-only', function () {
    return response()->json([
        'message' => 'Berhasil masuk sebagai Bidan Desa',
    ]);
});

Route::middleware(['auth:sanctum', 'role:admin_desa'])->group(function () {
    Route::apiResource('wilayah', WilayahController::class);
});

Route::middleware(['auth:sanctum', 'role:admin_desa,kader_posyandu,bidan_desa'])->group(function () {
    Route::get('/data-risiko', [DataRisikoController::class, 'index']);
    Route::get('/data-risiko/{dataRisiko}', [DataRisikoController::class, 'show']);
});

Route::middleware(['auth:sanctum', 'role:admin_desa,kader_posyandu'])->group(function () {
    Route::post('/data-risiko', [DataRisikoController::class, 'store']);
    Route::put('/data-risiko/{dataRisiko}', [DataRisikoController::class, 'update']);
    Route::patch('/data-risiko/{dataRisiko}', [DataRisikoController::class, 'update']);
    Route::delete('/data-risiko/{dataRisiko}', [DataRisikoController::class, 'destroy']);
});

Route::middleware(['auth:sanctum', 'role:admin_desa,kader_posyandu,bidan_desa'])->get('/dashboard', [DashboardController::class, 'index']);

Route::middleware(['auth:sanctum', 'role:admin_desa,kader_posyandu,bidan_desa'])->group(function () {
    Route::get('/pangan-lokal', [PanganLokalController::class, 'index']);
    Route::get('/pangan-lokal/{panganLokal}', [PanganLokalController::class, 'show']);
});

Route::middleware(['auth:sanctum', 'role:admin_desa'])->group(function () {
    Route::post('/pangan-lokal', [PanganLokalController::class, 'store']);
    Route::put('/pangan-lokal/{panganLokal}', [PanganLokalController::class, 'update']);
    Route::patch('/pangan-lokal/{panganLokal}', [PanganLokalController::class, 'update']);
    Route::delete('/pangan-lokal/{panganLokal}', [PanganLokalController::class, 'destroy']);
});

Route::middleware(['auth:sanctum', 'role:admin_desa,kader_posyandu,bidan_desa'])->group(function () {
    Route::get('/intervensi', [IntervensiController::class, 'index']);
    Route::get('/intervensi/{intervensi}', [IntervensiController::class, 'show']);
});

Route::middleware(['auth:sanctum', 'role:admin_desa,bidan_desa'])->group(function () {
    Route::post('/intervensi', [IntervensiController::class, 'store']);
    Route::put('/intervensi/{intervensi}', [IntervensiController::class, 'update']);
    Route::patch('/intervensi/{intervensi}', [IntervensiController::class, 'update']);
    Route::delete('/intervensi/{intervensi}', [IntervensiController::class, 'destroy']);
});

Route::middleware(['auth:sanctum', 'role:admin_desa,bidan_desa'])->group(function () {
    Route::get('/laporan/ringkasan', [LaporanController::class, 'ringkasan']);
    Route::get('/laporan/wilayah/{wilayah}', [LaporanController::class, 'detailWilayah']);
});
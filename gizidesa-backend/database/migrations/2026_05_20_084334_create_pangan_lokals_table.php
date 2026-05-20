<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('pangan_lokals', function (Blueprint $table) {
            $table->id();
            $table->string('nama_pangan', 100);
            $table->string('kategori', 100)->nullable();
            $table->text('manfaat_gizi');
            $table->text('kandungan_utama')->nullable();
            $table->decimal('estimasi_harga', 12, 2)->nullable();
            $table->string('satuan_harga', 50)->nullable();
            $table->text('cara_pemanfaatan')->nullable();
            $table->boolean('is_active')->default(true);
            $table->timestamps();

            $table->unique('nama_pangan');
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('pangan_lokals');
    }
};
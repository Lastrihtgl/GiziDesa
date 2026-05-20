<?php

use App\Models\User;
use App\Models\Wilayah;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('intervensis', function (Blueprint $table) {
            $table->id();

            $table->foreignIdFor(Wilayah::class)
                ->constrained('wilayah')
                ->cascadeOnDelete();

            $table->string('periode', 20);
            $table->enum('jenis_intervensi', [
                'edukasi_gizi',
                'kunjungan_kader',
                'bantuan_pangan',
                'pendampingan_ibu_hamil',
                'perbaikan_sanitasi',
                'rujukan_layanan_kesehatan',
                'lainnya',
            ]);

            $table->string('judul', 150);
            $table->text('deskripsi')->nullable();
            $table->date('tanggal_intervensi');

            $table->enum('status', [
                'direncanakan',
                'berjalan',
                'selesai',
                'dibatalkan',
            ])->default('direncanakan');

            $table->text('hasil_intervensi')->nullable();
            $table->text('catatan')->nullable();

            $table->foreignIdFor(User::class, 'created_by')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();

            $table->timestamps();

            $table->index(['wilayah_id', 'periode']);
            $table->index(['jenis_intervensi', 'status']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('intervensis');
    }
};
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
        Schema::create('data_risikos', function (Blueprint $table) {
            $table->id();

            $table->foreignIdFor(Wilayah::class)
                ->constrained('wilayah')
                ->cascadeOnDelete();

            $table->string('periode', 20);

            $table->unsignedInteger('jumlah_ibu_hamil')->default(0);
            $table->unsignedInteger('jumlah_ibu_hamil_kek')->default(0);
            $table->unsignedInteger('jumlah_ibu_hamil_anc_tidak_rutin')->default(0);

            $table->enum('akses_air_bersih', ['baik', 'cukup', 'buruk']);
            $table->enum('kondisi_sanitasi', ['baik', 'cukup', 'buruk']);
            $table->enum('tingkat_ekonomi', ['rendah', 'sedang', 'tinggi']);
            $table->enum('akses_layanan_kesehatan', ['mudah', 'sedang', 'sulit']);
            $table->enum('pemanfaatan_pangan_lokal', ['baik', 'cukup', 'kurang']);

            $table->text('catatan')->nullable();

            $table->foreignIdFor(User::class, 'created_by')
                ->nullable()
                ->constrained('users')
                ->nullOnDelete();

            $table->timestamps();

            $table->unique(['wilayah_id', 'periode']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('data_risikos');
    }
};
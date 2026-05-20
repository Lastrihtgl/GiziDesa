<?php

use App\Models\DataRisiko;
use App\Models\Wilayah;
use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('indeks_risikos', function (Blueprint $table) {
            $table->id();

            $table->foreignIdFor(DataRisiko::class)
                ->constrained('data_risikos')
                ->cascadeOnDelete();

            $table->foreignIdFor(Wilayah::class)
                ->constrained('wilayah')
                ->cascadeOnDelete();

            $table->string('periode', 20);

            $table->decimal('skor_irs', 5, 2);
            $table->enum('kategori_risiko', ['rendah', 'sedang', 'tinggi']);

            $table->string('faktor_dominan', 100)->nullable();
            $table->json('detail_skor')->nullable();
            $table->text('rekomendasi_awal')->nullable();

            $table->timestamps();

            $table->unique(['data_risiko_id']);
            $table->unique(['wilayah_id', 'periode']);
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('indeks_risikos');
    }
};
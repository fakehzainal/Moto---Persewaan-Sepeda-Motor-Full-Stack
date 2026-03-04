<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('transaksi_sewas', function (Blueprint $table) {
            $table->id();
            $table->string('kode_transaksi')->unique();
            $table->foreignId('pelanggan_id')->constrained('pelanggans')->cascadeOnDelete();
            $table->foreignId('armada_id')->constrained('armadas')->cascadeOnDelete();
            $table->date('start_date');
            $table->date('end_date');
            $table->integer('rental_days')->default(1);
            $table->decimal('daily_price', 12, 2)->default(0);
            $table->decimal('deposit', 12, 2)->nullable();
            $table->decimal('total_price', 12, 2)->default(0);
            $table->enum('status', ['Booking', 'Berjalan', 'Selesai', 'Batal'])->default('Booking');
            $table->enum('payment_status', ['Belum Bayar', 'DP', 'Lunas'])->default('Belum Bayar');
            $table->text('notes')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('transaksi_sewas');
    }
};

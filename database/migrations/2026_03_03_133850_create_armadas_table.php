<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration {
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('armadas', function (Blueprint $table) {
            $table->id();
            $table->string('plate_number')->unique();
            $table->string('brand');
            $table->string('model');
            $table->string('color')->nullable();
            $table->integer('year')->nullable();
            $table->decimal('daily_price', 10, 2)->default(0);
            $table->enum('status', ['Tersedia', 'Tersewa', 'Servis'])->default('Tersedia');
            $table->string('last_service_km')->nullable();
            $table->date('tax_expiry_date')->nullable();
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('armadas');
    }
};

<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('locals', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->text('description');
            $table->foreignId('category_id')->constrained();
            $table->integer('capacity');
            $table->decimal('price_per_hour', 8, 2);
            $table->decimal('price_per_day', 8, 2);
            $table->time('opening_time');
            $table->time('closing_time');
            $table->string('address');
            $table->string('city');
            $table->string('zip_code');
            $table->decimal('latitude', 10, 8);
            $table->decimal('longitude', 10, 8);
            $table->boolean('is_active')->default(true);
            $table->foreignId('admin_id')->references('id_admin')->on('administrateur');
            $table->softDeletes();
            $table->timestamps();
        });
    }

    public function down()
    {
        Schema::dropIfExists('locals');
    }
};
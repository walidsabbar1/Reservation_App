<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up()
    {
        Schema::create('local_equipment', function (Blueprint $table) {
            $table->unsignedBigInteger('local_id');
            $table->unsignedBigInteger('equipment_id');
            $table->string('name');
            $table->primary(['local_id', 'equipment_id']);

            $table->foreign('local_id')->references('id')->on('locals')->onDelete('cascade');
        });
    }

    public function down()
    {
        Schema::dropIfExists('local_equipment');
    }
};

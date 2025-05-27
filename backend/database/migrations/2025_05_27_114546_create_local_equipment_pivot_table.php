<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('local_equipment', function (Blueprint $table) {
            $table->foreignId('local_id')->constrained();
            $table->foreignId('equipment_id')->constrained();
            $table->primary(['local_id', 'equipment_id']);
        });
    }

    public function down()
    {
        Schema::dropIfExists('local_equipment');
    }
};
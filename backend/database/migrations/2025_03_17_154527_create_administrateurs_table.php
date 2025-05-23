<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('administrateur', function (Blueprint $table) {
            $table->id('id_admin');
            $table->string('nom');
            $table->string('email')->unique();
            $table->string('mot_de_passe');
        });
    }

    public function down()
    {
        Schema::dropIfExists('administrateur');
    }
};

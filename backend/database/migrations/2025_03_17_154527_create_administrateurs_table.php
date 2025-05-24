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
            $table->string('prenom');
            $table->string('email')->unique();
            $table->string('mot_de_passe');
            $table->string('tele');
        });
    }

    public function down()
    {
        Schema::dropIfExists('administrateur');
    }
};

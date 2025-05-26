<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::table('administrateur', function (Blueprint $table) {
            $table->string('code')->nullable()->after('tele');
            $table->timestamp('expires_at')->nullable()->after('code');
        });
    }

    public function down()
    {
        Schema::table('administrateur', function (Blueprint $table) {
            $table->dropColumn(['code', 'expires_at']);
        });
    }
};
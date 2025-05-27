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
    Schema::table('users', function (Blueprint $table) {
    $table->string('qr_code_token')->unique()->nullable()->after('tele');
    $table->timestamp('last_login_at')->nullable()->after('remember_token');
    $table->timestamp('qr_code_generated_at')->nullable()->after('qr_code_token');
    });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::table('users', function (Blueprint $table) {
            //
        });
    }
};

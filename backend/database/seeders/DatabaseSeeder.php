<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Database\Seeders\UserSeeder; // ✅ Correct namespace for your custom seeder
use Database\Seeders\AdministrateurSeeder; // ✅ Correct namespace for your custom seeder
use Database\Seeders\CategorySeeder;

class DatabaseSeeder extends Seeder
{
    /**
     * Seed the application's database.
     */
    public function run(): void
    {
        $this->call([
            UserSeeder::class,
            AdministrateurSeeder::class,
            CategorySeeder::class,
        ]);

    }
}

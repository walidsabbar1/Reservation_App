<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Database\Seeders\UserSeeder; // ✅ Correct namespace for your custom seeder
use Database\Seeders\AdministrateurSeeder; // ✅ Correct namespace for your custom seeder
use Database\Seeders\CategorySeeder;
use Database\Seeders\InvoiceSeeder; // ✅ Correct namespace for your custom seeder
// ✅ Correct namespace for your custom seeder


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
            \Database\Seeders\EquipmentSeeder::class,
            \Database\Seeders\LocalSeeder::class,
            \Database\Seeders\LocalEquipmentSeeder::class,
            \Database\Seeders\LocalImageSeeder::class,
            \Database\Seeders\FaqSeeder::class,
        ]);

    }
}

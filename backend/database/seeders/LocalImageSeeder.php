<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class LocalImageSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Assuming you have locals with IDs 1 and 2 already seeded
        DB::table('local_images')->insert([
            [
                'local_id' => 1,
                'image_url' => 'images/football.png', // Path relative to public directory
                'is_primary' => true,
                'order' => 1,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'local_id' => 1,
                'image_url' => 'images/fete.png', // Another image for local 1
                'is_primary' => true,
                'order' => 2,
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'local_id' => 2,
                'image_url' => 'images/conf.png', // Image for local 2
                'is_primary' => true,
                'order' => 1,
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}
<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class LocalSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('locals')->insert([
            [
                'name' => 'Salle de fête',
                'description' => 'Salle de fête spacieuse et conviviale pour toutes vos célébrations.',
                'category_id' => 1, // Assuming category with ID 1 exists
                'capacity' => 20,
                'price_per_hour' => 10.00,
                'price_per_day' => 60.00,
                'opening_time' => '08:00:00',
                'closing_time' => '20:00:00',
                'address' => '123 Main St',

                'city' => 'Anytown',

                'zip_code' => '12345',
                'latitude' => 1.23456789,
                'longitude' => -2.98765432,
                'is_active' => true,
                'admin_id' => 1, // Assuming admin with ID 1 exists
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Terrain de foot',
                'description' => 'Terrain de football moderne à Casablanca, idéal pour tous les niveaux.',
                'category_id' => 2, // Assuming category with ID 2 exists
                'capacity' => 50,
                'price_per_hour' => 25.00,
                'price_per_day' => 150.00,
                'opening_time' => '09:00:00',
                'closing_time' => '18:00:00',
                'address' => '456 Oak Ave',

   

                'city' => 'Casablanca',

                'zip_code' => '67890',
                'latitude' => 3.45678901,
                'longitude' => -4.10987654,
                'is_active' => true,
                'admin_id' => 1, // Assuming admin with ID 1 exists
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Salle de conférence',
                'description' => 'Salle de conférence équipée et adaptée aux réunions et événements professionnels.',
                'category_id' => 3, // Assuming category with ID 3 exists
                'capacity' => 50,
                'price_per_hour' => 25.00,
                'price_per_day' => 150.00,
                'opening_time' => '09:00:00',
                'closing_time' => '18:00:00',
                'address' => '456 Oak Ave',


                'city' => 'Marakech',

                'zip_code' => '67890',
                'latitude' => 3.45678901,
                'longitude' => -4.10987654,
                'is_active' => true,
                'admin_id' => 1, // Assuming admin with ID 1 exists
                'created_at' => now(),
                'updated_at' => now(),
            ]
        ]);
    }
} 
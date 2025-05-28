<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class CategorySeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        DB::table('categories')->insert([
            [
                'name' => 'Terrain de sport',
                'description' => 'Espaces dédiés aux activités sportives incluant terrains de football, basketball et autres sports.',
                'icon_class' => '⚽',
                'image_url' => 'categories/sport.jpg',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Salle de fête',
                'description' => 'Salles spacieuses pour vos célébrations, mariages, anniversaires et événements festifs.',
                'icon_class' => '🎉',
                'image_url' => 'categories/fete.jpg',
                'created_at' => now(),
                'updated_at' => now(),
            ],
            [
                'name' => 'Salle de conférence',
                'description' => 'Espaces professionnels équipés pour vos réunions, conférences et séminaires d\'entreprise.',
                'icon_class' => '💼',
                'image_url' => 'categories/conference.jpg',
                'created_at' => now(),
                'updated_at' => now(),
            ],
        ]);
    }
}

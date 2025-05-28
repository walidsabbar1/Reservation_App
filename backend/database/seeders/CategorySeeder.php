<?php

namespace Database\Seeders;


use Illuminate\Database\Seeder;
use App\Models\Category;

class CategorySeeder extends Seeder
{
    public function run(): void
    {
        $categories = [
            [
                'name' => 'Salles de fête',
                'description' => 'Salles pour événements et célébrations',
                'icon_class' => 'fas fa-glass-cheers',
                'image_url' => 'images/categories/fete.jpg'
            ],
            [
                'name' => 'Salles de sport',
                'description' => 'Salles et terrains pour activités sportives',
                'icon_class' => 'fas fa-running',
                'image_url' => 'images/categories/sport.jpg'
            ],
            [
                'name' => 'Salles de conférence',
                'description' => 'Salles pour réunions et événements professionnels',
                'icon_class' => 'fas fa-users',
                'image_url' => 'images/categories/conference.jpg'
            ],
            [
                'name' => 'Studios',
                'description' => 'Studios pour répétitions et enregistrements',
                'icon_class' => 'fas fa-music',
                'image_url' => 'images/categories/studio.jpg'
            ]
        ];

        foreach ($categories as $category) {
            Category::create($category);
        }
    }
} 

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


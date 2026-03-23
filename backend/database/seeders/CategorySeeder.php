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
                'icon_class' => '🎉',
                'image_url' => 'images/categories/fete.jpg'
            ],
            [
                'name' => 'Salles de sport',
                'description' => 'Salles et terrains pour activités sportives',
                'icon_class' => '⚽',
                'image_url' => 'images/categories/sport.jpg'
            ],
            [
                'name' => 'Salles de conférence',
                'description' => 'Salles pour réunions et événements professionnels',
                'icon_class' => '💼',
                'image_url' => 'images/categories/conference.jpg'
            ],
            [
                'name' => 'Studios',
                'description' => 'Studios pour répétitions et enregistrements',
                'icon_class' => '🎵',
                'image_url' => 'images/categories/studio.jpg'
            ]
        ];

        foreach ($categories as $category) {
            Category::create($category);
        }
    }
} 

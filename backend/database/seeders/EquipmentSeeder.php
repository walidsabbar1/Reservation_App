<?php

namespace Database\Seeders;

use Illuminate\Database\Console\Seeds\WithoutModelEvents;
use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class EquipmentSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        // Common equipment for different venue types
        $equipment = [
            // Équipements pour terrain de football
            ['name' => 'Vestiaires', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Douches', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Éclairage nocturne', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Filets de but', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Bancs de touche', 'created_at' => now(), 'updated_at' => now()],
            
            // Équipements pour salle de conférence
            ['name' => 'Vidéoprojecteur', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Système de sonorisation', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Wifi haut débit', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Tableau blanc', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Climatisation', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Micros sans fil', 'created_at' => now(), 'updated_at' => now()],
            
            // Équipements pour salle des fêtes
            ['name' => 'Piste de danse', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Cuisine équipée', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Tables et chaises', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Système d\'éclairage décoratif', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Parking privé', 'created_at' => now(), 'updated_at' => now()],
            ['name' => 'Espace traiteur', 'created_at' => now(), 'updated_at' => now()],
        ];

        DB::table('equipment')->insert($equipment);
    }
}

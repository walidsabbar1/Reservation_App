<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\DB;

class LocalEquipmentSeeder extends Seeder
{
    public function run(): void
    {
        $equipmentAssignments = [
            // Common amenities for all venues
            // WiFi
            ['local_id' => 1, 'equipment_id' => 8],  // Salle de fête
            ['local_id' => 2, 'equipment_id' => 8],  // Terrain de foot
            ['local_id' => 3, 'equipment_id' => 8],  // Salle de conférence

            // Parking
            ['local_id' => 1, 'equipment_id' => 16], // Salle de fête
            ['local_id' => 2, 'equipment_id' => 16], // Terrain de foot
            ['local_id' => 3, 'equipment_id' => 16], // Salle de conférence

            // Climatisation
            ['local_id' => 1, 'equipment_id' => 10], // Salle de fête
            ['local_id' => 3, 'equipment_id' => 10], // Salle de conférence

            // Vestiaires
            ['local_id' => 1, 'equipment_id' => 1],  // Salle de fête
            ['local_id' => 2, 'equipment_id' => 1],  // Terrain de foot

            // Catering/Traiteur
            ['local_id' => 1, 'equipment_id' => 17], // Salle de fête
            ['local_id' => 3, 'equipment_id' => 17], // Salle de conférence

            // Specific equipment for Terrain de foot (Local ID: 2)
            ['local_id' => 2, 'equipment_id' => 2],  // Douches
            ['local_id' => 2, 'equipment_id' => 3],  // Éclairage nocturne
            ['local_id' => 2, 'equipment_id' => 4],  // Filets de but
            ['local_id' => 2, 'equipment_id' => 5],  // Bancs de touche
            ['local_id' => 2, 'equipment_id' => 18], // Équipement de premiers soins
            ['local_id' => 2, 'equipment_id' => 19], // Tableau de score
            
            // Specific equipment for Salle de conférence (Local ID: 3)
            ['local_id' => 3, 'equipment_id' => 6],  // Vidéoprojecteur
            ['local_id' => 3, 'equipment_id' => 7],  // Système de sonorisation
            ['local_id' => 3, 'equipment_id' => 9],  // Tableau blanc
            ['local_id' => 3, 'equipment_id' => 11], // Micros sans fil
            ['local_id' => 3, 'equipment_id' => 20], // Écran de projection
            ['local_id' => 3, 'equipment_id' => 21], // Podium/Estrade
            ['local_id' => 3, 'equipment_id' => 22], // Prises électriques multiples
            
            // Specific equipment for Salle de fête (Local ID: 1)
            ['local_id' => 1, 'equipment_id' => 12], // Piste de danse
            ['local_id' => 1, 'equipment_id' => 13], // Cuisine équipée
            ['local_id' => 1, 'equipment_id' => 14], // Tables et chaises
            ['local_id' => 1, 'equipment_id' => 15], // Système d'éclairage décoratif
            ['local_id' => 1, 'equipment_id' => 7],  // Système de sonorisation
            ['local_id' => 1, 'equipment_id' => 23], // Bar aménagé
            ['local_id' => 1, 'equipment_id' => 24], // Vestiaire gardé
            ['local_id' => 1, 'equipment_id' => 25], // Zone fumeurs
        ];

        foreach ($equipmentAssignments as $assignment) {
            DB::table('local_equipment')->insert($assignment);
        }
    }
}
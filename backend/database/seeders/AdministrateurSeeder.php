<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Administrateur;
use Illuminate\Support\Facades\Hash;

class AdministrateurSeeder extends Seeder
{
    /**
     * Run the database seeds.
     */
    public function run(): void
    {
        $administrateurs = [
            [
                'nom' => 'Karim',
                'prenom' => 'ziach',
                'email' => 'admin@ofppt.ma',
                'mot_de_passe' => Hash::make('admin@ofppt.ma'),
                'tele' => '0612345678',
            ],
            [
                'nom' => 'samir',
                'prenom' => 'mohammed',
                'email' => 'responsable@ofppt.ma',
                'mot_de_passe' => Hash::make('responsable@ofppt.ma'),
                'tele' => '0623456789',
            ],
            [
                'nom' => 'Technicien',
                'prenom' => 'Support',
                'email' => 'technicien@ofppt.ma',
                'mot_de_passe' => Hash::make('technicien@ofppt.ma'),
                'tele' => '0634567890',
            ],
        ];

        foreach ($administrateurs as $admin) {
            Administrateur::create($admin);
        }

        $this->command->info('Administrateurs table seeded successfully!');
    }
}
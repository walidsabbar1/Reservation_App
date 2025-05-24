<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use Illuminate\Support\Facades\Hash;
use App\Models\User;

class UserSeeder extends Seeder
{
    public function run(): void
    {
        User::create([
            'name' => 'Samir',
            'prenom' => 'Qatani',
            'email' => 'samir@gmail.com',
            'password' => 'samir@gmail.com',
            'tele' => '0611223344',
        ]);

        User::create([
            'name' => 'Hamid',
            'prenom' => 'Alaoui',
            'email' => 'Hamidalaoui@gmail.com',
            'password' => 'Hamidalaoui@gmail.com',
            'tele' => '0622334455',
        ]);

        User::create([
            'name' => 'Karim',
            'prenom' => 'Ouazani',
            'email' => 'Kariouazani@gmail.com',
            'password' => 'Kariouazani@gmail.com',
            'tele' => '0633445566',
        ]);
    }
}

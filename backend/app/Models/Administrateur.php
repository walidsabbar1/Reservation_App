<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Laravel\Sanctum\HasApiTokens;

class Administrateur extends Authenticatable
{
    use HasFactory, HasApiTokens;

    protected $table = 'administrateur';
    protected $primaryKey = 'id_admin';
    public $timestamps = false;

    protected $fillable = ['nom', 'prenom', 'email', 'mot_de_passe','tele',];

    protected $hidden = ['mot_de_passe'];

    public function getAuthPassword()
    {
        return $this->mot_de_passe;
    }
}

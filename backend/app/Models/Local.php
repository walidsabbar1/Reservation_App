<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\SoftDeletes;
use Illuminate\Database\Eloquent\Model;

class Local extends Model
{
    use HasFactory, SoftDeletes;

    protected $fillable = [
        'name', 'description', 'category_id', 'capacity', 
        'price_per_hour', 'price_per_day', 'opening_time',
        'closing_time', 'address', 'city', 'zip_code',

        'latitude', 'longitude', 'is_active', 'admin_id',
        'image'
    ];

    public function category()
    {
        return $this->belongsTo(Category::class);
    }

    public function equipment()

    {
        return $this->belongsToMany(Equipment::class, 'local_equipment')
                    ->withPivot('name');
    }

{
    return $this->hasMany(LocalEquipment::class);
}


    public function reservations()
    {
        return $this->hasMany(Reservation::class);
    }


    public function images()
    {
        return $this->hasMany(LocalImage::class);
    }


    public function reviews()
    {
        return $this->hasMany(Review::class);
    }

    public function admin()
    {
        return $this->belongsTo(Administrateur::class, 'admin_id', 'id_admin');
    }
}
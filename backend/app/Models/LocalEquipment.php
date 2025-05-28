<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class LocalEquipment extends Model
{
    use HasFactory;

    protected $table = 'local_equipment';
    
    protected $fillable = [
        'local_id',
        'equipment_id',
        'name'
    ];

    public function local()
    {
        return $this->belongsTo(Local::class);
    }
}
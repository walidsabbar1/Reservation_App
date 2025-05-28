<?php

namespace App\Models;


use Illuminate\Database\Eloquent\Factories\HasFactory;

use Illuminate\Database\Eloquent\Model;

class LocalEquipment extends Model
{

    /**
     * The table associated with the model.
     *
     * @var string
     */
    protected $table = 'local_equipment';

    /**
     * Indicates if the model should be timestamped.
     *
     * @var bool
     */
    public $timestamps = false;

    /**
     * The attributes that are mass assignable.
     *
     * @var array
     */

    use HasFactory;

    protected $table = 'local_equipment';
    

    protected $fillable = [
        'local_id',
        'equipment_id',
        'name'
    ];


    /**
     * Get the local that owns the equipment.
     */

    public function local()
    {
        return $this->belongsTo(Local::class);
    }


    /**
     * Get the equipment that belongs to the local.
     */
    public function equipment()
    {
        return $this->belongsTo(Equipment::class);
    }
} 



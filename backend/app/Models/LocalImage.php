<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class LocalImage extends Model
{
    use HasFactory;

    protected $fillable = ['local_id', 'image_url', 'is_primary', 'order'];

    public function local()
    {
        return $this->belongsTo(Local::class);
    }
}
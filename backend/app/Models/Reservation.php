<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Reservation extends Model
{
    use HasFactory;

    protected $fillable = [
        'reservation_number', 'user_id', 'local_id', 'start_time',
        'end_time', 'status', 'price_total', 'payment_required',
        'cancellation_reason', 'confirmed_at', 'cancelled_at'
    ];

    public function user()
    {
        return $this->belongsTo(User::class);
    }

    public function local()
    {
        return $this->belongsTo(Local::class);
    }

    public function invoice()
    {
        return $this->hasOne(Invoice::class);
    }
}
<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

use Illuminate\Support\Facades\Mail;
use Illuminate\Support\Facades\Log;
use App\Mail\ReservationConfirmationMail;


class Reservation extends Model
{
    use HasFactory;

    protected $fillable = [
        'reservation_number', 'user_id', 'local_id', 'start_time',
        'end_time', 'status', 'price_total', 'payment_required',
        'cancellation_reason', 'confirmed_at', 'cancelled_at'
    ];


    protected static function booted()
    {
        static::created(function ($reservation) {
            try {
                // Load the relationships we need for the email
                $reservation->load(['user', 'local']);
                
                Log::info('Attempting to send reservation confirmation email', [
                    'reservation_id' => $reservation->id,
                    'user_email' => $reservation->user->email
                ]);
                
                // Send the confirmation email
                Mail::to($reservation->user->email)
                    ->send(new ReservationConfirmationMail($reservation));
                
                Log::info('Reservation confirmation email sent successfully');
            } catch (\Exception $e) {
                Log::error('Failed to send reservation confirmation email', [
                    'error' => $e->getMessage(),
                    'reservation_id' => $reservation->id
                ]);
            }
        });
    }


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
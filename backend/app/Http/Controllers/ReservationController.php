<?php

namespace App\Http\Controllers;

use App\Models\Reservation;
use App\Models\Local;
use Illuminate\Http\Request;
use Illuminate\Support\Str;
use Illuminate\Support\Facades\Auth;

class ReservationController extends Controller
{
    public function store(Request $request)
    {
        $request->validate([
            'local_id' => 'required|exists:locals,id',
            'start_time' => 'required|date|after_or_equal:now',
            'end_time' => 'required|date|after:start_time',
            'payment_method' => 'required|in:paypal,cash',
        ]);

        // Check if the local is available for the requested dates
        $local = Local::findOrFail($request->local_id);
        
        $conflictingReservations = Reservation::where('local_id', $local->id)
            ->where(function ($query) use ($request) {
                $query->whereBetween('start_time', [$request->start_time, $request->end_time])
                      ->orWhereBetween('end_time', [$request->start_time, $request->end_time])
                      ->orWhere(function ($q) use ($request) {
                          $q->where('start_time', '<', $request->start_time)
                            ->where('end_time', '>', $request->end_time);
                      });
            })
            ->where('status', 'confirmed')
            ->exists();

        if ($conflictingReservations) {
            return response()->json([
                'message' => 'The local is already reserved for the selected dates.'
            ], 409);
        }

        // Calculate duration and price
        $start = new \DateTime($request->start_time);
        $end = new \DateTime($request->end_time);
        $duration = $start->diff($end)->days + 1;
        $priceTotal = $local->price_per_day * $duration;

        // Create reservation
        $reservation = Reservation::create([
            'reservation_number' => 'RES-' . Str::random(8),
            'user_id' => Auth::id(),
            'local_id' => $local->id,
            'start_time' => $request->start_time,
            'end_time' => $request->end_time,
            'status' => 'confirmed',
            'price_total' => $priceTotal,
            'payment_required' => $request->payment_method === 'paypal',
            'confirmed_at' => now(),
        ]);

        // If payment is via PayPal, you would typically integrate with PayPal API here
        // For now, we'll just simulate a successful payment

        return response()->json([
            'message' => 'Reservation created successfully',
            'reservation' => $reservation,
            'reservation_number' => $reservation->reservation_number,
        ]);
    }
}
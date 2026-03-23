<?php

namespace App\Http\Controllers;

use App\Models\Reservation;
use App\Models\Local;
use Illuminate\Http\Request;

use Illuminate\Support\Facades\Validator;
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
            'user_id' => 'required|exists:users,id',
            'payment_method' => 'in:paypal,cash',
        ]);

        $local = Local::findOrFail($request->local_id);
        
        // Check for availability
        $conflictingReservations = Reservation::where('local_id', $local->id)
            ->where(function ($query) use ($request) {
                $query->whereBetween('start_time', [$request->start_time, $request->end_time])
                      ->orWhereBetween('end_time', [$request->start_time, $request->end_time])
                      ->orWhere(function ($q) use ($request) {
                          $q->where('start_time', '<=', $request->start_time)
                            ->where('end_time', '>=', $request->end_time);
                      });
            })
            ->where('status', '!=', 'cancelled')
            ->exists();

        if ($conflictingReservations) {
            return response()->json([
                'message' => 'The local is already reserved for the selected dates.'
            ], 409);
        }

        // Calculate price
        $start = new \DateTime($request->start_time);
        $end = new \DateTime($request->end_time);
        $hours = $end->diff($start)->h + ($end->diff($start)->days * 24);
        $days = $end->diff($start)->days;

        if ($days > 0) {
            $priceTotal = $local->price_per_day * max(1, $days);
        } else {
            $priceTotal = $local->price_per_hour * max(1, $hours);
        }

        // Create reservation
        $reservation = Reservation::create([
            'reservation_number' => 'RES-' . Str::random(8),
            'user_id' => $request->user_id,
            'local_id' => $local->id,
            'start_time' => $request->start_time,
            'end_time' => $request->end_time,
            'status' => 'pending',
            'price_total' => $priceTotal,
            'payment_required' => $priceTotal > 0,
        ]);

        return response()->json([
            'message' => 'Reservation created successfully',
            'reservation' => $reservation,
            'reservation_number' => $reservation->reservation_number,
        ], 201);
    }

    public function getLocalReservations($localId)
    {
        $reservations = Reservation::where('local_id', $localId)
            ->where('status', 'confirmed')
            ->get(['start_time', 'end_time']);

        return response()->json($reservations);
    }
}
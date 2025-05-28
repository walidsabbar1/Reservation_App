<?php

namespace App\Http\Controllers;

use App\Models\Reservation;
use App\Models\Local;
use Illuminate\Http\Request;

use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Str;

use Illuminate\Support\Str;
use Illuminate\Support\Facades\Auth;


class ReservationController extends Controller
{
    public function store(Request $request)
    {

        $validator = Validator::make($request->all(), [
            'local_id' => 'required|exists:locals,id',
            'start_time' => 'required|date',
            'end_time' => 'required|date|after:start_time',
            'user_id' => 'required|exists:users,id',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        // Check for availability
        $conflictingReservations = Reservation::where('local_id', $request->local_id)
            ->where(function($query) use ($request) {
                $query->whereBetween('start_time', [$request->start_time, $request->end_time])
                      ->orWhereBetween('end_time', [$request->start_time, $request->end_time])
                      ->orWhere(function($q) use ($request) {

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

            ->where('status', '!=', 'cancelled')
            ->exists();

        if ($conflictingReservations) {
            return response()->json(['message' => 'The selected dates are not available'], 409);
        }

        // Calculate price
        $local = Local::findOrFail($request->local_id);
        $start = new \DateTime($request->start_time);
        $end = new \DateTime($request->end_time);
        $hours = $end->diff($start)->h;
        $days = $end->diff($start)->days;

        $price = $days > 1 ? $local->price_per_day * $days : $local->price_per_hour * $hours;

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

            'user_id' => $request->user_id,
            'local_id' => $request->local_id,
            'start_time' => $request->start_time,
            'end_time' => $request->end_time,
            'status' => 'pending',
            'price_total' => $price,
            'payment_required' => $price > 0,
        ]);

        return response()->json($reservation, 201);
    }

    public function getLocalReservations($localId)
    {
        $reservations = Reservation::where('local_id', $localId)
            ->where('status', 'confirmed')
            ->get(['start_time', 'end_time']);

        return response()->json($reservations);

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
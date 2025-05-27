<?php

namespace App\Http\Controllers;

use App\Models\Reservation;
use App\Models\Local;
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Validator;
use Illuminate\Support\Facades\Auth;

class ReservationController extends Controller
{
    // Create a new reservation
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'local_id' => 'required|exists:locals,id',
            'start_date' => 'required|date',
            'end_date' => 'required|date|after_or_equal:start_date',
            'start_time' => 'required|date_format:H:i',
            'end_time' => 'required|date_format:H:i|after:start_time',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 400);
        }

        $local = Local::findOrFail($request->local_id);

        // Combine date and time
        $startDateTime = $request->start_date . ' ' . $request->start_time;
        $endDateTime = $request->end_date . ' ' . $request->end_time;

        // Check if local is available for these dates
        $conflictingReservations = Reservation::where('local_id', $local->id)
            ->where(function($query) use ($startDateTime, $endDateTime) {
                $query->whereBetween('start_time', [$startDateTime, $endDateTime])
                      ->orWhereBetween('end_time', [$startDateTime, $endDateTime])
                      ->orWhere(function($query) use ($startDateTime, $endDateTime) {
                          $query->where('start_time', '<=', $startDateTime)
                                ->where('end_time', '>=', $endDateTime);
                      });
            })
            ->where('status', 'confirmed')
            ->count();

        if ($conflictingReservations > 0) {
            return response()->json(['message' => 'The local is not available for the selected dates'], 409);
        }

        // Check opening hours
        $openingTime = strtotime($local->opening_time);
        $closingTime = strtotime($local->closing_time);
        $startTime = strtotime($request->start_time);
        $endTime = strtotime($request->end_time);

        if ($startTime < $openingTime || $endTime > $closingTime) {
            return response()->json(['message' => 'Reservation time must be within local opening hours'], 400);
        }

        // Calculate price
        $days = (strtotime($request->end_date) - strtotime($request->start_date)) / (60 * 60 * 24) + 1;
        $price = $days * $local->price_per_day;

        // Create reservation
        $reservation = Reservation::create([
            'local_id' => $local->id,
            'user_id' => Auth::id(),
            'start_time' => $startDateTime,
            'end_time' => $endDateTime,
            'price' => $price,
            'status' => 'pending_payment'
        ]);

        return response()->json([
            'message' => 'Reservation created successfully',
            'reservation' => $reservation,
            'payment_url' => '/payment/' . $reservation->id
        ], 201);
    }

    // Get user's reservations
    public function userReservations()
    {
        $reservations = Reservation::with('local')
            ->where('user_id', Auth::id())
            ->orderBy('start_time', 'desc')
            ->get();

        return response()->json($reservations);
    }
}
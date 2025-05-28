<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Payment extends Model
{
    use HasFactory;

    protected $fillable = [
        'invoice_id', 'amount_paid', 'payment_method',
        'payment_status', 'transaction_id', 'currency',
        'refund_status', 'refunded_at'
    ];

    public function invoice()
    {
        return $this->belongsTo(Invoice::class);
    }
}
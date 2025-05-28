<?php

namespace Database\Seeders;

use Illuminate\Database\Seeder;
use App\Models\Invoice;
use Illuminate\Support\Str;

class InvoiceSeeder extends Seeder
{
    public function run()
    {
        for ($i = 1; $i <= 10; $i++) {
            Invoice::create([
                'reservation_id' => $i, // Make sure these reservation_ids exist
                'invoice_number' => 'INV-' . Str::upper(Str::random(6)),
                'pdf_path' => 'invoices/invoice_' . $i . '.pdf',
                'amount' => rand(5000, 15000) / 100,
                'tax_rate' => 20,
                'tax_amount' => rand(1000, 3000) / 100,
                'due_date' => now()->addDays(rand(7, 30)),
                'is_paid' => rand(0, 1),
                'client_notes' => fake()->sentence(),
                'payment_terms' => 'Payment due within 30 days.',
            ]);
        }
    }
}

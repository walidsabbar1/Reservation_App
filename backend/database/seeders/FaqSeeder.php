<?php

namespace Database\Seeders;

use App\Models\Faq;
use Illuminate\Database\Seeder;

class FaqSeeder extends Seeder
{
    public function run()
    {
        $faqs = [
            [
                'category' => 'Payment',
                'question' => 'When is payment taken for my order?',
                'answer' => 'Payment is taken immediately when you place your order.',
                'order' => 1
            ],
            [
                'category' => 'Payment',
                'question' => 'How do I pay for my order?',
                'answer' => 'You can pay using credit card, PayPal, or other available payment methods at checkout.',
                'order' => 2
            ],
            [
                'category' => 'Delivery',
                'question' => 'How long does delivery take?',
                'answer' => 'Standard delivery takes 3-5 business days. Express delivery is available for faster shipping.',
                'order' => 1
            ],
            [
                'category' => 'My Orders',
                'question' => 'How can I track my order?',
                'answer' => 'You can track your order using the tracking number provided in your confirmation email.',
                'order' => 1
            ],
            [
                'category' => 'Product & Services',
                'question' => 'What is your return policy?',
                'answer' => 'We offer a 30-day return policy for unused products in original packaging.',
                'order' => 1
            ]
        ];

        foreach ($faqs as $faq) {
            Faq::create($faq);
        }
    }
}
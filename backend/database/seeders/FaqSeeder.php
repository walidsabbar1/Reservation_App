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
                'category' => 'Réservation',
                'question' => 'Quand ma réservation est-elle confirmée ?',
                'answer' => 'Votre réservation est confirmée immédiatement après le paiement. Vous recevrez un email de confirmation.',
                'order' => 1
            ],
            [
                'category' => 'Réservation',
                'question' => 'Comment puis-je modifier ma réservation ?',
                'answer' => 'Vous pouvez modifier votre réservation en contactant notre service client par téléphone ou email jusqu\'à 24h avant la date prévue.',
                'order' => 2
            ],
            [
                'category' => 'Paiement',
                'question' => 'Quels moyens de paiement acceptez-vous ?',
                'answer' => 'Nous acceptons les cartes bancaires (Visa, Mastercard), PayPal, et les virements bancaires.',
                'order' => 1
            ],
            [
                'category' => 'Annulation',
                'question' => 'Quelle est votre politique d\'annulation ?',
                'answer' => 'Les annulations sont possibles jusqu\'à 48h avant la réservation pour un remboursement complet. Passé ce délai, des frais peuvent s\'appliquer.',
                'order' => 1
            ],
            [
                'category' => 'Sur place',
                'question' => 'Que faire si j\'arrive en retard à ma réservation ?',
                'answer' => 'Merci de nous prévenir au plus vite. Nous garderons votre réservation pendant 15 minutes après l\'heure prévue, après quoi elle pourra être annulée.',
                'order' => 1
            ],
            [
                'category' => 'Spécifications',
                'question' => 'Puis-je faire une réservation pour un grand groupe ?',
                'answer' => 'Oui, nous acceptons les réservations de groupe. Merci de nous contacter directement pour les groupes de plus de 8 personnes.',
                'order' => 2
            ],
            [
                'category' => 'Accessibilité',
                'question' => 'Votre établissement est-il accessible aux personnes à mobilité réduite ?',
                'answer' => 'Oui, notre établissement est entièrement accessible avec des places réservées et des sanitaires adaptés.',
                'order' => 1
            ]
        ];

        foreach ($faqs as $faq) {
            Faq::create($faq);
        }
    }
}
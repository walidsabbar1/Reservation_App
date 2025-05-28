<!DOCTYPE html>
<html>
<head>
    <title>Confirmation de Réservation</title>
    <style>
        body {
            font-family: Arial, sans-serif;
            line-height: 1.6;
            color: #333;
        }
        .container {
            max-width: 600px;
            margin: 0 auto;
            padding: 20px;
        }
        .header {
            background-color: #f8f9fa;
            padding: 20px;
            text-align: center;
            border-radius: 5px;
        }
        .details {
            margin: 20px 0;
            padding: 20px;
            background-color: #fff;
            border: 1px solid #ddd;
            border-radius: 5px;
        }
        .footer {
            text-align: center;
            margin-top: 20px;
            font-size: 12px;
            color: #666;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <h2>Confirmation de Réservation</h2>
        </div>
        
        <p>Bonjour {{ $user->name }} {{ $user->prenom }},</p>
        
        <p>Nous vous confirmons votre réservation pour le local suivant :</p>
        
        <div class="details">
            <p><strong>Numéro de réservation :</strong> {{ $reservation->reservation_number }}</p>
            <p><strong>Local :</strong> {{ $local->name }}</p>
            <p><strong>Date de début :</strong> {{ \Carbon\Carbon::parse($reservation->start_time)->format('d/m/Y H:i') }}</p>
            <p><strong>Date de fin :</strong> {{ \Carbon\Carbon::parse($reservation->end_time)->format('d/m/Y H:i') }}</p>
            <p><strong>Montant total :</strong> {{ number_format($reservation->price_total, 2) }} €</p>
            <p><strong>Statut :</strong> {{ ucfirst($reservation->status) }}</p>
        </div>

        @if($reservation->payment_required)
        <p>Un paiement est requis pour cette réservation. Vous recevrez bientôt une facture par email.</p>
        @endif

        <p>Si vous avez des questions, n'hésitez pas à nous contacter.</p>
        
        <div class="footer">
            <p>Ceci est un email automatique, merci de ne pas y répondre.</p>
        </div>
    </div>
</body>
</html> 
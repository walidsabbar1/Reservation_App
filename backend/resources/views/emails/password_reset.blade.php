<!DOCTYPE html>
<html lang="fr">
<head>
    <meta charset="UTF-8">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <title>Code de réinitialisation de mot de passe</title>
    <style>
        body {
            font-family: 'Arial', sans-serif;
            line-height: 1.6;
            color: #333333;
            margin: 0;
            padding: 0;
            background-color: #f7f7f7;
        }
        .container {
            max-width: 600px;
            margin: 20px auto;
            padding: 20px;
            background-color: #ffffff;
            border-radius: 8px;
            box-shadow: 0 4px 6px rgba(0, 0, 0, 0.1);
        }
        .header {
            text-align: center;
            padding-bottom: 20px;
            border-bottom: 1px solid #eeeeee;
        }
        .logo {
            max-width: 180px;
            height: auto;
            margin-bottom: 15px;
        }
        .content {
            padding: 20px 0;
        }
        .code {
            font-size: 24px;
            font-weight: bold;
            color: #2c3e50;
            text-align: center;
            margin: 20px 0;
            padding: 15px;
            background-color: #f8f9fa;
            border-radius: 4px;
            letter-spacing: 2px;
        }
        .footer {
            margin-top: 30px;
            padding-top: 20px;
            border-top: 1px solid #eeeeee;
            font-size: 12px;
            color: #777777;
            text-align: center;
        }
        .notice {
            background-color: #fff8e1;
            padding: 15px;
            border-radius: 4px;
            margin: 20px 0;
            font-size: 14px;
        }
    </style>
</head>
<body>
    <div class="container">
        <div class="header">
            <img src="{{ $message->embed(storage_path('app/public/logo-OFPPT.webp')) }}" alt="Logo" class="logo">
            <h2>Réinitialisation de votre mot de passe</h2>
        </div>
        
        <div class="content">
            <p>Bonjour,</p>
            <p>Vous avez demandé à réinitialiser votre mot de passe. Voici votre code de vérification :</p>
            
            <div class="code">{{ $verificationCode }}</div>
            
            <div class="notice">
                <p><strong>Important :</strong> Ce code est valable pendant <strong>5 minutes</strong> seulement. Ne le partagez avec personne.</p>
            </div>
            
            <p>Si vous n'êtes pas à l'origine de cette demande, veuillez ignorer cet e-mail ou nous contacter immédiatement.</p>
            
            <p>Cordialement,<br>L'équipe de support</p>
        </div>
        
        <div class="footer">
            <p>© {{ date('Y') }} Votre Société. Tous droits réservés.</p>
            <p>
                <a href="{{ url('/') }}" style="color: #3498db; text-decoration: none;">Visitez notre site</a> | 
                <a href="{{ url('/contact') }}" style="color: #3498db; text-decoration: none;">Contactez-nous</a> | 
                <a href="{{ url('/confidentialite') }}" style="color: #3498db; text-decoration: none;">Politique de confidentialité</a>
            </p>
            <p>Cet e-mail a été envoyé automatiquement, merci de ne pas y répondre.</p>
        </div>
    </div>
</body>
</html>
<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Votre QR Code de connexion</title>
</head>
<body style="font-family: Arial, sans-serif; background-color: #f6f6f6; padding: 20px;">
    <table style="max-width: 600px; margin: 0 auto; background-color: white; padding: 20px; border-radius: 6px;">
        <tr>
            <td>
                <h2 style="color: #333;">Bonjour {{ $userName }}!</h2>

                <p>Voici votre QR code de connexion pour l'email: <strong>{{ $email }}</strong></p>
                <p>Vous pouvez utiliser ce QR code pour vous connecter à votre compte en le scannant.</p>

                <div style="border-left: 4px solid #3490dc; background-color: #f1f5f9; padding: 10px; margin: 20px 0;">
                    <p style="margin: 0;"><strong>Instructions:</strong></p>
                    <ul style="margin: 10px 0; padding-left: 20px;">
                        <li>Ce QR code est valide pendant {{ $expiryTime }}</li>
                        <li>Scannez-le avec notre application pour vous connecter</li>
                        <li>Gardez ce QR code en sécurité comme votre mot de passe</li>
                    </ul>
                </div>

                <p style="text-align: center;">
                    <img src="cid:qr_code_image" alt="QR Code" width="200" />
                </p>

                <div style="margin-top: 20px; padding: 10px; background-color: #fff3cd; border-radius: 4px;">
                    <p style="margin: 0; color: #856404;">
                        <strong>Note:</strong> Ce QR code est unique et ne doit pas être partagé avec d'autres personnes.
                    </p>
                </div>

                <p style="margin-top: 30px;">Merci,<br>{{ config('app.name') }}</p>
            </td>
        </tr>
    </table>
</body>
</html>

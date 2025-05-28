<!DOCTYPE html>
<html>
<head>
    <meta charset="UTF-8">
    <title>Your Login QR Code</title>
</head>
<body style="font-family: Arial, sans-serif; background-color: #f6f6f6; padding: 20px;">
    <table style="max-width: 600px; margin: 0 auto; background-color: white; padding: 20px; border-radius: 6px;">
        <tr>
            <td>
                <h2 style="color: #333;">Hello {{ $userName }}!</h2>

                <p>Here is your login QR code. You can use this to log in to your account by scanning it.</p>

                <div style="border-left: 4px solid #3490dc; background-color: #f1f5f9; padding: 10px; margin: 20px 0;">
                    Scan this QR code with our mobile app to log in:
                </div>

                <p style="text-align: center;">
                    <img src="cid:qr_code_image" alt="QR Code" width="200" />
                </p>

                <p style="margin-top: 30px;">Thanks,<br>{{ config('app.name') }}</p>
            </td>
        </tr>
    </table>
</body>
</html>

<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;
use SimpleSoftwareIO\QrCode\Facades\QrCode;
use Illuminate\Support\Facades\Storage;

class QrCodeMail extends Mailable
{
    use Queueable, SerializesModels;

    public $qrToken;
    public $userName;
    public $email;

    public function __construct($qrToken, $userName)
    {
        $this->qrToken = $qrToken;
        $this->userName = $userName;
        
        try {
            $decodedData = json_decode(base64_decode($qrToken), true);
            $this->email = $decodedData['email'] ?? '';
        } catch (\Exception $e) {
            $this->email = '';
        }
    }

    public function build()
    {
        // Generate QR code as SVG
        $svgContent = QrCode::format('svg')
            ->size(200)
            ->generate($this->qrToken);

        // Save it temporarily
        $filePath = storage_path('app/public/qr-code.svg');
        file_put_contents($filePath, $svgContent);

        return $this->subject('Votre QR Code de connexion')
            ->view('emails.qr-code')
            ->with([
                'userName' => $this->userName,
                'email' => $this->email,
                'expiryTime' => '15 minutes'
            ])
            ->attach($filePath, [
                'as' => 'qr-code.svg',
                'mime' => 'image/svg+xml',
            ])
            ->withSwiftMessage(function ($message) use ($filePath) {
                $message->embed($filePath, 'qr_code_image');
            });
    }
}

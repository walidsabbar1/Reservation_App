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

    public function __construct($qrToken, $userName)
    {
        $this->qrToken = $qrToken;
        $this->userName = $userName;
    }

    public function build()
    {
        // Generate QR code as SVG (no imagick needed)
        $svgContent = QrCode::format('svg')
            ->size(200)
            ->generate($this->qrToken);

        // Save it temporarily
        $filePath = storage_path('app/public/qr-code.svg');
        file_put_contents($filePath, $svgContent);

        return $this->subject('Your Login QR Code')
            ->view('emails.qr-code')
            ->with([
                'userName' => $this->userName,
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

<?php

namespace App\Mail;

use Illuminate\Bus\Queueable;
use Illuminate\Mail\Mailable;
use Illuminate\Queue\SerializesModels;

class PasswordAdminResetMail extends Mailable
{
    use Queueable, SerializesModels;

    public $code;

    public function __construct($code)
    {
        $this->code = $code;
    }

    public function build()
    {
        return $this->subject('Réinitialisation de votre mot de passe administrateur')
                    ->view('emails.admin_password_reset')
                    ->with(['code' => $this->code]);
    }
}
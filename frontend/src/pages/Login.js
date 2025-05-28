import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../components/Api';
import '../assets/css/dirEspace.css';
import { useAuth } from '../components/AuthContext';
import axios from 'axios';
import { Html5QrcodeScanner, Html5QrcodeScanType } from 'html5-qrcode';
import jsQR from 'jsqr';

function Login() {
    

  const handleQRCodeLogin = () => {
    // Check if we're in a secure context
    if (!window.isSecureContext) {
      setQrMessage({
        type: 'error',
        text: 'L\'accès à la caméra nécessite une connexion sécurisée (HTTPS). Veuillez utiliser une connexion sécurisée pour scanner le QR code.'
      });
      return;
    }
    setShowQRScanner(true);
  };



  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [captchaText, setCaptchaText] = useState("");
  const [userCaptcha, setUserCaptcha] = useState("");
  const [captchaImage, setCaptchaImage] = useState("");

  // Password reset states
  const [forgotPassword, setForgotPassword] = useState(false);
  const [resetEmail, setResetEmail] = useState('');
  const [verificationCode, setVerificationCode] = useState('');
  const [newPassword, setNewPassword] = useState('');
  const [confirmPassword, setConfirmPassword] = useState('');
  const [resetMessage, setResetMessage] = useState('');
  const [resetStep, setResetStep] = useState(1); // 1: Email, 2: Code + Password

  const navigate = useNavigate();
  const { user, login, logout } = useAuth();
  const [error, setError] = useState('');

  const [showQRScanner, setShowQRScanner] = useState(false);
  const [qrMessage, setQrMessage] = useState('');
  const [qrScanner, setQrScanner] = useState(null);
  const [showImageUpload, setShowImageUpload] = useState(false);
  const fileInputRef = useRef(null);

  const handleSubmit = async (e) => {
    e.preventDefault();
    try {
      await login({ email, password });
    } catch (err) {
      setError('Échec de la connexion');
    }
  };

  useEffect(() => {
    if (user) {
      navigate('/');
    }
    generateCaptcha();
  }, [user, navigate]);

  const generateCaptcha = () => {
    const chars = "0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZ";
    let captcha = "";
    for (let i = 0; i < 5; i++) {
      captcha += chars[Math.floor(Math.random() * chars.length)];
    }
    setCaptchaText(captcha);
    
    const canvas = document.createElement("canvas");
    const ctx = canvas.getContext("2d");
    canvas.width = window.innerWidth < 768 ? 120 : 150;
    canvas.height = 50;
    
    ctx.fillStyle = "#f8f9fa";
    ctx.fillRect(0, 0, canvas.width, canvas.height);
    
    ctx.font = window.innerWidth < 768 ? "24px Arial" : "30px Arial";
    ctx.fillStyle = "#333";
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    
    for (let i = 0; i < captcha.length; i++) {
      ctx.save();
      ctx.translate(25 + i * (window.innerWidth < 768 ? 20 : 25), 25);
      ctx.rotate((Math.random() - 0.5) * 0.4);
      ctx.fillText(captcha[i], 0, 0);
      ctx.restore();
    }
    
    for (let i = 0; i < 100; i++) {
      ctx.fillStyle = `rgba(0, 0, 0, ${Math.random() * 0.2})`;
      ctx.fillRect(
        Math.random() * canvas.width,
        Math.random() * canvas.height,
        1,
        1
      );
    }
    
    setCaptchaImage(canvas.toDataURL());
    setUserCaptcha("");
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    
    if (userCaptcha !== captchaText) {
      setMessage({
        type: 'error',
        text: "Le code de vérification est incorrect"
      });
      generateCaptcha();
      return;
    }
    setMessage("");
    setError('');

    try {
      
      const response = await API.post('/login', {
        email,
        password
      });

      setMessage({
        type: 'success',
        text: "Connexion réussie ! Redirection en cours..."
      });

      await login({ email, password });
      
      setTimeout(() => {
        window.location.href = '/';
      }, 1500);

    } catch (err) {
      const errorMessage = err.response?.data?.message || "Échec de la connexion";
      setMessage({
        type: 'error',
        text: translateErrorMessage(errorMessage)
      });
      generateCaptcha();
      
      console.error('Login error:', {
        status: err.response?.status,
        data: err.response?.data,
        message: err.message
      });
    }
  };

  const translateErrorMessage = (message) => {
    if (!message) return "Une erreur inconnue est survenue";
    
    const translations = {
      'The selected email is invalid': "L'adresse email est invalide",
      'The verification code is invalid': "Le code de vérification est incorrect",
      'The code field must be 6 characters. (and 1 more error)': "Le code de verification doit contenir 6 caractères",
      'The new password field must be at least 8 characters.': "Le mot de passe doit contenir au moins 8 caractères",
      'The password confirmation does not match.': "La confirmation du mot de passe ne correspond pas",
      'Password reset failed': "Échec de la réinitialisation du mot de passe",
      'Failed to send verification code': "Échec de l'envoi du code de vérification"
    };

    for (const [english, french] of Object.entries(translations)) {
      if (message.includes(english)) {
        return french;
      }
    }
    
    return message;
  };

  const handleSendCode = async (e) => {
    e.preventDefault();
    setResetMessage('');
    try {
      const response = await API.post('/send-reset-code', { 
        email: resetEmail 
      });
      setResetMessage({
        type: 'success',
        text: 'Un code de vérification a été envoyé à votre adresse email.'
      });
      setResetStep(2);
    } catch (err) {
      const errorMessage = err.response?.data?.message || "Échec de l'envoi du code de vérification";
      setResetMessage({
        type: 'error',
        text: translateErrorMessage(errorMessage)
      });
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setResetMessage('');
    
    if (newPassword !== confirmPassword) {
      setResetMessage({
        type: 'error',
        text: 'Les mots de passe ne correspondent pas.'
      });
      return;
    }
    
    try {
      const res = await API.post('/reset-password', { 
        email: resetEmail,
        code: verificationCode,
        new_password: newPassword,
        new_password_confirmation: confirmPassword
      });
      
      setResetMessage({
        type: 'success',
        text: 'Votre mot de passe a été réinitialisé avec succès !'
      });
      setTimeout(() => {
        setForgotPassword(false);
        setResetStep(1);
        setResetEmail('');
        setVerificationCode('');
        setNewPassword('');
        setConfirmPassword('');
      }, 2000);
    } catch (err) {
      const errorMessage = err.response?.data?.message || "Échec de la réinitialisation du mot de passe";
      setResetMessage({
        type: 'error',
        text: translateErrorMessage(errorMessage)
      });
    }
  };

  const handleQRCodeSuccess = async (decodedText) => {
    try {
      setQrMessage({
        type: 'info',
        text: 'Traitement du QR code...'
      });

      // Try to decode the QR code data
      let decodedData;
      try {
        decodedData = JSON.parse(atob(decodedText));
        console.log('Decoded QR data:', decodedData); // Debug log
      } catch (e) {
        console.error('QR code decoding error:', e);
        throw new Error('Format de QR code invalide');
      }

      // Validate the decoded data
      if (!decodedData || !decodedData.email || !decodedData.token) {
        console.error('Invalid QR data structure:', decodedData); // Debug log
        throw new Error('QR code invalide');
      }

      // Make the login request
      const response = await API.post('/qr-login', {
        qr_token: decodedText,
        email: decodedData.email
      });

      if (response.data && response.data.token) {
        setQrMessage({
          type: 'success',
          text: 'Connexion réussie ! Redirection en cours...'
        });

        // Store the token and user data
        localStorage.setItem('token', response.data.token);
        if (response.data.user) {
          localStorage.setItem('user', JSON.stringify(response.data.user));
        }

        // Redirect to home page
        setTimeout(() => {
          window.location.href = '/';
        }, 1500);
      } else {
        throw new Error('Réponse invalide du serveur');
      }
    } catch (err) {
      console.error('QR code error:', err);
      let errorMessage = 'Erreur lors de la lecture du QR code';
      
      if (err.response) {
        // Handle specific error responses
        switch (err.response.status) {
          case 422:
            errorMessage = 'Format de QR code invalide';
            break;
          case 401:
            errorMessage = 'QR code expiré ou invalide';
            break;
          default:
            errorMessage = err.response.data?.message || errorMessage;
        }
      }

      setQrMessage({
        type: 'error',
        text: errorMessage
      });
      
      // Clear the scanner after error
      if (qrScanner) {
        qrScanner.clear();
      }
      
      // Restart the scanner after a short delay
      setTimeout(() => {
        const scanner = new Html5QrcodeScanner(
          "qr-reader",
          { 
            fps: 10,
            qrbox: { width: 300, height: 300 },
            aspectRatio: 1.0,
            showTorchButtonIfSupported: true,
            showZoomSliderIfSupported: true,
            formatsToSupport: ['QR_CODE'],
            rememberLastUsedCamera: true,
            supportedScanTypes: [Html5QrcodeScanType.SCAN_TYPE_CAMERA],
            videoConstraints: {
              facingMode: { ideal: "environment" }
            }
          },
          false
        );
        scanner.render(handleQRCodeSuccess, handleQRCodeError);
        setQrScanner(scanner);
      }, 2000);
    }
  };

  const handleQRCodeError = (error) => {
    console.error('QR Code scanning error:', error);
    
    // More specific error messages based on the error type
    let errorMessage = 'Erreur lors de la lecture du QR code. Veuillez réessayer.';
    
    if (error.includes('No MultiFormat Readers')) {
      errorMessage = 'Impossible de détecter le QR code. Assurez-vous que le code est bien visible et que la caméra est stable.';
    } else if (error.includes('Permission denied')) {
      errorMessage = 'Accès à la caméra refusé. Veuillez autoriser l\'accès à la caméra.';
    } else if (error.includes('No camera found')) {
      errorMessage = 'Aucune caméra détectée. Veuillez connecter une caméra.';
    } else if (error.includes('secure context')) {
      errorMessage = 'L\'accès à la caméra nécessite une connexion sécurisée (HTTPS). Veuillez utiliser une connexion sécurisée pour scanner le QR code.';
    }

    setQrMessage({
      type: 'error',
      text: errorMessage
    });

    // Only restart scanner if we're in a secure context
    if (window.isSecureContext) {
      setTimeout(() => {
        if (qrScanner) {
          qrScanner.clear();
          const newScanner = new Html5QrcodeScanner(
            "qr-reader",
            { 
              fps: 10,
              qrbox: { width: 300, height: 300 },
              aspectRatio: 1.0,
              showTorchButtonIfSupported: true,
              showZoomSliderIfSupported: true,
              formatsToSupport: ['QR_CODE'],
              rememberLastUsedCamera: true,
              supportedScanTypes: [Html5QrcodeScanType.SCAN_TYPE_CAMERA],
              videoConstraints: {
                facingMode: { ideal: "environment" }
              }
            },
            false
          );
          newScanner.render(handleQRCodeSuccess, handleQRCodeError);
          setQrScanner(newScanner);
        }
      }, 2000);
    }
  };

  const handleImageUpload = async (event) => {
    const file = event.target.files[0];
    if (!file) return;

    try {
      setQrMessage({
        type: 'info',
        text: 'Traitement de l\'image...'
      });

      const reader = new FileReader();
      reader.onload = async (e) => {
        try {
          // Create an image element
          const img = new Image();
          img.onload = async () => {
            try {
              // Create a canvas to process the image
              const canvas = document.createElement('canvas');
              const ctx = canvas.getContext('2d');
              
              // Set canvas size to match image
              canvas.width = img.width;
              canvas.height = img.height;
              
              // Draw image on canvas
              ctx.drawImage(img, 0, 0);
              
              // Get image data
              const imageData = ctx.getImageData(0, 0, canvas.width, canvas.height);
              
              // Try to scan the QR code using jsQR
              const code = jsQR(imageData.data, imageData.width, imageData.height, {
                inversionAttempts: "dontInvert",
              });

              if (code) {
                console.log('QR Code found:', code.data);
                await handleQRCodeSuccess(code.data);
              } else {
                // If jsQR fails, try with Html5QrcodeScanner as fallback
                const result = await Html5QrcodeScanner.scanFile(canvas.toDataURL('image/png'), true);
                if (result && result.length > 0) {
                  console.log('QR Code found with fallback:', result[0].decodedText);
                  await handleQRCodeSuccess(result[0].decodedText);
                } else {
                  // Try one more time with the original image
                  const result2 = await Html5QrcodeScanner.scanFile(e.target.result, true);
                  if (result2 && result2.length > 0) {
                    console.log('QR Code found in original image:', result2[0].decodedText);
                    await handleQRCodeSuccess(result2[0].decodedText);
                  } else {
                    throw new Error('Aucun QR code trouvé dans l\'image');
                  }
                }
              }
            } catch (error) {
              console.error('QR code processing error:', error);
              setQrMessage({
                type: 'error',
                text: 'Impossible de lire le QR code. Veuillez essayer de sauvegarder l\'image et la réimporter.'
              });
            }
          };
          
          img.onerror = () => {
            setQrMessage({
              type: 'error',
              text: 'Erreur lors du chargement de l\'image'
            });
          };
          
          img.src = e.target.result;
        } catch (error) {
          console.error('Image processing error:', error);
          setQrMessage({
            type: 'error',
            text: 'Erreur lors du traitement de l\'image'
          });
        }
      };
      
      reader.onerror = () => {
        setQrMessage({
          type: 'error',
          text: 'Erreur lors de la lecture du fichier'
        });
      };
      
      reader.readAsDataURL(file);
    } catch (error) {
      console.error('File handling error:', error);
      setQrMessage({
        type: 'error',
        text: 'Erreur lors du traitement du fichier'
      });
    }
  };

  useEffect(() => {
    if (showQRScanner) {
      // Double check secure context before initializing scanner
      if (!window.isSecureContext) {
        setQrMessage({
          type: 'error',
          text: 'L\'accès à la caméra nécessite une connexion sécurisée (HTTPS). Veuillez utiliser une connexion sécurisée pour scanner le QR code.'
        });
        setShowQRScanner(false);
        return;
      }

      const scanner = new Html5QrcodeScanner(
        "qr-reader",
        { 
          fps: 10,
          qrbox: { width: 300, height: 300 },
          aspectRatio: 1.0,
          showTorchButtonIfSupported: true,
          showZoomSliderIfSupported: true,
          formatsToSupport: ['QR_CODE'],
          rememberLastUsedCamera: true,
          supportedScanTypes: [Html5QrcodeScanType.SCAN_TYPE_CAMERA],
          videoConstraints: {
            facingMode: { ideal: "environment" }
          }
        },
        false
      );
      
      scanner.render(handleQRCodeSuccess, handleQRCodeError);
      setQrScanner(scanner);

      return () => {
        if (qrScanner) {
          qrScanner.clear();
        }
      };
    }
  }, [showQRScanner]);

  return ( 
    <div className="container mt-5" style={{ fontFamily: "'Roboto', sans-serif", fontWeight: 500 }}>
      <div className="container mt-4">
        <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light px-2">
          <div className="p-4 p-md-5 rounded bg-white shadow w-100" style={{ maxWidth: "500px" }}>
            <div className="text-center mb-4">
              <h2 className="fw-bold mb-3" style={{ fontSize: "1.8rem" }}>Connexion</h2>
              <p className="text-muted" style={{ fontSize: "1rem" }}>Accédez à votre espace personnel</p>
            </div>
            
            <form onSubmit={handleLogin}>
              {message && (
                <div className={`alert alert-${message.type} d-flex align-items-center mb-3`} style={{ fontSize: "1rem" }}>
                  {message.type === 'success' ? (
                    <i className="bi bi-check-circle-fill me-2 fs-5"></i>
                  ) : (
                    <i className="bi bi-exclamation-triangle-fill me-2 fs-5"></i>
                  )}
                  <div>{message.text}</div>
                </div>
              )}

              
              <button 
                type="button"
                onClick={handleQRCodeLogin}
                className="btn btn-outline-primary w-100 py-3 fw-semibold rounded-pill mb-3"
                style={{ fontSize: "1.1rem" }}
              >
                <i className="bi bi-qr-code me-2"></i>
                Se connecter par QR Code
              </button>


              <div className="mb-3">
                <label className="form-label fw-semibold" style={{ fontSize: "1rem" }}>
                  <i className="bi bi-envelope-fill me-2 text-primary"></i>
                  Email
                </label>
                <div className="input-group">
                  <span className="input-group-text">
                    <i className="bi bi-envelope"></i>
                  </span>
                  <input
                    type="email"
                    className="form-control form-control-lg"
                    placeholder="Entrez votre email"
                    onChange={(e) => setEmail(e.target.value)}
                    value={email}
                    required
                    style={{ fontSize: "1rem" }}
                  />
                </div>
              </div>
              
              <div className="mb-3">
                <label className="form-label fw-semibold" style={{ fontSize: "1rem" }}>
                  <i className="bi bi-lock-fill me-2 text-primary"></i>
                  Mot de passe
                </label>
                <div className="input-group">
                  <span className="input-group-text">
                    <i className="bi bi-lock"></i>
                  </span>
                  <input
                    type="password"
                    className="form-control form-control-lg"
                    placeholder="Entrez votre mot de passe"
                    onChange={(e) => setPassword(e.target.value)}
                    value={password}
                    required
                    style={{ fontSize: "1rem" }}
                  />
                </div>
              </div>
              
              <div className="d-flex justify-content-end mb-3">
                <button
                  type="button"
                  className="btn btn-link text-decoration-none p-0"
                  onClick={() => {
                    setForgotPassword(true);
                    setResetStep(1);
                    setResetMessage('');
                  }}
                  style={{ fontSize: "0.9rem" }}
                >
                  <i className="bi bi-question-circle me-1"></i>
                  Mot de passe oublié ?
                </button>
              </div>
              
              <div className="mb-4">
                <label className="form-label fw-semibold" style={{ fontSize: "1rem" }}>
                  <i className="bi bi-shield-fill-check me-2 text-primary"></i>
                  Code de vérification
                </label>
                <div className="d-flex align-items-center mb-2 gap-2">
                  <img 
                    src={captchaImage} 
                    alt="CAPTCHA" 
                    className="img-fluid border rounded"
                    style={{ height: "50px", minWidth: "120px" }}
                  />
                  <button 
                    type="button" 
                    className="btn btn-outline-secondary btn-sm"
                    onClick={generateCaptcha}
                    style={{ fontSize: "0.9rem" }}
                  >
                    <i className="bi bi-arrow-clockwise me-1"></i> 
                    <span className="d-none d-sm-inline">Regénérer</span>
                  </button>
                </div>
                <div className="input-group">
                  <span className="input-group-text">
                    <i className="bi bi-patch-check"></i>
                  </span>
                  <input
                    type="text"
                    className="form-control form-control-lg"
                    placeholder="Entrez le code ci-dessus"
                    onChange={(e) => setUserCaptcha(e.target.value)}
                    value={userCaptcha}
                    required
                    style={{ fontSize: "1rem" }}
                  />
                </div>
              </div>
              
              <button 
                type="submit" 
                className="btn btn-primary w-100 py-3 fw-semibold rounded-pill"
                style={{ fontSize: "1.1rem" }}
              >
                <i className="bi bi-box-arrow-in-right me-2"></i>
                Se Connecter
              </button>
            </form>
          </div>
        </div>
      </div>

     {/* Fixed Forgot Password Modal */}
{forgotPassword && (
  <>
    <div 
      className="modal-backdrop show" 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        backgroundColor: 'rgba(0,0,0,0.5)',
        zIndex: 1040
      }}
    ></div>
    
    <div 
      className="modal show d-block" 
      tabIndex="-1" 
      style={{
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        zIndex: 1050,
        overflow: 'auto',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center'
      }}
    >
      <div className="modal-dialog modal-dialog-centered">
        <div className="modal-content border-0 shadow-lg" style={{ width: '100%' }}>
          <div className="modal-header bg-primary text-white">
            <h5 className="modal-title">
              <i className="bi bi-shield-lock me-2"></i>
              {resetStep === 1 ? 'Réinitialisation du mot de passe' : 'Définir un nouveau mot de passe'}
            </h5>
            <button
              type="button"
              className="btn-close btn-close-white"
              onClick={() => {
                setForgotPassword(false);
                setResetStep(1);
                setResetMessage('');
                setResetEmail('');
              }}
              aria-label="Close"
            ></button>
          </div>
          <div className="modal-body p-4">
            {resetMessage && (
              <div className={`alert ${resetMessage.type === 'success' ? 'alert-success' : 'alert-danger'} d-flex align-items-center`} style={{
                backgroundColor: resetMessage.type === 'success' ? '#d1e7dd' : '#f8d7da',
                borderColor: resetMessage.type === 'success' ? '#badbcc' : '#f5c2c7',
                color: resetMessage.type === 'success' ? '#0f5132' : '#842029'
              }}>
                {resetMessage.type === 'success' ? (
                  <i className="bi bi-check-circle-fill me-2 fs-5"></i>
                ) : (
                  <i className="bi bi-exclamation-triangle-fill me-2 fs-5"></i>
                )}
                <div>
                  {resetMessage.text}
                  {resetMessage.text.includes('envoyé') && (
                    <div className="small mt-1" style={{
                      color: resetMessage.type === 'success' ? '#0c4128' : '#5f2120'
                    }}>Vérifiez votre boîte de réception et vos spams.</div>
                  )}
                </div>
              </div>
            )}

            {resetStep === 1 ? (
              <form onSubmit={handleSendCode}>
                <div className="mb-4">
                  <p className="text-muted mb-3">
                    <i className="bi bi-info-circle me-2"></i>
                    Entrez votre adresse email pour recevoir un code de vérification.
                  </p>
                  <div className="input-group mb-3">
                    <span className="input-group-text">
                      <i className="bi bi-envelope"></i>
                    </span>
                    <input
                      type="email"
                      value={resetEmail}
                      onChange={(e) => setResetEmail(e.target.value)}
                      className="form-control form-control-lg"
                      required
                      placeholder="Entrez votre email"
                    />
                  </div>
                </div>
                <div className="d-grid gap-2">
                  <button 
                    type="submit" 
                    className="btn btn-primary py-3 rounded-pill"
                  >
                    <i className="bi bi-send-fill me-2"></i>
                    Envoyer le code
                  </button>
                </div>
              </form>
            ) : (
              <form onSubmit={handleResetPassword}>
                <div className="mb-4">
                  <p className="text-muted mb-3">
                    <i className="bi bi-key-fill me-2"></i>
                    Entrez le code reçu par email et définissez un nouveau mot de passe.
                  </p>
                  
                  <div className="input-group mb-3">
                    <span className="input-group-text">
                      <i className="bi bi-patch-check"></i>
                    </span>
                    <input
                      type="text"
                      value={verificationCode}
                      onChange={(e) => setVerificationCode(e.target.value)}
                      className="form-control form-control-lg"
                      required
                      placeholder="Code de vérification"
                    />
                  </div>
                  
                  <div className="input-group mb-3">
                    <span className="input-group-text">
                      <i className="bi bi-lock"></i>
                    </span>
                    <input
                      type="password"
                      value={newPassword}
                      onChange={(e) => setNewPassword(e.target.value)}
                      className="form-control form-control-lg"
                      required
                      placeholder="Nouveau mot de passe"
                    />
                  </div>
                  
                  <div className="input-group mb-3">
                    <span className="input-group-text">
                      <i className="bi bi-lock-fill"></i>
                    </span>
                    <input
                      type="password"
                      value={confirmPassword}
                      onChange={(e) => setConfirmPassword(e.target.value)}
                      className="form-control form-control-lg"
                      required
                      placeholder="Confirmez le mot de passe"
                    />
                  </div>
                  
                  {newPassword && confirmPassword && newPassword !== confirmPassword && (
                    <div className="alert alert-danger small py-2 d-flex align-items-center" style={{
                      backgroundColor: '#f8d7da',
                      borderColor: '#f5c2c7',
                      color: '#842029'
                    }}>
                      <i className="bi bi-exclamation-triangle-fill me-2"></i>
                      Les mots de passe ne correspondent pas.
                    </div>
                  )}
                </div>
                
                <div className="d-grid gap-2">
                  <div className="d-flex gap-2">
                    <button 
                      type="button" 
                      className="btn btn-outline-secondary flex-grow-1 py-2 rounded-pill"
                      onClick={() => {
                        setResetStep(1);
                        setResetMessage('');
                      }}
                    >
                      <i className="bi bi-arrow-left me-2"></i>
                      Retour
                    </button>
                    <button 
                      type="submit" 
                      className="btn btn-success flex-grow-1 py-2 rounded-pill"
                      disabled={newPassword !== confirmPassword}
                    >
                      <i className="bi bi-check-circle-fill me-2"></i>
                      Réinitialiser
                    </button>
                  </div>
                </div>
              </form>
            )}
          </div>
          {resetStep === 1 && (
            <div className="modal-footer bg-light">
              <small className="text-muted">
                <i className="bi bi-shield-lock me-1"></i>
                Nous ne partagerons jamais votre email avec qui que ce soit.
              </small>
            </div>
          )}
        </div>
      </div>
    </div>
  </>
)}

      {/* QR Code Scanner Modal */}
      {showQRScanner && (
        <>
          <div className="modal-backdrop show" style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            backgroundColor: 'rgba(0,0,0,0.5)',
            zIndex: 1040
          }}></div>
          
          <div className="modal show d-block" tabIndex="-1" style={{
            position: 'fixed',
            top: 0,
            left: 0,
            right: 0,
            bottom: 0,
            zIndex: 1050,
            overflow: 'auto',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center'
          }}>
            <div className="modal-dialog modal-dialog-centered">
              <div className="modal-content border-0 shadow-lg">
                <div className="modal-header bg-primary text-white">
                  <h5 className="modal-title">
                    <i className="bi bi-qr-code me-2"></i>
                    Scanner le QR Code
                  </h5>
                  <button
                    type="button"
                    className="btn-close btn-close-white"
                    onClick={() => {
                      setShowQRScanner(false);
                      if (qrScanner) {
                        qrScanner.clear();
                      }
                    }}
                    aria-label="Close"
                  ></button>
                </div>
                <div className="modal-body p-4">
                  {qrMessage && (
                    <div className={`alert alert-${qrMessage.type} d-flex align-items-center mb-3`}>
                      {qrMessage.type === 'success' ? (
                        <i className="bi bi-check-circle-fill me-2 fs-5"></i>
                      ) : (
                        <i className="bi bi-exclamation-triangle-fill me-2 fs-5"></i>
                      )}
                      <div>{qrMessage.text}</div>
                    </div>
                  )}

                  <div className="mb-3">
                    <button
                      type="button"
                      className="btn btn-outline-primary w-100 mb-3"
                      onClick={() => setShowImageUpload(!showImageUpload)}
                    >
                      <i className="bi bi-image me-2"></i>
                      {showImageUpload ? 'Utiliser la caméra' : 'Importer une image'}
                    </button>

                    {showImageUpload ? (
                      <div className="text-center">
                        <input
                          type="file"
                          ref={fileInputRef}
                          accept="image/*"
                          onChange={handleImageUpload}
                          style={{ display: 'none' }}
                        />
                        <button
                          type="button"
                          className="btn btn-primary w-100"
                          onClick={() => fileInputRef.current.click()}
                        >
                          <i className="bi bi-upload me-2"></i>
                          Sélectionner une image
                        </button>
                        <small className="text-muted d-block mt-2">
                          Formats acceptés: JPG, PNG, GIF
                        </small>
                      </div>
                    ) : (
                      <div id="qr-reader" className="w-100"></div>
                    )}
                  </div>
                </div>
                <div className="modal-footer bg-light">
                  <small className="text-muted">
                    <i className="bi bi-info-circle me-1"></i>
                    {showImageUpload 
                      ? 'Importez une image contenant le QR code'
                      : 'Scannez le QR code reçu par email pour vous connecter'}
                  </small>
                </div>
              </div>
            </div>
          </div>
        </>
      )}
</div>
);
}


export default Login;
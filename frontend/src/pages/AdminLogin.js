import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import API from '../components/Api';
import '../assets/css/dirEspace.css';
import { useAuth } from '../components/AuthContext';
import axios from 'axios';

function AdminLogin({ onAdminLogin }) {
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
  const [resetStep, setResetStep] = useState(1);

  const navigate = useNavigate();
  const { admin, loginAdmin, logout } = useAuth();
  const [error, setError] = useState('');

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

  useEffect(() => {
    if (admin) {
      navigate('/admin');
    }
    generateCaptcha();
  }, [admin, navigate]);

  const handleLogin = async (e) => {
    e.preventDefault();
    
    if (userCaptcha !== captchaText) {
      setMessage("Le code de vérification est incorrect");
      generateCaptcha();
      return;
    }

    try {
      const credentials = {
      email: email,
      password: password,
      // Add any other required fields your API expects
    };

    // Use the onAdminLogin prop from App component
    const success = await onAdminLogin(credentials);
    
    if (success) {
      navigate('/admin'); // Use navigate instead of window.location
    } else {
      setMessage("Échec de la connexion administrateur");
      generateCaptcha();
    }
  } catch (err) {
    const errorMessage = err.response?.data?.message || 
                        err.response?.data?.error || 
                        "Échec de la connexion administrateur";
    setMessage(translateErrorMessage(errorMessage));
    generateCaptcha();
  }
  };

  const translateErrorMessage = (message) => {
    if (!message) return "Une erreur inconnue est survenue";
    
    const translations = {
      'The selected email is invalid': "L'adresse email administrateur est invalide",
      'The verification code is invalid': "Le code de vérification est incorrect",
      'The password must be at least 8 characters.': "Le mot de passe doit contenir au moins 8 caractères",
      'Password reset failed': "Échec de la réinitialisation du mot de passe",
      'Failed to send verification code': "Échec de l'envoi du code de vérification",
      'Invalid admin credentials': "Identifiants administrateur invalides"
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
      // API call to send verification code for admin
      await API.post('/admin/send-reset-code', { email: resetEmail });
      setResetMessage('success: Un code de vérification a été envoyé à votre adresse email administrateur.');
      setResetStep(2);
    } catch (err) {
      const errorMessage = err.response?.data?.message || "Échec de l'envoi du code de vérification";
      setResetMessage('error:' + translateErrorMessage(errorMessage));
    }
  };

  const handleResetPassword = async (e) => {
    e.preventDefault();
    setResetMessage('');
    
    if (newPassword !== confirmPassword) {
      setResetMessage('error: Les mots de passe ne correspondent pas.');
      return;
    }
    
    try {
      const res = await axios.post('http://localhost:8000/api/admin/reset-password', { 
        email: resetEmail,
        verification_code: verificationCode,
        new_password: newPassword,
        new_password_confirmation: confirmPassword
      });
      
      setResetMessage('success:Votre mot de passe administrateur a été réinitialisé avec succès !');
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
      setResetMessage('error:' + translateErrorMessage(errorMessage));
    }
  };

  return (
    <div className="container mt-5">
      <div className="container mt-4">
        <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light px-2">
          <div className="p-3 p-md-4 p-lg-5 rounded bg-white shadow w-100" style={{ maxWidth: "500px" }}>
            <h2 className="text-center mb-3 mb-md-4 h3">Connexion Administrateur</h2>
            <p className="text-center text-muted mb-4">
              <i className="fas fa-shield-alt me-2"></i>
              Accès sécurisé à l'interface d'administration
            </p>
            
            <form onSubmit={handleLogin}>
              {message && (
                <div className={`mt-3 mt-md-4 alert ${message.startsWith("Connexion") ? "alert-success" : "alert-danger"} mb-0`}>
                  {message}
                </div>
              )}
              <div className="mb-3">
                <label className="form-label fw-semibold">Email Administrateur</label>
                <input
                  type="email"
                  className="form-control form-control-lg"
                  placeholder="Entrez votre email administrateur"
                  onChange={(e) => setEmail(e.target.value)}
                  value={email}
                  required
                />
              </div>
              
              <div className="mb-3">
                <label className="form-label fw-semibold">Mot de passe</label>
                <input
                  type="password"
                  className="form-control form-control-lg"
                  placeholder="Entrez votre mot de passe"
                  onChange={(e) => setPassword(e.target.value)}
                  value={password}
                  required
                />
              </div>
              
              <div className="d-flex justify-content-end">
                <button
                  type="button"
                  className="btn btn-link"
                  onClick={() => {
                    setForgotPassword(true);
                    setResetStep(1);
                    setResetMessage('');
                  }}
                >
                  Mot de passe oublié ?
                </button>
              </div>
              
              <div className="mb-4">
                <label className="form-label fw-semibold">Code de vérification</label>
                <div className="d-flex align-items-center mb-2">
                  <img 
                    src={captchaImage} 
                    alt="CAPTCHA" 
                    className="img-fluid me-2 me-md-3 border rounded"
                    style={{ height: "50px", minWidth: "120px" }}
                  />
                  <button 
                    type="button" 
                    className="btn btn-sm btn-outline-secondary"
                    onClick={generateCaptcha}
                  >
                    <i className="bi bi-arrow-clockwise me-1"></i> 
                    <span className="d-none d-sm-inline">Regénérer</span>
                  </button>
                </div>
                <input
                  type="text"
                  className="form-control form-control-lg"
                  placeholder="Entrez le code ci-dessus"
                  onChange={(e) => setUserCaptcha(e.target.value)}
                  value={userCaptcha}
                  required
                />
              </div>
              
              <button 
                type="submit" 
                className="btn btn-primary w-100 py-2 fw-semibold"
              >
                Connexion Admin &nbsp;<i className="fa-solid fa-lock"></i>
              </button>
            </form>
          </div>
        </div>
      </div>

      {/* Forgot Password Modal */}
      <div className={`modal ${forgotPassword ? 'd-block' : 'd-none'}`} tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content border-0 shadow-lg">
            <div className="modal-header bg-primary text-white">
              <h5 className="modal-title">
                <i className="fas fa-shield-alt me-2"></i>
                {resetStep === 1 ? 'Réinitialisation du mot de passe Admin' : 'Définir un nouveau mot de passe Admin'}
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
                <div className={`alert alert-dismissible fade show ${
                  resetMessage.startsWith('success:') ? 'alert-success' : 
                  resetMessage.startsWith('error:') ? 'alert-danger' : 
                  'alert-danger'
                }`} role="alert">
                  <div className="d-flex align-items-center">
                    {resetMessage.startsWith('success:') ? (
                      <i className="fas fa-check-circle me-2 fs-4"></i>
                    ) : (
                      <i className="fas fa-exclamation-triangle me-2 fs-4"></i>
                    )}
                    <div>
                      {resetMessage.replace(/^(success:|error:)/, '')}
                      {resetMessage.includes('envoyé') && (
                        <div className="text-muted small mt-1">Vérifiez votre boîte de réception et vos spams.</div>
                      )}
                    </div>
                  </div>
                  <button 
                    type="button" 
                    className="btn-close" 
                    onClick={() => setResetMessage('')}
                  ></button>
                </div>
              )}

              {resetStep === 1 ? (
                <form onSubmit={handleSendCode}>
                  <div className="mb-4">
                    <p className="text-muted mb-3">
                      <i className="fas fa-info-circle me-2"></i>
                      Entrez votre adresse email administrateur pour recevoir un code de vérification.
                    </p>
                    <div className="form-floating mb-3">
                      <input
                        type="email"
                        value={resetEmail}
                        onChange={(e) => setResetEmail(e.target.value)}
                        className="form-control"
                        id="resetEmail"
                        required
                        placeholder="admin@example.com"
                      />
                      <label htmlFor="resetEmail">Email Administrateur</label>
                    </div>
                  </div>
                  <div className="d-grid gap-2">
                    <button 
                      type="submit" 
                      className="btn btn-primary py-2"
                    >
                      <i className="fas fa-paper-plane me-2"></i>
                      Envoyer le code
                    </button>
                  </div>
                </form>
              ) : (
                <form onSubmit={handleResetPassword}>
                  <div className="mb-4">
                    <p className="text-muted mb-3">
                      <i className="fas fa-key me-2"></i>
                      Entrez le code reçu par email et définissez un nouveau mot de passe administrateur.
                    </p>
                    
                    <div className="form-floating mb-3">
                      <input
                        type="text"
                        value={verificationCode}
                        onChange={(e) => setVerificationCode(e.target.value)}
                        className="form-control"
                        id="verificationCode"
                        required
                        placeholder="123456"
                      />
                      <label htmlFor="verificationCode">Code de vérification</label>
                    </div>
                    
                    <div className="form-floating mb-3">
                      <input
                        type="password"
                        value={newPassword}
                        onChange={(e) => setNewPassword(e.target.value)}
                        className="form-control"
                        id="newPassword"
                        required
                        placeholder="Nouveau mot de passe"
                      />
                      <label htmlFor="newPassword">Nouveau mot de passe</label>
                    </div>
                    
                    <div className="form-floating mb-3">
                      <input
                        type="password"
                        value={confirmPassword}
                        onChange={(e) => setConfirmPassword(e.target.value)}
                        className="form-control"
                        id="confirmPassword"
                        required
                        placeholder="Confirmez le mot de passe"
                      />
                      <label htmlFor="confirmPassword">Confirmez le mot de passe</label>
                    </div>
                    
                    {newPassword && confirmPassword && newPassword !== confirmPassword && (
                      <div className="alert alert-warning small py-2 mb-3">
                        <i className="fas fa-exclamation-triangle me-2"></i>
                        Les mots de passe ne correspondent pas.
                      </div>
                    )}
                  </div>
                  
                  <div className="d-grid gap-2">
                    <div className="d-flex gap-2">
                      <button 
                        type="button" 
                        className="btn btn-outline-secondary flex-grow-1"
                        onClick={() => {
                          setResetStep(1);
                          setResetMessage('');
                        }}
                      >
                        <i className="fas fa-arrow-left me-2"></i>
                        Retour
                      </button>
                      <button 
                        type="submit" 
                        className="btn btn-success flex-grow-1"
                        disabled={newPassword !== confirmPassword}
                      >
                        <i className="fas fa-check-circle me-2"></i>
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
                  <i className="fas fa-shield-alt me-1"></i>
                  Sécurité administrateur - Accès restreint
                </small>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AdminLogin;
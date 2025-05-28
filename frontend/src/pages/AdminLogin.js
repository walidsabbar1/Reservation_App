import React, { useState, useEffect } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import API from '../components/Api';
import '../assets/css/dirEspace.css';
import { useAuth } from '../components/AuthContext';
import axios from 'axios';
import '../assets/css/adminlogin.css'; 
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
      'Passwords don\'t match.': "Les mots de passe ne correspondent pas",
      'Passwords don\'t match': "Les mots de passe ne correspondent pas",
      'Invalid admin credentials': "Identifiants administrateur invalides",
      'Invalid or expired verification code': "Code de vérification invalide ou expiré", 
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
    const response = await API.post('/admin/send-reset-code', { 
      email: resetEmail 
    });
    
    if (response.data.success) {
      setResetMessage('success: Un code de vérification a été envoyé à votre adresse email administrateur.');
      setResetStep(2);
    } else {
      setResetMessage('error: ' + translateErrorMessage(response.data.message));
    }
  } catch (err) {
    const errorMessage = err.response?.data?.message || 
                        err.response?.data?.error || 
                        "Échec de l'envoi du code de vérification";
    setResetMessage('error: ' + translateErrorMessage(errorMessage));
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
    const response = await API.post('/admin/reset-password', { 
      email: resetEmail,
      code: verificationCode,
      password: newPassword,
      password_confirmation: confirmPassword
    });
    
    if (response.data.success) {
      setResetMessage('success: Votre mot de passe administrateur a été réinitialisé avec succès !');
      setTimeout(() => {
        setForgotPassword(false);
        setResetStep(1);
        setResetEmail('');
        setVerificationCode('');
        setNewPassword('');
        setConfirmPassword('');
      }, 2000);
    } else {
      setResetMessage('error: ' + translateErrorMessage(response.data.message));
    }
  } catch (err) {
    const errorMessage = err.response?.data?.message || 
                        err.response?.data?.error || 
                        "Échec de la réinitialisation du mot de passe";
    setResetMessage('error: ' + translateErrorMessage(errorMessage));
  }
};

  return (
    <div className="admin-login-container">
        <button 
  className="homepage-btn"
  onClick={() => navigate('/')} 
>
  <div className="homepage-btn-box">
    <span className="homepage-btn-elem">
      <svg viewBox="0 0 46 40" xmlns="http://www.w3.org/2000/svg">
        <path
          d="M46 20.038c0-.7-.3-1.5-.8-2.1l-16-17c-1.1-1-3.2-1.4-4.4-.3-1.2 1.1-1.2 3.3 0 4.4l11.3 11.9H3c-1.7 0-3 1.3-3 3s1.3 3 3 3h33.1l-11.3 11.9c-1 1-1.2 3.3 0 4.4 1.2 1.1 3.3.8 4.4-.3l16-17c.5-.5.8-1.1.8-1.9z"
        ></path>
      </svg>
    </span>
  </div>
  <span className="homepage-btn-text">Retour</span>
</button>
      {/* Main Login Card */}
      <div className="card" style={{
        width: '100%',
        maxWidth: '500px',
        borderRadius: '20px',
        overflow: 'hidden',
        boxShadow: '0 15px 30px rgba(0,0,0,0.1)',
        border: 'none'
      }}>
        <div className="card-header" style={{
          background: 'linear-gradient(135deg, #3C91E6 0%, #191970 100%)',
          color: 'white',
          padding: '1.5rem',
          textAlign: 'center',
          borderBottom: 'none'
        }}>
          <h2 style={{ 
            margin: 0,
            fontWeight: '600',
            fontSize: '1.8rem'
          }}>
            <i className="fas fa-shield-alt" style={{ marginRight: '10px' }}></i>
            Portail d'administration
          </h2>
          <p style={{
            opacity: 0.9,
            marginBottom: 0,
            fontSize: '0.9rem',
            fontWeight: '300',
            color: 'white',
          }}>
            Accès sécurisé à l'interface d'administration
          </p>
        </div>
        
        <div className="card-body" style={{ padding: '2rem' }}>
          {message && (
            <div className={`alert ${message.startsWith("Connexion") ? "alert-success" : "alert-danger"}`} 
              style={{
                borderRadius: '10px',
                marginBottom: '1.5rem'
              }}>
              {message}
            </div>
          )}
          
          <form onSubmit={handleLogin}>
            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
              <label style={{
                display: 'block',
                marginBottom: '0.5rem',
                fontWeight: '500',
                color: '#555'
              }}>Admin Email</label>
              <input
                type="email"
                className="form-control"
                style={{
                  width: '100%',
                  padding: '12px 15px',
                  borderRadius: '8px',
                  border: '1px solid #ddd',
                  transition: 'all 0.3s',
                  ':focus': {
                    borderColor: '#667eea',
                    boxShadow: '0 0 0 3px rgba(102, 126, 234, 0.2)'
                  }
                }}
                placeholder="Entrer votre email"
                onChange={(e) => setEmail(e.target.value)}
                value={email}
                required
              />
            </div>
            
            <div className="form-group" style={{ marginBottom: '1.5rem' }}>
              <label style={{
                display: 'block',
                marginBottom: '0.5rem',
                fontWeight: '500',
                color: '#555'
              }}>Mot de passe</label>
              <input
                type="password"
                className="form-control"
                style={{
                  width: '100%',
                  padding: '12px 15px',
                  borderRadius: '8px',
                  border: '1px solid #ddd',
                  transition: 'all 0.3s',
                  ':focus': {
                    borderColor: '#667eea',
                    boxShadow: '0 0 0 3px rgba(102, 126, 234, 0.2)'
                  }
                }}
                placeholder="Entrer votre mot de passe"
                onChange={(e) => setPassword(e.target.value)}
                value={password}
                required
              />
            </div>
            
            <div style={{ textAlign: 'right', marginBottom: '1rem' }}>
              <button
                type="button"
                onClick={() => {
                  setForgotPassword(true);
                  setResetStep(1);
                  setResetMessage('');
                }}
                style={{
                  background: 'none',
                  border: 'none',
                  color: '#3C91E6',
                  cursor: 'pointer',
                  padding: '0',
                  fontSize: '0.9rem',
                  fontWeight: '500',
                  ':hover': {
                    textDecoration: 'underline'
                  }
                }}
              >
                  Mot de passe oublié ?
              </button>
            </div>
            
            <div className="form-group" style={{ marginBottom: '2rem',display: 'flex', flexDirection: 'column' }}>
              <label style={{
                display: 'block',
                marginBottom: '0.5rem',
                fontWeight: '500',
                color: '#555'
              }}>Code de Vérification </label>
              
              <div style={{
                display: 'flex',
                alignItems: 'center',
                marginBottom: '0.5rem'
              }}>
                <img 
                  src={captchaImage} 
                  alt="CAPTCHA" 
                  style={{
                    height: '50px',
                    minWidth: '120px',
                    border: '1px solid #eee',
                    borderRadius: '8px',
                    marginRight: '10px'
                  }}
                />
                <button 
                  type="button" 
                  onClick={generateCaptcha}
                  style={{
                    background: '#f8f9fa',
                    border: '1px solid #ddd',
                    borderRadius: '8px',
                    padding: '8px 12px',
                    cursor: 'pointer',
                    transition: 'all 0.3s',
                    ':hover': {
                      background: '#e9ecef'
                    }
                  }}
                >
                  <i className="bi bi-arrow-clockwise"></i> Regénérer
                </button>
              </div>
              
              <input
                type="text"
                className="form-control"
                style={{
                  width: '100%',
                  padding: '12px 15px',
                  borderRadius: '8px',
                  border: '1px solid #ddd',
                  transition: 'all 0.3s',
                  ':focus': {
                    borderColor: '#667eea',
                    boxShadow: '0 0 0 3px rgba(102, 126, 234, 0.2)'
                  }
                }}
                placeholder="Entrer le Code ci-dessous"
                onChange={(e) => setUserCaptcha(e.target.value)}
                value={userCaptcha}
                required
              />
            </div>
            
            <button 
                type="submit" 
                className="admin-login-btn"
                >
                <i className="fa-solid "></i>
                Se Connecter
                </button>
          </form>
        </div>
      </div>

      {/* Forgot Password Modal - Keep your existing modal but add these styles */}
      <div className={`modal ${forgotPassword ? 'd-block' : 'd-none'}`} style={{ 
        backgroundColor: 'rgba(0,0,0,0.5)',
        position: 'fixed',
        top: 0,
        left: 0,
        right: 0,
        bottom: 0,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        zIndex: 1050
      }}>
        <div className="modal-dialog" style={{
          maxWidth: '500px',
          width: '90%'
        }}>
          <div className="modal-content" style={{
            borderRadius: '15px',
            overflow: 'hidden',
            border: 'none',
            boxShadow: '0 10px 25px rgba(0,0,0,0.2)'
          }}>
            <div className="modal-header" style={{
              background: 'linear-gradient(135deg, #3C91E6 0%, #191970 100%)',
              color: 'white',
              borderBottom: 'none',
              padding: '1.25rem'
            }}>
              <h5 className="modal-title" style={{
                fontWeight: '600'
              }}>
                <i className="fas  me-2"></i>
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
            
            <div className="modal-body" style={{
  padding: '1.5rem 2rem',
  background: '#f8f9fa'
}}>
  {resetMessage && (
    <div className={`alert ${resetMessage.startsWith('success:') ? 'alert-success' : 'alert-danger'}`} 
      style={{
        borderRadius: '8px',
        border: 'none',
        display: 'flex',
        alignItems: 'center',
        padding: '12px 15px',
        marginBottom: '1.5rem',
        boxShadow: '0 2px 4px rgba(0,0,0,0.05)',
        background: resetMessage.startsWith('success:') ? '#e6fffa' : '#fff5f5'
      }}>
      {resetMessage.startsWith('success:') ? (
        <i className="fas fa-check-circle" style={{
          color: '#38a169',
          fontSize: '1.2rem',
          marginRight: '10px'
        }}></i>
      ) : (
        <i className="fas fa-exclamation-triangle" style={{
          color: '#e53e3e',
          fontSize: '1.2rem',
          marginRight: '10px'
        }}></i>
      )}
      <div>
        <span style={{
          fontWeight: '500',
          color: resetMessage.startsWith('success:') ? '#2c7a7b' : '#c53030'
        }}>
          {resetMessage.replace(/^(success:|error:)/, '')}
        </span>
        {resetMessage.includes('envoyé') && (
          <div style={{
            fontSize: '0.85rem',
            color: resetMessage.startsWith('success:') ? '#4fd1c5' : '#fc8181',
            marginTop: '4px'
          }}>
            Check your inbox and spam folder.
          </div>
        )}
      </div>
      <button 
        type="button" 
        className="btn-close" 
        onClick={() => setResetMessage('')}
        style={{
          marginLeft: 'auto',
          fontSize: '0.7rem'
        }}
      ></button>
    </div>
  )}

  {resetStep === 1 ? (
    <form onSubmit={handleSendCode}>
      <div style={{ marginBottom: '1.5rem' }}>
        <p style={{
          color: '#4a5568',
          fontSize: '0.95rem',
          marginBottom: '1.5rem',
          display: 'flex',
          alignItems: 'flex-start'
        }}>
          <i className="fas " style={{
            color: '#667eea',
            marginRight: '10px',
            marginTop: '2px'
          }}></i>
          Entrez votre adresse email pour recevoir un code de vérification.
        </p>
        <div className="form-floating" style={{ marginBottom: '1rem' }}>
          <input
            type="email"
            value={resetEmail}
            onChange={(e) => setResetEmail(e.target.value)}
            className="form-control"
            style={{
              width: '100%',
              padding: '12px 15px',
              borderRadius: '8px',
              border: '1px solid #e2e8f0',
              transition: 'all 0.3s',
              ':focus': {
                borderColor: '#667eea',
                boxShadow: '0 0 0 3px rgba(102, 126, 234, 0.2)'
              }
            }}
            id="resetEmail"
            required
            placeholder="admin@example.com"
          />
          <label htmlFor="resetEmail" style={{
            color: '#718096',
            fontWeight: '400'
          }}>  Entrer votre email </label>
        </div>
      </div>
      <div style={{ display: 'grid', gap: '1rem' }}>
        <button 
          type="submit" 
          style={{
            width: '100%',
            padding: '12px',
            background: 'linear-gradient(135deg, #3C91E6 0%, #191970 100%)',
            color: 'white',
            border: 'none',
            borderRadius: '8px',
            fontWeight: '500',
            cursor: 'pointer',
            transition: 'all 0.3s',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            ':hover': {
              transform: 'translateY(-2px)',
              boxShadow: '0 4px 8px rgba(102, 126, 234, 0.3)'
            }
          }}
        >
          <i className="fas fa-paper-plane" style={{ marginRight: '8px' }}></i>
          Envoyer le code de vérification
        </button>
      </div>
    </form>
  ) : (
    <form onSubmit={handleResetPassword}>
      <div style={{ marginBottom: '1.5rem' }}>
        <p style={{
          color: '#4a5568',
          fontSize: '0.95rem',
          marginBottom: '1.5rem',
          display: 'flex',
          alignItems: 'flex-start'
        }}>
          <i className="fas fa-key" style={{
            color: '#667eea',
            marginRight: '10px',
            marginTop: '2px'
          }}></i>
          Entrez le code reçu par email et définissez un nouveau mot de passe.
        </p>
        
        <div className="form-floating" style={{ marginBottom: '1rem' }}>
          <input
            type="text"
            value={verificationCode}
            onChange={(e) => setVerificationCode(e.target.value)}
            className="form-control"
            style={{
              width: '100%',
              padding: '12px 15px',
              borderRadius: '8px',
              border: '1px solid #e2e8f0',
              transition: 'all 0.3s',
              ':focus': {
                borderColor: '#667eea',
                boxShadow: '0 0 0 3px rgba(102, 126, 234, 0.2)'
              }
            }}
            id="verificationCode"
            required
            placeholder="123456"
          />
          <label htmlFor="verificationCode" style={{
            color: '#718096',
            fontWeight: '400'
          }}> Code de vérification</label>
        </div>
        
        <div className="form-floating" style={{ marginBottom: '1rem' }}>
          <input
            type="password"
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            className="form-control"
            style={{
              width: '100%',
              padding: '12px 15px',
              borderRadius: '8px',
              border: '1px solid #e2e8f0',
              transition: 'all 0.3s',
              ':focus': {
                borderColor: '#667eea',
                boxShadow: '0 0 0 3px rgba(102, 126, 234, 0.2)'
              }
            }}
            id="newPassword"
            required
            placeholder="Nouveau mot de passe"
          />
          <label htmlFor="newPassword" style={{
            color: '#718096',
            fontWeight: '400'
          }}>Nouveau mot de passe</label>
        </div>
        
        <div className="form-floating" style={{ marginBottom: '1rem' }}>
          <input
            type="password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            className="form-control"
            style={{
              width: '100%',
              padding: '12px 15px',
              borderRadius: '8px',
              border: '1px solid #e2e8f0',
              transition: 'all 0.3s',
              ':focus': {
                borderColor: '#667eea',
                boxShadow: '0 0 0 3px rgba(102, 126, 234, 0.2)'
              }
            }}
            id="confirmPassword"
            required
            placeholder="Confirmer le mot de passe"
          />
          <label htmlFor="confirmPassword" style={{
            color: '#718096',
            fontWeight: '400'
          }}>Confirmer le mot de passe</label>
        </div>
        
        {newPassword && confirmPassword && newPassword !== confirmPassword && (
          <div style={{
            background: '#fffaf0',
            color: '#c05621',
            padding: '10px 15px',
            borderRadius: '8px',
            fontSize: '0.85rem',
            marginBottom: '1rem',
            display: 'flex',
            alignItems: 'center'
          }}>
            <i className="fas fa-exclamation-triangle" style={{
              marginRight: '8px'
            }}></i>
            Les mots de passe ne correspondent pas. Veuillez réessayer.
          </div>
        )}
      </div>
      
      <div style={{ display: 'grid', gap: '1rem' }}>
        <div style={{ display: 'flex', gap: '1rem' }}>
          <button 
            type="button" 
            style={{
              flex: '1',
              padding: '12px',
              background: 'white',
              color: '#4a5568',
              border: '1px solid #e2e8f0',
              borderRadius: '8px',
              fontWeight: '500',
              cursor: 'pointer',
              transition: 'all 0.3s',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              ':hover': {
                background: '#f7fafc',
                borderColor: '#cbd5e0'
              }
            }}
            onClick={() => {
              setResetStep(1);
              setResetMessage('');
            }}
          >
            <i className="fas fa-arrow-left" style={{ marginRight: '8px' }}></i>
            Retour
          </button>
          <button 
            type="submit" 
            style={{
              flex: '1',
              padding: '12px',
              background: newPassword !== confirmPassword ? '#cbd5e0' : 'linear-gradient(135deg, #48bb78 0%, #38a169 100%)',
              color: 'white',
              border: 'none',
              borderRadius: '8px',
              fontWeight: '500',
              cursor: newPassword !== confirmPassword ? 'not-allowed' : 'pointer',
              transition: 'all 0.3s',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              ':hover': newPassword === confirmPassword ? {
                transform: 'translateY(-2px)',
                boxShadow: '0 4px 8px rgba(72, 187, 120, 0.3)'
              } : {}
            }}
            disabled={newPassword !== confirmPassword}
          >
            <i className="fas fa-check-circle" style={{ marginRight: '8px' }}></i>
            Réinitialiser
          </button>
        </div>
      </div>
    </form>
  )}
</div>

{resetStep === 1 && (
  <div className="modal-footer" style={{
    background: '#edf2f7',
    padding: '1rem 2rem',
    borderTop: '1px solid #e2e8f0',
    textAlign: 'center'
  }}>
    <small style={{
      color: '#718096',
      fontSize: '0.8rem',
      display: 'flex',
      alignItems: 'center',
      justifyContent: 'center'
    }}>
      <i className="fas fa-shield-alt" style={{ marginRight: '6px' }}></i>
      Admin Security - Restricted Access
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
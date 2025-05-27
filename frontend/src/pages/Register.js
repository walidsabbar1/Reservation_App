import React, { useState, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import API from '../components/Api';
import '../assets/css/dirEspace.css';
import { useAuth } from '../components/AuthContext';
import zxcvbn from 'zxcvbn';
import { QRCodeSVG } from 'qrcode.react';

function Register() {
  const [formData, setFormData] = useState({
    name: '',
    prenom: '',
    email: '',
    password: '',
    password_confirmation: '',
    agreeTerms: false
  });
  const [message, setMessage] = useState(null);
  const [passwordStrength, setPasswordStrength] = useState(0);
  const [showPassword, setShowPassword] = useState(false);
  const [qrCodeToken, setQrCodeToken] = useState(null);
  const [showQrModal, setShowQrModal] = useState(false);
  const navigate = useNavigate();

  useEffect(() => {
    if (formData.password) {
      const result = zxcvbn(formData.password);
      setPasswordStrength(result.score);
    } else {
      setPasswordStrength(0);
    }
  }, [formData.password]);

  const handleChange = (e) => {
    const { name, value, type, checked } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: type === 'checkbox' ? checked : value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setMessage(null);

    if (!formData.agreeTerms) {
      setMessage({
        type: 'error',
        text: "Vous devez accepter les conditions d'utilisation"
      });
      return;
    }

    try {
      const response = await API.post('/register', formData);
      
      setQrCodeToken(response.data.qr_token);
      setShowQrModal(true);
      
      setMessage({
        type: 'success',
        text: "Inscription réussie ! Un QR code a été envoyé à votre email."
      });

    } catch (err) {
      const errorMessage = err.response?.data?.message || 
                         err.response?.data?.error || 
                         "Une erreur s'est produite lors de l'inscription";
      setMessage({
        type: 'error',
        text: translateErrorMessage(errorMessage)
      });
    }
  };

  const translateErrorMessage = (message) => {
    const translations = {
      'The name field is required.': "Le nom est requis",
      'The prenom field is required.': "Le prénom est requis",
      'The email field is required.': "L'email est requis",
      'The email must be a valid email address.': "L'email n'est pas valide",
      'The password field is required.': "Le mot de passe est requis",
      'The password must be at least 8 characters.': "Le mot de passe doit contenir au moins 8 caractères",
      'The password confirmation does not match.': "La confirmation du mot de passe ne correspond pas",
      'The password field confirmation does not match.': "La confirmation du mot de passe ne correspond pas",
      'The email has already been taken.': "Cet email est déjà utilisé"
    };

    for (const [english, french] of Object.entries(translations)) {
      if (message.includes(english)) {
        return french;
      }
    }
    
    return message;
  };

  const getPasswordStrengthColor = () => {
    switch(passwordStrength) {
      case 0: return '#dc3545'; // Red
      case 1: return '#dc3545'; // Red
      case 2: return '#fd7e14'; // Orange
      case 3: return '#ffc107'; // Yellow
      case 4: return '#28a745'; // Green
      default: return '#6c757d'; // Gray
    }
  };

  const getPasswordStrengthText = () => {
    switch(passwordStrength) {
      case 0: return 'Très faible';
      case 1: return 'Faible';
      case 2: return 'Moyen';
      case 3: return 'Fort';
      case 4: return 'Très fort';
      default: return '';
    }
  };

  return (
    <div className="container mt-5" style={{ fontFamily: "'Roboto', sans-serif", fontWeight: 500 }}>
      <div className="container mt-4">
        <div className="d-flex justify-content-center align-items-center min-vh-100 bg-light px-2">
          <div className="p-4 p-md-5 rounded bg-white shadow w-100" style={{ maxWidth: "500px" }}>
            <div className="text-center mb-4">
              <h2 className="fw-bold mb-3" style={{ fontSize: "1.8rem" }}>Créer un compte</h2>
              <p className="text-muted" style={{ fontSize: "1rem" }}>Rejoignez notre communauté</p>
            </div>
            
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
            
            <form onSubmit={handleSubmit}>
              <div className="row">
                <div className="col-md-6 mb-3">
                  <label className="form-label fw-semibold" style={{ fontSize: "1rem" }}>
                    <i className="bi bi-person-fill me-2 text-primary"></i>
                    Nom
                  </label>
                  <div className="input-group">
                    <span className="input-group-text">
                      <i className="bi bi-person"></i>
                    </span>
                    <input
                      type="text"
                      name="name"
                      className="form-control form-control-lg"
                      placeholder="Votre nom"
                      value={formData.name}
                      onChange={handleChange}
                      required
                      style={{ fontSize: "1rem" }}
                    />
                  </div>
                </div>
                
                <div className="col-md-6 mb-3">
                  <label className="form-label fw-semibold" style={{ fontSize: "1rem" }}>
                    <i className="bi bi-person-vcard-fill me-2 text-primary"></i>
                    Prénom
                  </label>
                  <div className="input-group">
                    <span className="input-group-text">
                      <i className="bi bi-person-vcard"></i>
                    </span>
                    <input
                      type="text"
                      name="prenom"
                      className="form-control form-control-lg"
                      placeholder="Votre prénom"
                      value={formData.prenom}
                      onChange={handleChange}
                      required
                      style={{ fontSize: "1rem" }}
                    />
                  </div>
                </div>
              </div>
              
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
                    name="email"
                    className="form-control form-control-lg"
                    placeholder="Votre email"
                    value={formData.email}
                    onChange={handleChange}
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
                    type={showPassword ? "text" : "password"}
                    name="password"
                    className="form-control form-control-lg"
                    placeholder="Créez un mot de passe"
                    value={formData.password}
                    onChange={handleChange}
                    required
                    style={{ fontSize: "1rem" }}
                  />
                  <button 
                    type="button" 
                    className="btn btn-outline-secondary"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <i className={`bi ${showPassword ? 'bi-eye-slash' : 'bi-eye'}`}></i>
                  </button>
                </div>
                
                {formData.password && (
                  <div className="mt-2">
                    <div className="progress" style={{ height: "5px" }}>
                      <div 
                        className="progress-bar" 
                        role="progressbar" 
                        style={{ 
                          width: `${(passwordStrength + 1) * 25}%`, 
                          backgroundColor: getPasswordStrengthColor() 
                        }}
                      ></div>
                    </div>
                    <small className="d-flex justify-content-between mt-1">
                      <span style={{ color: getPasswordStrengthColor() }}>
                        {getPasswordStrengthText()}
                      </span>
                    </small>
                  </div>
                )}
              </div>
              
              <div className="mb-3">
                <label className="form-label fw-semibold" style={{ fontSize: "1rem" }}>
                  <i className="bi bi-lock-fill me-2 text-primary"></i>
                  Confirmez le mot de passe
                </label>
                <div className="input-group">
                  <span className="input-group-text">
                    <i className="bi bi-lock"></i>
                  </span>
                  <input
                    type={showPassword ? "text" : "password"}
                    name="password_confirmation"
                    className="form-control form-control-lg"
                    placeholder="Confirmez votre mot de passe"
                    value={formData.password_confirmation}
                    onChange={handleChange}
                    required
                    style={{ fontSize: "1rem" }}
                  />
                </div>
              </div>
              
              <div className="form-check mb-4">
                <input
                  className="form-check-input"
                  type="checkbox"
                  name="agreeTerms"
                  id="agreeTerms"
                  checked={formData.agreeTerms}
                  onChange={handleChange}
                  required
                />
                <label className="form-check-label" htmlFor="agreeTerms" style={{ fontSize: "0.9rem" }}>
                  J'accepte les <a href="/terms" target="_blank" rel="noopener noreferrer">conditions d'utilisation</a> et la <a href="/privacy" target="_blank" rel="noopener noreferrer">politique de confidentialité</a>
                </label>
              </div>
              
              <button 
                type="submit" 
                className="btn btn-primary w-100 py-3 fw-semibold rounded-pill mb-3"
                style={{ fontSize: "1.1rem" }}
              >
                <i className="bi bi-person-plus-fill me-2"></i>
                S'inscrire
              </button>
              
              <div className="text-center">
                <p className="text-muted" style={{ fontSize: "0.95rem" }}>
                  Vous avez déjà un compte ?{' '}
                  <Link to="/login" className="text-primary fw-semibold text-decoration-none">
                    Connectez-vous
                  </Link>
                </p>
              </div>
            </form>
          </div>
        </div>
      </div>

      {/* QR Code Modal */}
      {showQrModal && (
        <div className="modal fade show d-block" tabIndex="-1" style={{ backgroundColor: 'rgba(0,0,0,0.5)', position: 'fixed', top: 0, left: 0, right: 0, bottom: 0, zIndex: 1050 }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content">
              <div className="modal-header">
                <h5 className="modal-title">Votre QR Code de connexion</h5>
                <button 
                  type="button" 
                  className="btn-close" 
                  onClick={() => setShowQrModal(false)}
                ></button>
              </div>
              <div className="modal-body text-center">
                <p className="mb-4">
                  Scannez ce QR code avec notre application mobile pour vous connecter facilement.
                  <br />
                  Nous l'avons également envoyé à votre email.
                </p>
                <div className="d-flex justify-content-center p-3 bg-light rounded">
                  <QRCodeSVG 
                    value={qrCodeToken} 
                    size={200}
                    level="H"
                    includeMargin={true}
                  />
                </div>
                <div className="mt-3">
                  <small className="text-muted">
                    Conservez ce QR code en sécurité comme votre mot de passe
                  </small>
                </div>
              </div>
              <div className="modal-footer">
                <button 
                  type="button" 
                  className="btn btn-primary"
                  onClick={() => {
                    setShowQrModal(false);
                    navigate('/login');
                  }}
                >
                  Continuer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default Register;
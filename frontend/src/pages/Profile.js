import React, { useState, useEffect } from "react";
import "../assets/css/Profile.css";
import API from '../components/Api';
import { QRCodeSVG } from 'qrcode.react';

export default function Profile() {
  const [isChecked, setIsChecked] = useState(false);
  const [showError, setShowError] = useState(false);
  const [activeTab, setActiveTab] = useState("Compte");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [success, setSuccess] = useState(null);
  const [showDeleteModal, setShowDeleteModal] = useState(false);
  const [password, setPassword] = useState('');
  const [passwordError, setPasswordError] = useState('');
  const [qrCode, setQrCode] = useState('');

  const [formData, setFormData] = useState({
    prenom: '',
    nom: '',
    email: '',
    tele: '',
    organisation: 'ThemeSelection',
    adresse: '',
    region: 'California',
    codePostal: '231465',
    pays: '',
    langue: '',
    fuseauHoraire: '',
    devise: ''
  });

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const response = await API.get('/user');
        console.log('API Response:', response.data);
        setFormData({
          prenom: response.data.prenom,
          name: response.data.name,
          email: response.data.email,
          tele: response.data.tele,
          organisation: 'ThemeSelection',
          adresse: '',
          region: 'California',
          codePostal: '',
          pays: '',
          langue: '',
          fuseauHoraire: '',
          devise: ''
        });
        console.log('QR Code Token:', response.data.qr_code_token);
        setQrCode(response.data.qr_code_token);
      } catch (err) {
        console.error('Error fetching profile:', err);
        setError('Échec du chargement du profil utilisateur');
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, []);

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({ ...prev, [name]: value }));
  };

  const handleCheckboxChange = (e) => {
    setIsChecked(e.target.checked);
    setShowError(!e.target.checked);
  };

  const handleTabChange = (tabName) => {
    setActiveTab(tabName);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError(null);
    setSuccess(null);

    try {
      const updateData = {
        prenom: formData.prenom,
        name: formData.name,
        tele: formData.tele,
      };

      await API.put('/user', updateData);
      setSuccess('Profil mis à jour avec succès !');
    } catch (err) {
      setError('Échec de la mise à jour du profil. Veuillez réessayer.');
    } finally {
      setLoading(false);
    }
  };

const handleDeleteAccount = async () => {
  try {
    setLoading(true);
    setPasswordError('');
    
    const response = await API.delete('/user', {
      data: { password }
    });
    
    if (response.status === 204) {
      localStorage.removeItem('token');
      window.location.href = '/login';
      return; 
    }
    
    if (response.status === 200) {
      localStorage.removeItem('token');
      window.location.href = '/login';
      return;
    }
    
    setError('Réponse inattendue du serveur');
    
  } catch (err) {
    if (err.response?.status !== 204 && err.response?.status !== 200) {
      setError(err.response?.data?.error || 'Échec de la suppression du compte. Veuillez réessayer.');
    }
  } finally {
    setLoading(false);
    setShowDeleteModal(false);
  }
};

  const getInitials = () => {
    const firstInitial = formData.prenom ? formData.prenom.charAt(0).toUpperCase() : '';
    const lastInitial = formData.name ? formData.name.charAt(0).toUpperCase() : '';
    return `${firstInitial}${lastInitial}`;
  };

  if (loading && !formData.email) {
    return <div className="profileAll">Chargement des données utilisateur...</div>;
  }

  if (error) {
    return <div className="profileAll">Erreur : {error}</div>;
  }

  return (
    <div className="profileAll">
      <div className="profile-container" style={{ paddingTop: "120px" }}>
        <div className="profile-content">
          <div className="tabs">
            <button
              className={activeTab === "Compte" ? "active-tab" : ""}
              onClick={() => handleTabChange("Compte")}
            >
              Compte
            </button>
            <button
              className={activeTab === "Sécurité" ? "active-tab" : ""}
              onClick={() => handleTabChange("Sécurité")}
            >
              Sécurité
            </button>
            <button
              className={activeTab === "Facturation" ? "active-tab" : ""}
              onClick={() => handleTabChange("Facturation")}
            >
              Facturation
            </button>
          </div>

          {/* Section Compte */}
          <div className={`tab-content ${activeTab === "Compte" ? "active" : ""}`}>
            <div className="profile-form">
              <div className="profile-picture">
                <div className="profile-image-container">
                  <div className="profile-image">
                    {getInitials()}
                  </div>
                </div>
                <div className="profile-image-actions">
                  <h3 className="user-name">{formData.prenom} {formData.name}</h3>
                  <p className="user-email">{formData.email}</p>
                </div>
                <div className="profile-qrcode">
                  {qrCode ? (
                    <>
                      <div style={{ 
                        padding: '8px',
                        backgroundColor: 'white',
                        borderRadius: '8px',
                        boxShadow: '0 2px 4px rgba(0,0,0,0.1)'
                      }}>
                        <QRCodeSVG
                          value={qrCode}
                          size={120}
                          level="H"
                          includeMargin={true}
                        />
                      </div>
                      <p>Scannez pour partager mon profil</p>
                    </>
                  ) : (
                    <p>QR Code non disponible</p>
                  )}
                </div>
              </div>

              <form onSubmit={handleSubmit}>
                <div className="form-group">
                  <input 
                    type="text" 
                    name="prenom"
                    placeholder="Prénom" 
                    value={formData.prenom}
                    onChange={handleInputChange}
                  />
                  <input 
                    type="text" 
                    name="nom"
                    placeholder="Nom" 
                    value={formData.name}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <input
                    type="email"
                    name="email"
                    placeholder="Email"
                    value={formData.email}
                    disabled
                  />
                  <input
                    type="text"
                    name="organisation"
                    placeholder="Organisation"
                    value={formData.organisation}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <input
                    type="text"
                    name="tele"
                    placeholder="Téléphone"
                    value={formData.tele}
                    onChange={handleInputChange}
                  />
                  <input 
                    type="text" 
                    name="adresse"
                    placeholder="Adresse" 
                    value={formData.adresse}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <input
                    type="text"
                    name="region"
                    placeholder="Région"
                    value={formData.region}
                    onChange={handleInputChange}
                  />
                  <input 
                    type="text" 
                    name="codePostal"
                    placeholder="Code postal" 
                    value={formData.codePostal}
                    onChange={handleInputChange}
                  />
                </div>
                <div className="form-group">
                  <select
                    name="pays"
                    value={formData.pays}
                    onChange={handleInputChange}
                  >
                    <option value="">Sélectionner un pays</option>
                  </select>
                  <select
                    name="langue"
                    value={formData.langue}
                    onChange={handleInputChange}
                  >
                    <option value="">Sélectionner une langue</option>
                  </select>
                </div>
                <div className="form-group">
                  <select
                    name="fuseauHoraire"
                    value={formData.fuseauHoraire}
                    onChange={handleInputChange}
                  >
                    <option value="">Sélectionner un fuseau horaire</option>
                  </select>
                  <select
                    name="devise"
                    value={formData.devise}
                    onChange={handleInputChange}
                  >
                    <option value="">Sélectionner une devise</option>
                  </select>
                </div>

                {error && <div className="error-message">{error}</div>}
                {success && <div className="success-message">{success}</div>}

                <div className="form-actions">
                  <button type="submit" className="save-btn" disabled={loading}>
                    {loading ? 'Enregistrement...' : 'Enregistrer les modifications'}
                  </button>
                  <button type="button" className="cancel-btn">
                    Annuler
                  </button>
                </div>
              </form>
            </div>

            <div className="delete-section">
              <h3>Supprimer le compte</h3>
              <div className="delete-warning">
                <p className="p1">Êtes-vous sûr de vouloir supprimer votre compte ?</p>
                <p className="p2">
                  Cette action est irréversible. Toutes vos données seront définitivement perdues.
                </p>
              </div>
              <div className="custom-checkbox">
                <input
                  type="checkbox"
                  id="deleteConfirm"
                  checked={isChecked}
                  onChange={handleCheckboxChange}
                />
                <label htmlFor="deleteConfirm">
                  Je confirme la désactivation de mon compte
                </label>
              </div>

              {showError && (
                <p className="error-message">
                  Veuillez confirmer que vous souhaitez supprimer votre compte
                </p>
              )}

              <button
                className={`delete-btn ${isChecked ? "" : "disabled"}`}
                disabled={!isChecked}
                onClick={() => setShowDeleteModal(true)}
              >
                Désactiver le compte
              </button>
            </div>
          </div>

          {/* Section Sécurité */}
          <div className={`tab-content ${activeTab === "Sécurité" ? "active" : ""}`}>
            <div className="section-placeholder">
              <h2>Paramètres de sécurité</h2>
              <p>Cette section contiendra les paramètres de sécurité</p>
            </div>
          </div>

          {/* Section Facturation */}
          <div className={`tab-content ${activeTab === "Facturation" ? "active" : ""}`}>
            <div className="section-placeholder">
              <h2>Facturation et abonnements</h2>
              <p>Cette section contiendra les informations de facturation</p>
            </div>
          </div>
        </div>
      </div>

      {/* Modal de confirmation de suppression */}
      {showDeleteModal && (
  <div className="modal-overlay">
    <div className="delete-modal">
      <h3>Confirmer la suppression du compte</h3>
      <p>Pour confirmer la suppression, veuillez entrer votre mot de passe :</p>
      
      <div className="password-confirm">
        <input
          type="password"
          value={password}
          onChange={(e) => {
            setPassword(e.target.value);
            setPasswordError('');
          }}
          placeholder="Votre mot de passe"
          className={passwordError ? 'input-error' : ''}
        />
        {passwordError && <div className="error-text">{passwordError}</div>}
      </div>

      <div className="modal-actions">
        <button 
          className="modal-cancel-btn"
          onClick={() => {
            setShowDeleteModal(false);
            setPassword('');
            setPasswordError('');
          }}
          disabled={loading}
        >
          Annuler
        </button>
        <button 
          className="modal-confirm-btn"
          onClick={handleDeleteAccount}
          disabled={loading || !password}
        >
          {loading ? 'Suppression en cours...' : 'Confirmer la suppression'}
        </button>
      </div>
    </div>
  </div>
)}
    </div>

  );
}
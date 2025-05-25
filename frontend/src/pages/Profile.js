import React, { useState, useEffect } from 'react';
import API from '../components/Api';
import '../assets/css/Profile.css';

function Profile() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [showModal, setShowModal] = useState(false);
  const [formData, setFormData] = useState({ name: '', prenom: '', tele: '' });
  const [saveStatus, setSaveStatus] = useState(null);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const fetchUserProfile = async () => {
      try {
        const response = await API.get('/user');
        setUser(response.data);
        setFormData({
          name: response.data.name,
          prenom: response.data.prenom,
          tele: response.data.tele
        });
      } catch (err) {
        setError('Failed to fetch user profile');
      } finally {
        setLoading(false);
      }
    };

    fetchUserProfile();
  }, []);

  const handleInputChange = (e) => {
    setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
  };

  const handleSave = async () => {
    try {
      const response = await API.put('/user', formData);
      setUser(response.data);
      setShowModal(false);
      setSaveStatus('success');
       setTimeout(() => setSaveStatus(null), 3000);
    } catch (err) {
      console.error('Failed to update profile', err);
      setSaveStatus('error');
       setTimeout(() => setSaveStatus(null), 3000);
    }
  };

  const handleModalClick = (e) => {
    if (e.target === e.currentTarget) {
      setShowModal(false);
    }
  };

  if (loading) {
    return (
      <div className="profile-loading">
        <div className="d-flex align-items-center">
          <div className="spinner-border text-primary me-3" role="status">
            <span className="visually-hidden">Chargement...</span>
          </div>
          <span>Chargement de votre profil...</span>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="profile-error">
        <div className="text-center">
          <div className="mb-3">
            <svg width="48" height="48" fill="currentColor" viewBox="0 0 16 16">
              <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767L8.982 1.566zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>
            </svg>
          </div>
          <div>Error: {error}</div>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-container" style={{ paddingTop: '120px' }}>
      <div className="profile-card">
        <div className="profile-header">
          <div className="profile-avatar-container">
            <img
              src="https://avatars.githubusercontent.com/u/9919?s=200&v=4"
              alt="Profile Avatar"
              className="profile-avatar-img"
            />
          </div>
          <h1 className="profile-heading">{user.name} {user.prenom}</h1>
          <p className="profile-sub">@{user.name.toLowerCase()}</p>
        </div>

        <div className="profile-details">
          <div className="detail-item">
            <div className="detail-icon">
              <svg width="12" height="12" fill="currentColor" viewBox="0 0 16 16">
                <path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1H3zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/>
              </svg>
            </div>
            <div className="detail-content">
              <div className="detail-label">Nom et prénom</div>
              <div className="detail-value">{user.name} {user.prenom}</div>
            </div>
          </div>

          <div className="detail-item">
            <div className="detail-icon">
              <svg width="12" height="12" fill="currentColor" viewBox="0 0 16 16">
                <path d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.678.678 0 0 0 .178.643l2.457 2.457a.678.678 0 0 0 .644.178l2.189-.547a1.745 1.745 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.634 18.634 0 0 1-7.01-4.42 18.634 18.634 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877L1.885.511z"/>
              </svg>
            </div>
            <div className="detail-content">
              <div className="detail-label">Numéro de téléphone</div>
              <div className="detail-value">{user.tele}</div>
            </div>
          </div>
        </div>

        <button className="edit-btn" onClick={() => setShowModal(true)}>
          <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16" className="me-2">
            <path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z"/>
            <path fillRule="evenodd" d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5v11z"/>
          </svg>
          Edit Profile
        </button>

        {showModal && (
          <div className="modal-overlay" onClick={handleModalClick}>
            <div className="modal-content" onClick={(e) => e.stopPropagation()}>
              <div className="modal-header">
                <img
                  src="https://avatars.githubusercontent.com/u/9919?s=200&v=4"
                  alt="Profile Avatar"
                  className="modal-avatar"
                />
                <h2 className="modal-title">Modifier le profil</h2>
              </div>

              <form onSubmit={(e) => { e.preventDefault(); handleSave(); }}>
                <div className="form-group">
                  <label className="form-label" htmlFor="name">Nom</label>
                  <input
                    type="text"
                    id="name"
                    name="name"
                    value={formData.name}
                    onChange={handleInputChange}
                    placeholder="Enter your name"
                    className="form-control"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="prenom">Prénom</label>
                  <input
                    type="text"
                    id="prenom"
                    name="prenom"
                    value={formData.prenom}
                    onChange={handleInputChange}
                    placeholder="Enter your first name"
                    className="form-control"
                    required
                  />
                </div>

                <div className="form-group">
                  <label className="form-label" htmlFor="tele">Numéro de téléphone</label>
                  <input
                    type="tel"
                    pattern="[0-9]{10}"
                    title="Enter a valid 10-digit phone number"
                    id="tele"
                    name="tele"
                    value={formData.tele}
                    onChange={handleInputChange}
                    placeholder="Enter your phone number"
                    className="form-control"
                    required
                  />
                </div>

                <div className="modal-actions">
                  <button type="submit" className="btn-save">Enregistrer</button>
                  <button type="button" className="btn-cancel" onClick={() => setShowModal(false)}>Annuler</button>
                </div>
              </form>
            </div>
          </div>
        )}
    </div>
    {saveStatus === 'success' && (
  <div className="custom-alert success">✅ Profil mis à jour avec succès</div>
)}

{saveStatus === 'error' && (
  <div className="custom-alert error">❌ La mise à jour a échoué</div>
)}

      </div>
  );
}

export default Profile;

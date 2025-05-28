import React from 'react';
import '../assets/css/alertmodal.css';

const AlertModal = ({ show, title, message, onClose }) => {
  if (!show) return null;

  return (
    <div className="alert-modal-overlay">
      <div className="alert-modal">
        <div className="alert-modal-header">
          <svg className="alert-modal-icon" viewBox="0 0 24 24">
            <path fill="#3C91E6" d="M12,2C6.48,2,2,6.48,2,12s4.48,10,10,10s10-4.48,10-10S17.52,2,12,2z M12,17c-0.55,0-1-0.45-1-1v-4c0-0.55,0.45-1,1-1s1,0.45,1,1v4C13,16.55,12.55,17,12,17z M13,9c0,0.55-0.45,1-1,1s-1-0.45-1-1s0.45-1,1-1S13,8.45,13,9z"/>
          </svg>
          <h3>{title}</h3>
          <button className="alert-modal-close" onClick={onClose}>
            <svg viewBox="0 0 24 24" width="20" height="20">
              <path fill="#6B7280" d="M19,6.41L17.59,5L12,10.59L6.41,5L5,6.41L10.59,12L5,17.59L6.41,19L12,13.41L17.59,19L19,17.59L13.41,12L19,6.41Z"/>
            </svg>
          </button>
        </div>
        <div className="alert-modal-body">
          <p>{message}</p>
        </div>
        <div className="alert-modal-footer">
          <button className="alert-modal-button" onClick={onClose}>
            Got it!
          </button>
        </div>
      </div>
    </div>
  );
};

export default AlertModal;
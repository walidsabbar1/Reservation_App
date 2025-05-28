// qrlogin.jsx
import React, { useEffect, useRef, useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Html5QrcodeScanner } from 'html5-qrcode';  // Correct import for html5-qrcode
import API from '../components/Api';

function QRLogin() {
  const navigate = useNavigate();
  const qrScannerRef = useRef(null);  // Ref for the QR scanner container
  const [loading, setLoading] = useState(false);  // Track loading state
  const [error, setError] = useState(null);  // Error handling state

  useEffect(() => {
    const qrScanner = new Html5QrcodeScanner(
      qrScannerRef.current,
      { fps: 10, qrbox: 250 },  // Configuration options for the scanner
      false
    );

    // Initialize the QR scanner
    qrScanner.render((qrCode) => {
      const qrToken = qrCode;
      handleScan(qrToken);  // Call handleScan when QR code is scanned
    }, handleError);

    // Cleanup the scanner when the component unmounts
    return () => {
      qrScanner.clear();
    };
  }, []);

  const handleScan = async (qrToken) => {
    setLoading(true);  // Set loading state to true when the scan is happening
    setError(null);  // Clear any previous errors

    try {
      const response = await API.post('/qr-login', { qr_token: qrToken });

      if (response.data.token) {
        // If login is successful, store the token and redirect
        localStorage.setItem('authToken', response.data.token);
        navigate('/testuser');  // Redirect to the protected page (change if needed)
      } else {
        setError('Invalid QR token');
      }
    } catch (err) {
      setError('An error occurred while scanning the QR code.');
      console.error('Login failed:', err);
    } finally {
      setLoading(false);  // Reset loading state once the request is complete
    }
  };

  const handleError = (err) => {
    console.error('QR Scan Error:', err);
    setError('Error scanning the QR code');
  };

  return (
    <div>
      <h2>Scan QR Code to Login</h2>
      <div ref={qrScannerRef}></div> {/* The container for the scanner */}

      {loading && <p>Loading...</p>} {/* Display loading state */}
      {error && <p style={{ color: 'red' }}>{error}</p>} {/* Display error messages */}
    </div>
  );
}

export default QRLogin;

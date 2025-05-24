import { useEffect } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../components/AuthContext';

function ProtectedRoute({ children, user, admin, requiredRole }) {
  const location = useLocation();
  const navigate = useNavigate();

  useEffect(() => {
    if (requiredRole === 'admin') {
      if (!admin) {
        navigate('/admin-login', { state: { from: location } });
      }
    } else {
      if (!user) {
        navigate('/login', { state: { from: location } });
      }
    }
  }, [user, admin, requiredRole, navigate, location]);

  if ((requiredRole === 'admin' && !admin) || (requiredRole !== 'admin' && !user)) {
    return null; // or loading spinner
  }

  return children;
}

export default ProtectedRoute;
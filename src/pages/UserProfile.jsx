import { useAuth } from '../contexts/AuthContext';
import { useNavigate } from 'react-router-dom';
import './UserProfile.css';

const UserProfile = () => {
  const { regularUser, logout } = useAuth();
  const navigate = useNavigate();

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  if (!regularUser) {
    return (
      <div className="profile-page">
        <div className="profile-container">
          <div className="profile-header">
            <h1>Access Denied</h1>
            <p>Please log in to view your profile.</p>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      <div className="profile-container">
        <div className="profile-header">
          <h1>My Profile</h1>
          <p>Welcome back, {regularUser.name}!</p>
        </div>

        <div className="profile-content">
          <div className="profile-section">
            <h2>Personal Information</h2>
            <div className="profile-info">
              <div className="info-item">
                <label>Full Name:</label>
                <span>{regularUser.name}</span>
              </div>
              <div className="info-item">
                <label>Email:</label>
                <span>{regularUser.email}</span>
              </div>
              <div className="info-item">
                <label>Phone:</label>
                <span>{regularUser.phone}</span>
              </div>
              {regularUser.address && (
                <div className="info-item">
                  <label>Address:</label>
                  <span>{regularUser.address}</span>
                </div>
              )}
            </div>
          </div>

          <div className="profile-actions">
            <button onClick={handleLogout} className="btn btn-logout">
              Logout
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default UserProfile; 
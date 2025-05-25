import React, { useState , useEffect} from 'react';
import '../assets/css/admin.css';

const AdminProfile = ({ admin }) => {
  // State for platform settings toggles
  const [settings, setSettings] = useState({
    emailNotifications: true,
    postReplies: true,
    mentions: false,
    newLaunches: true,
    productUpdates: false,
    newsletter: false
  });

  // Sample conversation data
  const [conversations] = useState([
    { id: 1, name: "Sophie B.", message: "Hi! I need more information..." },
    { id: 2, name: "Alex K.", message: "About the recent changes..." },
    { id: 3, name: "Maria L.", message: "Have you reviewed my request?" }
  ]);

  // Handle toggle changes
  const handleToggle = (setting) => {
    setSettings(prev => ({
      ...prev,
      [setting]: !prev[setting]
    }));
  };

  const [currentTime, setCurrentTime] = useState('');
  
  useEffect(() => {
    const now = new Date();
    const options = {
      timeZone: 'Europe/London',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit',
      hour12: false 
    };
    
    const formattedTime = now.toLocaleString('en-US', options);
    setCurrentTime(`${formattedTime} (GMT+1)`);
  }, []);

  const [featureCards] = useState([
    {
      id: 1,
      title: "Analytics Dashboard",
      image: "https://images.unsplash.com/photo-1551288049-bebda4e38f71?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      description: "View detailed platform analytics"
    },
    {
      id: 2,
      title: "User Management",
      image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      description: "Manage all user accounts"
    },
    {
      id: 3,
      title: "Content Moderation",
      image: "https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?ixlib=rb-4.0.3&ixid=M3wxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8fA%3D%3D&auto=format&fit=crop&w=600&q=80",
      description: "Review and moderate content"
    }
  ]);

  return (
    <div className="profile-card-container">
      {/* Profile Header */}
      <div className="profile-header">
        <div className="profile-avatar">
          <img 
            src={`https://ui-avatars.com/api/?name=${admin.nom}+${admin.prenom}&background=random`} 
            alt={`${admin.nom} ${admin.prenom}`}
          />
        </div>
        <div className="profile-info">
          <h3>{admin.nom} {admin.prenom}</h3>
          <p className="text-muted">Administrator</p>
        </div>
      </div>

      {/* Profile Details Cards */}
      <div className="profile-details-grid">
        {/* Email Card */}
        <div className="profile-detail-card">
          <div className="detail-icon">
            <i className='bx bxs-envelope bx-sm'></i>
          </div>
          <div className="detail-content">
            <h4>Email</h4>
            <p>{admin.email}</p>
          </div>
        </div>

        {/* Phone Card */}
        <div className="profile-detail-card">
          <div className="detail-icon">
            <i className='bx bxs-phone bx-sm'></i>
          </div>
          <div className="detail-content">
            <h4>Phone</h4>
            <p>{admin.tele || 'Not provided'}</p>
          </div>
        </div>

        {/* Account Status Card */}
        <div className="profile-detail-card">
          <div className="detail-icon">
            <i className='bx bxs-shield-alt bx-sm'></i>
          </div>
          <div className="detail-content">
            <h4>Status</h4>
            <p className="status-active">Active</p>
          </div>
        </div>

        {/* Last Login Card */}
        <div className="profile-detail-card">
          <div className="detail-icon">
            <i className='bx bxs-time bx-sm'></i>
          </div>
          <div className="detail-content">
            <h4>Last Login</h4>
            <p>{currentTime || 'Loading...'}</p>
          </div>
        </div>
      </div>

      {/* Quick Actions */}
      <div className="profile-actions">
        <button className="action-btn edit-profile">
          <i className='bx bxs-edit-alt'></i> Edit Profile
        </button>
        <button className="action-btn change-password">
          <i className='bx bxs-lock-alt'></i> Change Password
        </button>
      </div>

      <div className="three-cards-row">
        {/* Platform Settings Card */}
        <div className="settings-card">
          <h3 className="section-title">Platform Settings</h3>
          
          <div className="settings-group">
            <h4 className="settings-subtitle">ACCOUNT</h4>
            <div className="toggle-item">
              <span>Email notifications</span>
              <label className="switch">
                <input 
                  type="checkbox" 
                  checked={settings.emailNotifications}
                  onChange={() => handleToggle('emailNotifications')}
                />
                <span className="slider round"></span>
              </label>
            </div>
            <div className="toggle-item">
              <span>Post replies</span>
              <label className="switch">
                <input 
                  type="checkbox" 
                  checked={settings.postReplies}
                  onChange={() => handleToggle('postReplies')}
                />
                <span className="slider round"></span>
              </label>
            </div>
            <div className="toggle-item">
              <span>Mentions</span>
              <label className="switch">
                <input 
                  type="checkbox" 
                  checked={settings.mentions}
                  onChange={() => handleToggle('mentions')}
                />
                <span className="slider round"></span>
              </label>
            </div>
          </div>

          <div className="settings-group">
            <h4 className="settings-subtitle">APPLICATION</h4>
            <div className="toggle-item">
              <span>New launches</span>
              <label className="switch">
                <input 
                  type="checkbox" 
                  checked={settings.newLaunches}
                  onChange={() => handleToggle('newLaunches')}
                />
                <span className="slider round"></span>
              </label>
            </div>
            <div className="toggle-item">
              <span>Product updates</span>
              <label className="switch">
                <input 
                  type="checkbox" 
                  checked={settings.productUpdates}
                  onChange={() => handleToggle('productUpdates')}
                />
                <span className="slider round"></span>
              </label>
            </div>
            <div className="toggle-item">
              <span>Newsletter</span>
              <label className="switch">
                <input 
                  type="checkbox" 
                  checked={settings.newsletter}
                  onChange={() => handleToggle('newsletter')}
                />
                <span className="slider round"></span>
              </label>
            </div>
          </div>
        </div>

        {/* Profile Information Card */}
        <div className="info-card">
          <h3 className="section-title">Profile Information</h3>
          <p className="profile-bio">
            Hi, I'm {admin.nom} {admin.prenom}. If you can't decide, the answer is no. Choose the path more painful in the short term.
          </p>
          
          <div className="info-group">
            <h4 className="info-subtitle">Location:</h4>
            <p>United States</p>
          </div>
          
          <div className="info-group">
            <h4 className="info-subtitle">Social Media:</h4>
            <div className="social-icons">
              <i className='bx bxl-facebook-circle'></i>
              <i className='bx bxl-twitter'></i>
              <i className='bx bxl-instagram-alt'></i>
            </div>
          </div>
        </div>

        {/* Conversations Card */}
        <div className="conversations-card">
          <h3 className="section-title">Conversations</h3>
          
          {conversations.map((conversation) => (
            <div key={conversation.id} className="message">
              <img 
                src={`https://i.pravatar.cc/40?img=${conversation.id}`} 
                alt={conversation.name} 
                className="message-avatar" 
              />
              <div className="message-content">
                <p className="message-text">{conversation.message}</p>
                <small className="message-sender">{conversation.name}</small>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* New Row with 4 Cards */}
      <div className="four-cards-row">
        {featureCards.map(card => (
          <div key={card.id} className="feature-card">
            <div className="feature-image-container">
              <img 
                src={card.image} 
                alt={card.title} 
                className="feature-photo" 
              />
              <div className="image-overlay"></div>
            </div>
            <h4 className="feature-title">{card.title}</h4>
            <p className="feature-description">{card.description}</p>
            <button className="feature-btn">
              Show Details
            </button>
          </div>
        ))}
        
        {/* 4th Add More Card */}
        <div className="add-more-card">
          <div className="add-more-content">
            <i className='bx bx-plus-circle bx-lg'></i>
            <p>Add More</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminProfile;
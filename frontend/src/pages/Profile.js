// import React, { useState, useEffect } from 'react';
// import API from '../components/Api';
// import '../assets/css/Profile.css';

// function Profile() {
//   const [user, setUser] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState(null);
//   const [showModal, setShowModal] = useState(false);
//   const [formData, setFormData] = useState({ name: '', prenom: '', tele: '' });
//   const [saveStatus, setSaveStatus] = useState(null);
//   const [saving, setSaving] = useState(false);

  // useEffect(() => {
  //   const fetchUserProfile = async () => {
  //     try {
  //       const response = await API.get('/user');
  //       setUser(response.data);
  //       setFormData({
  //         name: response.data.name,
  //         prenom: response.data.prenom,
  //         tele: response.data.tele
  //       });
  //     } catch (err) {
  //       setError('Failed to fetch user profile');
  //     } finally {
  //       setLoading(false);
  //     }
  //   };

  //   fetchUserProfile();
  // }, []);

//   const handleInputChange = (e) => {
//     setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
//   };

//   const handleSave = async () => {
//     try {
//       const response = await API.put('/user', formData);
//       setUser(response.data);
//       setShowModal(false);
//       setSaveStatus('success');
//        setTimeout(() => setSaveStatus(null), 3000);
//     } catch (err) {
//       console.error('Failed to update profile', err);
//       setSaveStatus('error');
//        setTimeout(() => setSaveStatus(null), 3000);
//     }
//   };

//   const handleModalClick = (e) => {
//     if (e.target === e.currentTarget) {
//       setShowModal(false);
//     }
//   };

//   if (loading) {
//     return (
//       <div className="profile-loading">
//         <div className="d-flex align-items-center">
//           <div className="spinner-border text-primary me-3" role="status">
//             <span className="visually-hidden">Chargement...</span>
//           </div>
//           <span>Chargement de votre profil...</span>
//         </div>
//       </div>
//     );
//   }

//   if (error) {
//     return (
//       <div className="profile-error">
//         <div className="text-center">
//           <div className="mb-3">
//             <svg width="48" height="48" fill="currentColor" viewBox="0 0 16 16">
//               <path d="M8.982 1.566a1.13 1.13 0 0 0-1.96 0L.165 13.233c-.457.778.091 1.767.98 1.767h13.713c.889 0 1.438-.99.98-1.767L8.982 1.566zM8 5c.535 0 .954.462.9.995l-.35 3.507a.552.552 0 0 1-1.1 0L7.1 5.995A.905.905 0 0 1 8 5zm.002 6a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>
//             </svg>
//           </div>
//           <div>Error: {error}</div>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="profile-container" style={{ paddingTop: '120px' }}>
//       <div className="profile-card">
//         <div className="profile-header">
//           <div className="profile-avatar-container">
//             <img
//               src="https://avatars.githubusercontent.com/u/9919?s=200&v=4"
//               alt="Profile Avatar"
//               className="profile-avatar-img"
//             />
//           </div>
//           <h1 className="profile-heading">{user.name} {user.prenom}</h1>
//           <p className="profile-sub">@{user.name.toLowerCase()}</p>
//         </div>

//         <div className="profile-details">
//           <div className="detail-item">
//             <div className="detail-icon">
//               <svg width="12" height="12" fill="currentColor" viewBox="0 0 16 16">
//                 <path d="M3 14s-1 0-1-1 1-4 6-4 6 3 6 4-1 1-1 1H3zm5-6a3 3 0 1 0 0-6 3 3 0 0 0 0 6z"/>
//               </svg>
//             </div>
//             <div className="detail-content">
//               <div className="detail-label">Nom et prénom</div>
//               <div className="detail-value">{user.name} {user.prenom}</div>
//             </div>
//           </div>

//           <div className="detail-item">
//             <div className="detail-icon">
//               <svg width="12" height="12" fill="currentColor" viewBox="0 0 16 16">
//                 <path d="M1.885.511a1.745 1.745 0 0 1 2.61.163L6.29 2.98c.329.423.445.974.315 1.494l-.547 2.19a.678.678 0 0 0 .178.643l2.457 2.457a.678.678 0 0 0 .644.178l2.189-.547a1.745 1.745 0 0 1 1.494.315l2.306 1.794c.829.645.905 1.87.163 2.611l-1.034 1.034c-.74.74-1.846 1.065-2.877.702a18.634 18.634 0 0 1-7.01-4.42 18.634 18.634 0 0 1-4.42-7.009c-.362-1.03-.037-2.137.703-2.877L1.885.511z"/>
//               </svg>
//             </div>
//             <div className="detail-content">
//               <div className="detail-label">Numéro de téléphone</div>
//               <div className="detail-value">{user.tele}</div>
//             </div>
//           </div>
//         </div>

//         <button className="edit-btn" onClick={() => setShowModal(true)}>
//           <svg width="16" height="16" fill="currentColor" viewBox="0 0 16 16" className="me-2">
//             <path d="M15.502 1.94a.5.5 0 0 1 0 .706L14.459 3.69l-2-2L13.502.646a.5.5 0 0 1 .707 0l1.293 1.293zm-1.75 2.456-2-2L4.939 9.21a.5.5 0 0 0-.121.196l-.805 2.414a.25.25 0 0 0 .316.316l2.414-.805a.5.5 0 0 0 .196-.12l6.813-6.814z"/>
//             <path fillRule="evenodd" d="M1 13.5A1.5 1.5 0 0 0 2.5 15h11a1.5 1.5 0 0 0 1.5-1.5v-6a.5.5 0 0 0-1 0v6a.5.5 0 0 1-.5.5h-11a.5.5 0 0 1-.5-.5v-11a.5.5 0 0 1 .5-.5H9a.5.5 0 0 0 0-1H2.5A1.5 1.5 0 0 0 1 2.5v11z"/>
//           </svg>
//           Edit Profile
//         </button>

//         {showModal && (
//           <div className="modal-overlay" onClick={handleModalClick}>
//             <div className="modal-content" onClick={(e) => e.stopPropagation()}>
//               <div className="modal-header">
//                 <img
//                   src="https://avatars.githubusercontent.com/u/9919?s=200&v=4"
//                   alt="Profile Avatar"
//                   className="modal-avatar"
//                 />
//                 <h2 className="modal-title">Modifier le profil</h2>
//               </div>

//               <form onSubmit={(e) => { e.preventDefault(); handleSave(); }}>
//                 <div className="form-group">
//                   <label className="form-label" htmlFor="name">Nom</label>
//                   <input
//                     type="text"
//                     id="name"
//                     name="name"
//                     value={formData.name}
//                     onChange={handleInputChange}
//                     placeholder="Enter your name"
//                     className="form-control"
//                     required
//                   />
//                 </div>

//                 <div className="form-group">
//                   <label className="form-label" htmlFor="prenom">Prénom</label>
//                   <input
//                     type="text"
//                     id="prenom"
//                     name="prenom"
//                     value={formData.prenom}
//                     onChange={handleInputChange}
//                     placeholder="Enter your first name"
//                     className="form-control"
//                     required
//                   />
//                 </div>

//                 <div className="form-group">
//                   <label className="form-label" htmlFor="tele">Numéro de téléphone</label>
//                   <input
//                     type="tel"
//                     pattern="[0-9]{10}"
//                     title="Enter a valid 10-digit phone number"
//                     id="tele"
//                     name="tele"
//                     value={formData.tele}
//                     onChange={handleInputChange}
//                     placeholder="Enter your phone number"
//                     className="form-control"
//                     required
//                   />
//                 </div>

//                 <div className="modal-actions">
//                   <button type="submit" className="btn-save">Enregistrer</button>
//                   <button type="button" className="btn-cancel" onClick={() => setShowModal(false)}>Annuler</button>
//                 </div>
//               </form>
//             </div>
//           </div>
//         )}
//     </div>
//     {saveStatus === 'success' && (
//   <div className="custom-alert success">✅ Profil mis à jour avec succès</div>
// )}

// {saveStatus === 'error' && (
//   <div className="custom-alert error">❌ La mise à jour a échoué</div>
// )}

//       </div>
//   );
// }

// export default Profile;












// =======================================================================================================================================================================










// import React, { useState, useEffect } from 'react';
// import { User, Phone, Mail, MapPin, Calendar, Award, Activity, Settings, Camera, Edit3, Plus, TrendingUp, Clock, Users, Star, Heart, MessageCircle, Share2, ChevronRight, BookOpen, Briefcase, Globe, Shield, Bell, Eye, Download } from 'lucide-react';

// function Profile() {
//   const [user, setUser] = useState({
//     name: 'Alexandre',
//     prenom: 'Dubois',
//     email: 'alexandre.dubois@example.com',
//     tele: '0123456789',
//     location: 'Paris, France',
//     joinDate: '2023-01-15',
//     lastActive: '2024-01-20',
//     bio: 'Passionate developer and tech enthusiast. Always learning and building amazing things.',
//     website: 'alexandredubois.dev',
//     company: 'Tech Innovations Inc.',
//     position: 'Senior Full-Stack Developer',
//     skills: ['React', 'Node.js', 'Python', 'TypeScript', 'AWS', 'Docker'],
//     languages: ['French', 'English', 'Spanish'],
//     stats: {
//       projects: 42,
//       followers: 1247,
//       following: 389,
//       contributions: 2847
//     },
//     achievements: [
//       { id: 1, title: 'Early Adopter', description: 'Joined the platform in its first year', icon: '🚀' },
//       { id: 2, title: 'Top Contributor', description: 'Made over 1000 contributions', icon: '🏆' },
//       { id: 3, title: 'Community Leader', description: 'Helped 500+ developers', icon: '👥' }
//     ],
//     recentActivity: [
//       { id: 1, type: 'project', title: 'Created new project "React Dashboard"', time: '2 hours ago' },
//       { id: 2, type: 'achievement', title: 'Earned "Top Contributor" badge', time: '1 day ago' },
//       { id: 3, type: 'follow', title: 'Started following 3 new developers', time: '3 days ago' }
//     ]
//   });
  
//   const [loading, setLoading] = useState(false);
//   const [activeTab, setActiveTab] = useState('overview');
//   const [showModal, setShowModal] = useState(false);
//   const [formData, setFormData] = useState({});
//   const [saveStatus, setSaveStatus] = useState(null);

//   useEffect(() => {
//     setFormData({
//       name: user.name,
//       prenom: user.prenom,
//       email: user.email,
//       tele: user.tele,
//       bio: user.bio,
//       location: user.location,
//       company: user.company,
//       position: user.position
//     });
//   }, [user]);

//   const handleInputChange = (e) => {
//     setFormData(prev => ({ ...prev, [e.target.name]: e.target.value }));
//   };

//   const handleSave = async () => {
//     setSaveStatus('success');
//     setTimeout(() => setSaveStatus(null), 3000);
//     setShowModal(false);
//     setUser(prev => ({ ...prev, ...formData }));
//   };

//   const handleModalClick = (e) => {
//     if (e.target === e.currentTarget) {
//       setShowModal(false);
//     }
//   };

//   const StatCard = ({ icon, value, label, color = "blue" }) => (
//     <div className={`stat-card stat-${color}`}>
//       <div className="stat-icon">{icon}</div>
//       <div className="stat-content">
//         <div className="stat-value">{value}</div>
//         <div className="stat-label">{label}</div>
//       </div>
//     </div>
//   );

//   const TabButton = ({ id, label, icon, active, onClick }) => (
//     <button 
//       className={`tab-button ${active ? 'active' : ''}`}
//       onClick={() => onClick(id)}
//     >
//       {icon}
//       <span>{label}</span>
//     </button>
//   );

//   if (loading) {
//     return (
//       <div className="profile-loading">
//         <div className="loading-spinner"></div>
//         <span>Loading your profile...</span>
//       </div>
//     );
//   }

//   return (
//     <div className="advanced-profile-container" style={{ paddingTop: '120px' }}>
//       {/* Background Elements */}
//       <div className="bg-gradient-1"></div>
//       <div className="bg-gradient-2"></div>
//       <div className="bg-pattern"></div>

//       {/* Profile Header */}
//       <div className="profile-hero">
//         <div className="hero-background"></div>
//         <div className="hero-content">
//           <div className="avatar-section">
//             <div className="avatar-container">
//               <img
//                 src="https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=300&h=300&fit=crop&crop=face"
//                 alt="Profile Avatar"
//                 className="avatar-image"
//               />
//               <div className="avatar-status"></div>
//               <button className="avatar-edit-btn">
//                 <Camera size={16} />
//               </button>
//             </div>
            
//             <div className="user-info">
//               <h1 className="user-name">{user.name} {user.prenom}</h1>
//               <p className="user-title">{user.position} at {user.company}</p>
//               <p className="user-location">
//                 <MapPin size={16} />
//                 {user.location}
//               </p>
//               <p className="user-bio">{user.bio}</p>
              
//               <div className="user-links">
//                 <a href={`https://${user.website}`} className="user-link">
//                   <Globe size={16} />
//                   {user.website}
//                 </a>
//                 <span className="user-joined">
//                   <Calendar size={16} />
//                   Joined {new Date(user.joinDate).toLocaleDateString('en-US', { month: 'long', year: 'numeric' })}
//                 </span>
//               </div>
//             </div>
//           </div>

//           <div className="profile-actions">
//             <button className="action-btn primary" onClick={() => setShowModal(true)}>
//               <Edit3 size={18} />
//               Edit Profile
//             </button>
//             <button className="action-btn secondary">
//               <Share2 size={18} />
//               Share
//             </button>
//             <button className="action-btn secondary">
//               <Download size={18} />
//               Export
//             </button>
//           </div>
//         </div>
//       </div>

//       {/* Stats Section */}
//       <div className="stats-section">
//         <StatCard 
//           icon={<Briefcase size={20} />}
//           value={user.stats.projects}
//           label="Projects"
//           color="blue"
//         />
//         <StatCard 
//           icon={<Users size={20} />}
//           value={user.stats.followers.toLocaleString()}
//           label="Followers"
//           color="purple"
//         />
//         <StatCard 
//           icon={<Heart size={20} />}
//           value={user.stats.following}
//           label="Following"
//           color="pink"
//         />
//         <StatCard 
//           icon={<TrendingUp size={20} />}
//           value={user.stats.contributions.toLocaleString()}
//           label="Contributions"
//           color="green"
//         />
//       </div>

//       {/* Tab Navigation */}
//       <div className="tab-navigation">
//         <TabButton 
//           id="overview" 
//           label="Overview" 
//           icon={<User size={18} />} 
//           active={activeTab === 'overview'} 
//           onClick={setActiveTab} 
//         />
//         <TabButton 
//           id="activity" 
//           label="Activity" 
//           icon={<Activity size={18} />} 
//           active={activeTab === 'activity'} 
//           onClick={setActiveTab} 
//         />
//         <TabButton 
//           id="achievements" 
//           label="Achievements" 
//           icon={<Award size={18} />} 
//           active={activeTab === 'achievements'} 
//           onClick={setActiveTab} 
//         />
//         <TabButton 
//           id="settings" 
//           label="Settings" 
//           icon={<Settings size={18} />} 
//           active={activeTab === 'settings'} 
//           onClick={setActiveTab} 
//         />
//       </div>

//       {/* Tab Content */}
//       <div className="tab-content">
//         {activeTab === 'overview' && (
//           <div className="overview-content">
//             <div className="content-grid">
//               {/* Contact Information */}
//               <div className="info-card">
//                 <div className="card-header">
//                   <h3>Contact Information</h3>
//                   <Edit3 size={16} className="edit-icon" />
//                 </div>
//                 <div className="info-items">
//                   <div className="info-item">
//                     <Mail size={18} className="info-icon" />
//                     <div>
//                       <span className="info-label">Email</span>
//                       <span className="info-value">{user.email}</span>
//                     </div>
//                   </div>
//                   <div className="info-item">
//                     <Phone size={18} className="info-icon" />
//                     <div>
//                       <span className="info-label">Phone</span>
//                       <span className="info-value">{user.tele}</span>
//                     </div>
//                   </div>
//                   <div className="info-item">
//                     <MapPin size={18} className="info-icon" />
//                     <div>
//                       <span className="info-label">Location</span>
//                       <span className="info-value">{user.location}</span>
//                     </div>
//                   </div>
//                 </div>
//               </div>

//               {/* Skills */}
//               <div className="info-card">
//                 <div className="card-header">
//                   <h3>Skills & Technologies</h3>
//                   <Plus size={16} className="edit-icon" />
//                 </div>
//                 <div className="skills-grid">
//                   {user.skills.map((skill, index) => (
//                     <span key={index} className="skill-tag">{skill}</span>
//                   ))}
//                 </div>
//               </div>

//               {/* Languages */}
//               <div className="info-card">
//                 <div className="card-header">
//                   <h3>Languages</h3>
//                   <Plus size={16} className="edit-icon" />
//                 </div>
//                 <div className="languages-list">
//                   {user.languages.map((language, index) => (
//                     <div key={index} className="language-item">
//                       <span className="language-name">{language}</span>
//                       <div className="language-level">
//                         <div className="level-bar">
//                           <div className="level-fill" style={{width: index === 0 ? '100%' : index === 1 ? '85%' : '70%'}}></div>
//                         </div>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>

//               {/* Recent Activity Preview */}
//               <div className="info-card activity-preview">
//                 <div className="card-header">
//                   <h3>Recent Activity</h3>
//                   <ChevronRight size={16} className="edit-icon" />
//                 </div>
//                 <div className="activity-items">
//                   {user.recentActivity.slice(0, 3).map(activity => (
//                     <div key={activity.id} className="activity-item">
//                       <div className="activity-icon">
//                         {activity.type === 'project' && <BookOpen size={16} />}
//                         {activity.type === 'achievement' && <Award size={16} />}
//                         {activity.type === 'follow' && <Users size={16} />}
//                       </div>
//                       <div className="activity-content">
//                         <span className="activity-title">{activity.title}</span>
//                         <span className="activity-time">{activity.time}</span>
//                       </div>
//                     </div>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}

//         {activeTab === 'activity' && (
//           <div className="activity-content">
//             <div className="activity-header">
//               <h3>Activity Timeline</h3>
//               <div className="activity-filters">
//                 <button className="filter-btn active">All</button>
//                 <button className="filter-btn">Projects</button>
//                 <button className="filter-btn">Achievements</button>
//                 <button className="filter-btn">Social</button>
//               </div>
//             </div>
//             <div className="activity-timeline">
//               {user.recentActivity.map(activity => (
//                 <div key={activity.id} className="timeline-item">
//                   <div className="timeline-marker"></div>
//                   <div className="timeline-content">
//                     <div className="timeline-header">
//                       <span className="timeline-title">{activity.title}</span>
//                       <span className="timeline-time">{activity.time}</span>
//                     </div>
//                   </div>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//         {activeTab === 'achievements' && (
//           <div className="achievements-content">
//             <div className="achievements-grid">
//               {user.achievements.map(achievement => (
//                 <div key={achievement.id} className="achievement-card">
//                   <div className="achievement-icon">{achievement.icon}</div>
//                   <h4 className="achievement-title">{achievement.title}</h4>
//                   <p className="achievement-description">{achievement.description}</p>
//                 </div>
//               ))}
//             </div>
//           </div>
//         )}

//         {activeTab === 'settings' && (
//           <div className="settings-content">
//             <div className="settings-sections">
//               <div className="settings-section">
//                 <h3>Privacy & Security</h3>
//                 <div className="setting-item">
//                   <div className="setting-info">
//                     <Shield size={20} />
//                     <div>
//                       <span className="setting-title">Profile Visibility</span>
//                       <span className="setting-description">Control who can see your profile</span>
//                     </div>
//                   </div>
//                   <button className="toggle-btn active">Public</button>
//                 </div>
//                 <div className="setting-item">
//                   <div className="setting-info">
//                     <Eye size={20} />
//                     <div>
//                       <span className="setting-title">Activity Status</span>
//                       <span className="setting-description">Show when you're active</span>
//                     </div>
//                   </div>
//                   <button className="toggle-btn active">On</button>
//                 </div>
//               </div>

//               <div className="settings-section">
//                 <h3>Notifications</h3>
//                 <div className="setting-item">
//                   <div className="setting-info">
//                     <Bell size={20} />
//                     <div>
//                       <span className="setting-title">Email Notifications</span>
//                       <span className="setting-description">Receive updates via email</span>
//                     </div>
//                   </div>
//                   <button className="toggle-btn active">On</button>
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}
//       </div>

//       {/* Edit Modal */}
//       {showModal && (
//           <div className="modal-overlay" onClick={handleModalClick}>
//             <div className="modal-content" onClick={(e) => e.stopPropagation()}>
//               <div className="modal-header">
//                 <img
//                   src="https://avatars.githubusercontent.com/u/9919?s=200&v=4"
//                   alt="Profile Avatar"
//                   className="modal-avatar"
//                 />
//                 <h2 className="modal-title">Modifier le profil</h2>
//               </div>

//               <form onSubmit={(e) => { e.preventDefault(); handleSave(); }}>
//                 <div className="form-group">
//                   <label className="form-label" htmlFor="name">Nom</label>
//                   <input
//                     type="text"
//                     id="name"
//                     name="name"
//                     value={formData.name}
//                     onChange={handleInputChange}
//                     placeholder="Enter your name"
//                     className="form-control"
//                     required
//                   />
//                 </div>

//                 <div className="form-group">
//                   <label className="form-label" htmlFor="prenom">Prénom</label>
//                   <input
//                     type="text"
//                     id="prenom"
//                     name="prenom"
//                     value={formData.prenom}
//                     onChange={handleInputChange}
//                     placeholder="Enter your first name"
//                     className="form-control"
//                     required
//                   />
//                 </div>

//                 <div className="form-group">
//                   <label className="form-label" htmlFor="tele">Numéro de téléphone</label>
//                   <input
//                     type="tel"
//                     pattern="[0-9]{10}"
//                     title="Enter a valid 10-digit phone number"
//                     id="tele"
//                     name="tele"
//                     value={formData.tele}
//                     onChange={handleInputChange}
//                     placeholder="Enter your phone number"
//                     className="form-control"
//                     required
//                   />
//                 </div>

//                 <div className="modal-actions">
//                   <button type="submit" className="btn-save">Enregistrer</button>
//                   <button type="button" className="btn-cancel" onClick={() => setShowModal(false)}>Annuler</button>
//                 </div>
//               </form>
//             </div>
//           </div>
//         )}

//       {/* Success/Error Messages */}
//       {saveStatus === 'success' && (
//         <div className="custom-alert success">✅ Profile updated successfully</div>
//       )}

//       <style jsx>{`
//         .advanced-profile-container {
//           min-height: 100vh;
//           background: linear-gradient(135deg, #4B8EF1 0%, #4B8EF1 100%);
//           position: relative;
//           overflow-x: hidden;
//           font-family: 'Inter', -apple-system, BlinkMacSystemFont, sans-serif;
//         }

//         .bg-gradient-1 {
//           position: absolute;
//           top: 0;
//           left: 0;
//           width: 100%;
//           height: 100%;
//           background: radial-gradient(circle at 20% 80%, #4B8EF1 0%, transparent 50%);
//           pointer-events: none;
//         }

//         .bg-gradient-2 {
//           position: absolute;
//           top: 0;
//           right: 0;
//           width: 100%;
//           height: 100%;
//           background: radial-gradient(circle at 80% 20%, #44D5FB 0%, transparent 50%);
//           pointer-events: none;
//         }

//         .bg-pattern {
//           position: absolute;
//           top: 0;
//           left: 0;
//           width: 100%;
//           height: 100%;
//           background-image: radial-gradient(circle at 1px 1px, #4B8EF1(255,255,255,0.15) 1px, transparent 0);
//           background-size: 20px 20px;
//           pointer-events: none;
//         }

//         .profile-hero {
//           position: relative;
//           background: rgba(255, 255, 255, 0.1);
//           backdrop-filter: blur(20px);
//           border-bottom: 1px solid rgba(255, 255, 255, 0.2);
//           margin: 2rem;
//           border-radius: 24px;
//           overflow: hidden;
//         }

//         .hero-background {
//           position: absolute;
//           top: 0;
//           left: 0;
//           right: 0;
//           height: 200px;
//           background: linear-gradient(135deg, #44D5FB 0%, #4B8EF1(118, 75, 162, 0.8) 100%);
//         }

//         .hero-content {
//           position: relative;
//           padding: 3rem;
//           display: flex;
//           align-items: flex-end;
//           justify-content: space-between;
//           flex-wrap: wrap;
//           gap: 2rem;
//         }

//         .avatar-section {
//           display: flex;
//           align-items: flex-end;
//           gap: 2rem;
//           flex: 1;
//         }

//         .avatar-container {
//           position: relative;
//           flex-shrink: 0;
//         }

//         .avatar-image {
//           width: 160px;
//           height: 160px;
//           border-radius: 24px;
//           object-fit: cover;
//           border: 6px solid rgba(255, 255, 255, 0.9);
//           box-shadow: 0 20px 40px rgba(0, 0, 0, 0.3);
//           transition: transform 0.3s ease;
//         }

//         .avatar-image:hover {
//           transform: scale(1.02);
//         }

//         .avatar-status {
//           position: absolute;
//           bottom: 20px;
//           right: 20px;
//           width: 24px;
//           height: 24px;
//           background: #10b981;
//           border: 4px solid white;
//           border-radius: 50%;
//         }

//         .avatar-edit-btn {
//           position: absolute;
//           top: 10px;
//           right: 10px;
//           width: 40px;
//           height: 40px;
//           background: rgba(0, 0, 0, 0.7);
//           border: none;
//           border-radius: 50%;
//           color: white;
//           cursor: pointer;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           transition: all 0.3s ease;
//         }

//         .avatar-edit-btn:hover {
//           background: rgba(0, 0, 0, 0.9);
//           transform: scale(1.1);
//         }

//         .user-info {
//           flex: 1;
//           color: white;
//         }

//         .user-name {
//           font-weight: 700;
//           margin-bottom: 0.5rem;
//           text-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
//         }

//         .user-title {
//           font-size: 1.25rem;
//           font-weight: 500;
//           margin-bottom: 0.5rem;
//           opacity: 1;
//           color: #FFFFFF;
//         }

//         .user-location {
//           display: flex;
//           align-items: center;
//           gap: 0.5rem;
//           font-size: 1rem;
//           margin-bottom: 1rem;
//           opacity: 1;
//           color: #FFFFFF;
//         }

//         .user-bio {
//           font-size: 1.1rem;
//           line-height: 1.6;
//           margin-bottom: 1.5rem;
//           opacity: 1;
//           max-width: 600px;
//           color: #FFFFFF; 
//         }

//         .user-links {
//           display: flex;
//           flex-wrap: wrap;
//           gap: 1.5rem;
//           font-size: 0.95rem;
//           color: #FFFFFF; 
//         }

//         .user-link, .user-joined {
//           display: flex;
//           align-items: center;
//           gap: 0.5rem;
//           opacity: 1;
//           text-decoration: none;
//           color: inherit;
//           transition: opacity 0.3s ease;
//           color: #FFFFFF; 
//         }

//         .user-link:hover {
//           opacity: 1;
//         }

//         .profile-actions {
//           display: flex;
//           gap: 1rem;
//           flex-shrink: 0;
//         }

//         .action-btn {
//           display: flex;
//           align-items: center;
//           gap: 0.5rem;
//           padding: 0.75rem 1.5rem;
//           border: none;
//           border-radius: 12px;
//           font-weight: 600;
//           cursor: pointer;
//           transition: all 0.3s ease;
//           font-size: 0.95rem;
//         }

//         .action-btn.primary {
//           background: rgba(255, 255, 255, 0.9);
//           color: #4c51bf;
//           width: 250px;
//         }

//         .action-btn.primary:hover {
//           background: white;
//           transform: translateY(-2px);
//           box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
//         }

//         .action-btn.secondary {
//           background: rgba(255, 255, 255, 0.2);
//           color: white;
//           border: 1px solid rgba(255, 255, 255, 0.3);
//         }

//         .action-btn.secondary:hover {
//           background: rgba(255, 255, 255, 0.3);
//           transform: translateY(-2px);
//         }

//         .stats-section {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(200px, 1fr));
//           gap: 1.5rem;
//           margin: 2rem;
//         }

//         .stat-card {
//           background: rgba(255, 255, 255, 0.1);
//           backdrop-filter: blur(20px);
//           border: 1px solid rgba(255, 255, 255, 0.2);
//           border-radius: 20px;
//           padding: 2rem;
//           display: flex;
//           align-items: center;
//           gap: 1rem;
//           transition: all 0.3s ease;
//           position: relative;
//           overflow: hidden;
//         }

//         .stat-card::before {
//           content: '';
//           position: absolute;
//           top: 0;
//           left: -100%;
//           width: 100%;
//           height: 100%;
//           background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
//           transition: left 0.5s ease;
//         }

//         .stat-card:hover::before {
//           left: 100%;
//         }

//         .stat-card:hover {
//           transform: translateY(-5px);
//           box-shadow: 0 20px 40px rgba(0, 0, 0, 0.2);
//         }

//         .stat-icon {
//           width: 60px;
//           height: 60px;
//           border-radius: 16px;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           color: white;
//           flex-shrink: 0;
//         }

//         .stat-blue .stat-icon { background: linear-gradient(135deg, #667eea 0%, #764ba2 100%); }
//         .stat-purple .stat-icon { background: linear-gradient(135deg, #a855f7 0%, #3b82f6 100%); }
//         .stat-pink .stat-icon { background: linear-gradient(135deg, #ec4899 0%, #8b5cf6 100%); }
//         .stat-green .stat-icon { background: linear-gradient(135deg, #10b981 0%, #059669 100%); }

//         .stat-content {
//           flex: 1;
//         }

//         .stat-value {
//           font-size: 2rem;
//           font-weight: 700;
//           color: white;
//           margin-bottom: 0.25rem;
//         }

//         .stat-label {
//           font-size: 0.9rem;
//           color: rgba(255, 255, 255, 0.7);
//           font-weight: 500;
//         }

//         .tab-navigation {
//           display: flex;
//           gap: 0.5rem;
//           margin: 2rem;
//           background: rgba(255, 255, 255, 0.1);
//           backdrop-filter: blur(20px);
//           border: 1px solid rgba(255, 255, 255, 0.2);
//           border-radius: 16px;
//           padding: 0.5rem;
//         }

//         .tab-button {
//           display: flex;
//           align-items: center;
//           gap: 0.5rem;
//           padding: 0.75rem 1.5rem;
//           border: none;
//           background: transparent;
//           color: white;
//           border-radius: 12px;
//           cursor: pointer;
//           transition: all 0.3s ease;
//           font-weight: 500;
//           flex: 1;
//           justify-content: center;
//         }

//         .tab-button:hover {
//           color: white;
//           background: rgba(255, 255, 255, 0.1);
//         }

//         .tab-button.active {
//           background: rgba(255, 255, 255, 0.2);
//           color: white;
//           box-shadow: 0 4px 12px rgba(0, 0, 0, 0.1);
//         }

//         .tab-content {
//           margin: 2rem;
//           background: rgba(255, 255, 255, 0.1);
//           backdrop-filter: blur(20px);
//           border: 1px solid rgba(255, 255, 255, 0.2);
//           border-radius: 20px;
//           padding: 2rem;
//           min-height: 400px;
//         }

//         .content-grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(300px, 1fr));
//           gap: 2rem;
//         }

//         .info-card {
//           background: rgba(255, 255, 255, 0.1);
//           backdrop-filter: blur(10px);
//           border: 1px solid rgba(255, 255, 255, 0.15);
//           border-radius: 16px;
//           padding: 1.5rem;
//           transition: all 0.3s ease;
//         }

//         .info-card:hover {
//           transform: translateY(-2px);
//           box-shadow: 0 12px 24px rgba(0, 0, 0, 0.15);
//           background: rgba(255, 255, 255, 0.15);
//         }

//         .card-header {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           margin-bottom: 1.5rem;
//         }

//         .card-header h3 {
//           color: white;
//           font-size: 1.25rem;
//           font-weight: 600;
//           margin: 0;
//         }

//         .edit-icon {
//           color: white;
//           cursor: pointer;
//           transition: color 0.3s ease;
//         }

//         .edit-icon:hover {
//           color: white;
//         }

//         .info-items {
//           display: flex;
//           flex-direction: column;
//           gap: 1rem;
//         }

//         .info-item {
//           display: flex;
//           align-items: center;
//           gap: 1rem;
//           padding: 0.75rem;
//           background: rgba(255, 255, 255, 0.05);
//           border-radius: 12px;
//           transition: all 0.3s ease;
//         }

//         .info-item:hover {
//           background: rgba(255, 255, 255, 0.1);
//         }

//         .info-icon {
//           color: rgba(255, 255, 255, 0.8);
//           flex-shrink: 0;
//         }

//         .info-item > div {
//           display: flex;
//           flex-direction: column;
//           gap: 0.25rem;
//         }

//         .info-label {
//           font-size: 0.8rem;
//           color: rgba(255, 255, 255, 0.6);
//           font-weight: 500;
//           text-transform: uppercase;
//           letter-spacing: 0.5px;
//         }

//         .info-value {
//           color: white;
//           font-weight: 500;
//         }

//         .skills-grid {
//           display: flex;
//           flex-wrap: wrap;
//           gap: 0.75rem;
//         }

//         .skill-tag {
//           background: linear-gradient(135deg, rgba(102, 126, 234, 0.8), rgba(118, 75, 162, 0.8));
//           color: white;
//           padding: 0.5rem 1rem;
//           border-radius: 20px;
//           font-size: 0.85rem;
//           font-weight: 500;
//           border: 1px solid rgba(255, 255, 255, 0.2);
//           transition: all 0.3s ease;
//         }

//         .skill-tag:hover {
//           transform: translateY(-2px);
//           box-shadow: 0 4px 12px rgba(0, 0, 0, 0.2);
//         }

//         .languages-list {
//           display: flex;
//           flex-direction: column;
//           gap: 1rem;
//         }

//         .language-item {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           gap: 1rem;
//         }

//         .language-name {
//           color: white;
//           font-weight: 500;
//           flex-shrink: 0;
//         }

//         .language-level {
//           flex: 1;
//           max-width: 120px;
//         }

//         .level-bar {
//           height: 6px;
//           background: rgba(255, 255, 255, 0.2);
//           border-radius: 3px;
//           overflow: hidden;
//         }

//         .level-fill {
//           height: 100%;
//           background: linear-gradient(90deg, #10b981, #059669);
//           border-radius: 3px;
//           transition: width 0.3s ease;
//         }

//         .activity-items {
//           display: flex;
//           flex-direction: column;
//           gap: 1rem;
//         }

//         .activity-item {
//           display: flex;
//           align-items: center;
//           gap: 1rem;
//           padding: 0.75rem;
//           background: rgba(255, 255, 255, 0.05);
//           border-radius: 12px;
//           transition: all 0.3s ease;
//         }

//         .activity-item:hover {
//           background: rgba(255, 255, 255, 0.1);
//         }

//         .activity-icon {
//           width: 36px;
//           height: 36px;
//           background: linear-gradient(135deg, rgba(102, 126, 234, 0.8), rgba(118, 75, 162, 0.8));
//           border-radius: 50%;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           color: white;
//           flex-shrink: 0;
//         }

//         .activity-content {
//           display: flex;
//           flex-direction: column;
//           gap: 0.25rem;
//           flex: 1;
//         }

//         .activity-title {
//           color: white;
//           font-weight: 500;
//           font-size: 0.9rem;
//         }

//         .activity-time {
//           color: rgba(255, 255, 255, 0.6);
//           font-size: 0.8rem;
//         }

//         .activity-content {
//           padding: 2rem 0;
//         }

//         .activity-header {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           margin-bottom: 2rem;
//           flex-wrap: wrap;
//           gap: 1rem;
//         }

//         .activity-header h3 {
//           color: white;
//           font-size: 1.5rem;
//           font-weight: 600;
//           margin: 0;
//         }

//         .activity-filters {
//           display: flex;
//           gap: 0.5rem;
//         }

//         .filter-btn {
//           padding: 0.5rem 1rem;
//           border: 1px solid rgba(255, 255, 255, 0.2);
//           background: rgba(255, 255, 255, 0.1);
//           color: rgba(255, 255, 255, 0.7);
//           border-radius: 20px;
//           cursor: pointer;
//           transition: all 0.3s ease;
//           font-size: 0.85rem;
//           font-weight: 500;
//         }

//         .filter-btn:hover {
//           background: rgba(255, 255, 255, 0.15);
//           color: white;
//         }

//         .filter-btn.active {
//           background: rgba(255, 255, 255, 0.2);
//           color: white;
//           border-color: rgba(255, 255, 255, 0.3);
//         }

//         .activity-timeline {
//           position: relative;
//           padding-left: 2rem;
//         }

//         .activity-timeline::before {
//           content: '';
//           position: absolute;
//           left: 0.75rem;
//           top: 0;
//           bottom: 0;
//           width: 2px;
//           background: linear-gradient(180deg, rgba(255, 255, 255, 0.3), rgba(255, 255, 255, 0.1));
//         }

//         .timeline-item {
//           position: relative;
//           margin-bottom: 2rem;
//         }

//         .timeline-marker {
//           position: absolute;
//           left: -2rem;
//           top: 0.5rem;
//           width: 12px;
//           height: 12px;
//           background: linear-gradient(135deg, #667eea, #764ba2);
//           border: 3px solid rgba(255, 255, 255, 0.9);
//           border-radius: 50%;
//         }

//         .timeline-content {
//           background: rgba(255, 255, 255, 0.1);
//           border: 1px solid rgba(255, 255, 255, 0.15);
//           border-radius: 12px;
//           padding: 1.5rem;
//           transition: all 0.3s ease;
//         }

//         .timeline-content:hover {
//           background: rgba(255, 255, 255, 0.15);
//           transform: translateX(8px);
//         }

//         .timeline-header {
//           display: flex;
//           justify-content: space-between;
//           align-items: flex-start;
//           gap: 1rem;
//         }

//         .timeline-title {
//           color: white;
//           font-weight: 500;
//           flex: 1;
//         }

//         .timeline-time {
//           color: rgba(255, 255, 255, 0.6);
//           font-size: 0.85rem;
//           flex-shrink: 0;
//         }

//         .achievements-content {
//           padding: 1rem 0;
//         }

//         .achievements-grid {
//           display: grid;
//           grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
//           gap: 1.5rem;
//         }

//         .achievement-card {
//           background: rgba(255, 255, 255, 0.1);
//           backdrop-filter: blur(10px);
//           border: 1px solid rgba(255, 255, 255, 0.15);
//           border-radius: 16px;
//           padding: 2rem;
//           text-align: center;
//           transition: all 0.3s ease;
//           position: relative;
//           overflow: hidden;
//         }

//         .achievement-card::before {
//           content: '';
//           position: absolute;
//           top: 0;
//           left: -100%;
//           width: 100%;
//           height: 100%;
//           background: linear-gradient(90deg, transparent, rgba(255, 255, 255, 0.1), transparent);
//           transition: left 0.5s ease;
//         }

//         .achievement-card:hover::before {
//           left: 100%;
//         }

//         .achievement-card:hover {
//           transform: translateY(-5px);
//           box-shadow: 0 15px 30px rgba(0, 0, 0, 0.2);
//           background: rgba(255, 255, 255, 0.15);
//         }

//         .achievement-icon {
//           font-size: 3rem;
//           margin-bottom: 1rem;
//           display: block;
//         }

//         .achievement-title {
//           color: white;
//           font-size: 1.25rem;
//           font-weight: 600;
//           margin-bottom: 0.5rem;
//         }

//         .achievement-description {
//           color: rgba(255, 255, 255, 0.7);
//           font-size: 0.9rem;
//           line-height: 1.5;
//           margin: 0;
//         }

//         .settings-content {
//           padding: 1rem 0;
//         }

//         .settings-sections {
//           display: flex;
//           flex-direction: column;
//           gap: 2rem;
//         }

//         .settings-section h3 {
//           color: white;
//           font-size: 1.25rem;
//           font-weight: 600;
//           margin-bottom: 1rem;
//         }

//         .setting-item {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           padding: 1rem;
//           background: rgba(255, 255, 255, 0.05);
//           border: 1px solid rgba(255, 255, 255, 0.1);
//           border-radius: 12px;
//           margin-bottom: 1rem;
//           transition: all 0.3s ease;
//         }

//         .setting-item:hover {
//           background: rgba(255, 255, 255, 0.1);
//         }

//         .setting-info {
//           display: flex;
//           align-items: center;
//           gap: 1rem;
//           flex: 1;
//         }

//         .setting-info svg {
//           color: rgba(255, 255, 255, 0.7);
//         }

//         .setting-info > div {
//           display: flex;
//           flex-direction: column;
//           gap: 0.25rem;
//         }

//         .setting-title {
//           color: white;
//           font-weight: 500;
//         }

//         .setting-description {
//           color: rgba(255, 255, 255, 0.6);
//           font-size: 0.85rem;
//         }

//         .toggle-btn {
//           padding: 0.5rem 1rem;
//           border: 1px solid rgba(255, 255, 255, 0.3);
//           background: rgba(255, 255, 255, 0.1);
//           color: rgba(255, 255, 255, 0.7);
//           border-radius: 20px;
//           cursor: pointer;
//           transition: all 0.3s ease;
//           font-size: 0.85rem;
//           font-weight: 500;
//         }

//         .toggle-btn.active {
//           background: linear-gradient(135deg, #10b981, #059669);
//           color: white;
//           border-color: #10b981;
//         }

//         .toggle-btn:hover {
//           transform: scale(1.05);
//         }

//         .modal-overlay {
//           position: fixed;
//           top: 0;
//           left: 0;
//           width: 100%;
//           height: 100%;
//           background: rgba(0, 0, 0, 0.8);
//           backdrop-filter: blur(8px);
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           z-index: 1000;
//           animation: fadeIn 0.3s ease;
//         }

//         @keyframes fadeIn {
//           from { opacity: 0; }
//           to { opacity: 1; }
//         }

//         .modal-content {
//           background: rgba(255, 255, 255, 0.95);
//           backdrop-filter: blur(20px);
//           border-radius: 24px;
//           padding: 2rem;
//           width: 90%;
//           max-width: 600px;
//           max-height: 90vh;
//           overflow-y: auto;
//           box-shadow: 0 25px 50px rgba(0, 0, 0, 0.3);
//           position: relative;
//           animation: slideUp 0.4s cubic-bezier(0.23, 1, 0.320, 1);
//         }

//         @keyframes slideUp {
//           from {
//             opacity: 0;
//             transform: translateY(30px);
//           }
//           to {
//             opacity: 1;
//             transform: translateY(0);
//           }
//         }

//         .modal-header {
//           display: flex;
//           justify-content: space-between;
//           align-items: center;
//           margin-bottom: 2rem;
//           padding-bottom: 1rem;
//           border-bottom: 1px solid rgba(0, 0, 0, 0.1);
//         }

//         .modal-header h2 {
//           color: #2d3748;
//           font-size: 1.5rem;
//           font-weight: 700;
//           margin: 0;
//         }

//         .modal-close {
//           width: 40px;
//           height: 40px;
//           border: none;
//           background: rgba(0, 0, 0, 0.1);
//           border-radius: 50%;
//           font-size: 1.5rem;
//           cursor: pointer;
//           display: flex;
//           align-items: center;
//           justify-content: center;
//           transition: all 0.3s ease;
//           color: #718096;
//         }

//         .modal-close:hover {
//           background: rgba(0, 0, 0, 0.2);
//           transform: scale(1.1);
//         }

//         .form-grid {
//           display: grid;
//           grid-template-columns: 1fr 1fr;
//           gap: 1.5rem;
//         }

//         .form-group {
//           display: flex;
//           flex-direction: column;
//           gap: 0.5rem;
//         }

//         .form-group.full-width {
//           grid-column: 1 / -1;
//         }

//         .form-group label {
//           color: #4a5568;
//           font-weight: 600;
//           font-size: 0.9rem;
//           text-transform: uppercase;
//           letter-spacing: 0.5px;
//         }

//         .form-control {
//           padding: 1rem;
//           border: 2px solid #e2e8f0;
//           border-radius: 12px;
//           font-size: 1rem;
//           background: white;
//           color: #2d3748;
//           transition: all 0.3s ease;
//         }

//         .form-control:focus {
//           outline: none;
//           border-color: #667eea;
//           box-shadow: 0 0 0 3px rgba(102, 126, 234, 0.1);
//         }

//         .form-control:hover {
//           border-color: #cbd5e0;
//         }

//         textarea.form-control {
//           resize: vertical;
//           min-height: 80px;
//         }

//         .modal-actions {
//           display: flex;
//           gap: 1rem;
//           margin-top: 2rem;
//           padding-top: 2rem;
//           border-top: 1px solid rgba(0, 0, 0, 0.1);
//         }

//         .btn-save {
//           flex: 1;
//           padding: 1rem 2rem;
//           background: linear-gradient(135deg, #667eea 0%, #764ba2 100%);
//           border: none;
//           border-radius: 12px;
//           color: white;
//           font-size: 1rem;
//           font-weight: 600;
//           cursor: pointer;
//           transition: all 0.3s ease;
//           box-shadow: 0 8px 25px rgba(102, 126, 234, 0.3);
//         }

//         .btn-save:hover {
//           transform: translateY(-2px);
//           box-shadow: 0 12px 30px rgba(102, 126, 234, 0.4);
//         }

//         .btn-cancel {
//           flex: 1;
//           padding: 1rem 2rem;
//           background: #f7fafc;
//           border: 2px solid #e2e8f0;
//           border-radius: 12px;
//           color: #4a5568;
//           font-size: 1rem;
//           font-weight: 600;
//           cursor: pointer;
//           transition: all 0.3s ease;
//         }

//         .btn-cancel:hover {
//           background: #edf2f7;
//           border-color: #cbd5e0;
//           transform: translateY(-1px);
//         }

//         .custom-alert {
//           position: fixed;
//           top: 20px;
//           right: 20px;
//           padding: 1rem 1.5rem;
//           border-radius: 12px;
//           color: white;
//           font-weight: 600;
//           box-shadow: 0 8px 25px rgba(0, 0, 0, 0.2);
//           opacity: 0;
//           animation: slideInAlert 3s ease-in-out forwards;
//           z-index: 9999;
//         }

//         @keyframes slideInAlert {
//           0% { opacity: 0; transform: translateX(100px); }
//           10% { opacity: 1; transform: translateX(0); }
//           90% { opacity: 1; transform: translateX(0); }
//           100% { opacity: 0; transform: translateX(100px); }
//         }

//         .custom-alert.success {
//           background: linear-gradient(135deg, #10b981, #059669);
//         }

//         .custom-alert.error {
//           background: linear-gradient(135deg, #ef4444, #dc2626);
//         }

//         .profile-loading {
//           display: flex;
//           flex-direction: column;
//           align-items: center;
//           justify-content: center;
//           min-height: 100vh;
//           gap: 2rem;
//           color: white;
//         }

//         .loading-spinner {
//           width: 60px;
//           height: 60px;
//           border: 4px solid rgba(255, 255, 255, 0.3);
//           border-top: 4px solid white;
//           border-radius: 50%;
//           animation: spin 1s linear infinite;
//         }

//         @keyframes spin {
//           0% { transform: rotate(0deg); }
//           100% { transform: rotate(360deg); }
//         }

//         @media (max-width: 768px) {
//           .hero-content {
//             flex-direction: column;
//             align-items: center;
//             text-align: center;
//           }

//           .avatar-section {
//             flex-direction: column;
//             align-items: center;
//             text-align: center;
//           }

//           .user-name {
//             font-size: 2rem;
//           }

//           .stats-section {
//             grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
//             gap: 1rem;
//           }

//           .stat-card {
//             padding: 1.5rem;
//           }

//           .tab-navigation {
//             flex-wrap: wrap;
//           }

//           .tab-button {
//             min-width: 120px;
//           }

//           .content-grid {
//             grid-template-columns: 1fr;
//           }

//           .form-grid {
//             grid-template-columns: 1fr;
//           }

//           .achievements-grid {
//             grid-template-columns: 1fr;
//           }

//           .modal-actions {
//             flex-direction: column;
//           }
//         }

//         @media (max-width: 480px) {
//           .advanced-profile-container {
//             margin: 0;
//           }

//           .profile-hero, .stats-section, .tab-navigation, .tab-content {
//             margin: 1rem;
//           }

//           .hero-content {
//             padding: 2rem 1.5rem;
//           }

//           .avatar-image {
//             width: 120px;
//             height: 120px;
//           }

//           .user-name {
//             font-size: 1.75rem;
//           }

//           .stat-card {
//             padding: 1rem;
//           }

//           .tab-content {
//             padding: 1.5rem;
//           }

//           .info-card {
//             padding: 1rem;
//           }

//           .modal-content {
//             margin: 1rem;
//             padding: 1.5rem;
//           }
//         }
//       `}</style>
//     </div>
//   );
// }

// export default Profile;





// =======================================================================================================================================================================


import React, { useState, useEffect } from "react";
import "../assets/css/Profile.css";
import API from '../components/Api';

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
      } catch (err) {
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

  if (loading && !formData.email) {
    return <div className="profileAll">Chargement des données utilisateur...</div>;
  }

  if (error) {
    return <div className="profileAll">Erreur : {error}</div>;
  }

  return (
    <div className="profileAll">
      <div className="profile-container" style={{ paddingTop: "120px" }}>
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
              <img src="" alt="profile" />
              <div>
                <button className="upload-btn">Télécharger une nouvelle photo</button>
                <button className="reset-btn">Réinitialiser</button>
                <p>Formats autorisés : JPG, GIF ou PNG. Taille max : 800Ko</p>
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
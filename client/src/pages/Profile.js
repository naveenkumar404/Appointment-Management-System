import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Profile() {
  const navigate = useNavigate();
  const [profile, setProfile] = useState({ name: '', email: '', phone: '', bio: '' });
  const [edit, setEdit] = useState(false);
  const [message, setMessage] = useState('');
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    fetchProfile();
  }, [navigate]);

  const fetchProfile = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('/api/auth/profile', { 
        headers: { Authorization: token } 
      });
      setProfile(res.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching profile:', err);
      if (err.response?.status === 401) {
        navigate('/login');
      }
      setLoading(false);
    }
  };

  const handleChange = e => {
    setProfile({ ...profile, [e.target.name]: e.target.value });
  };

  const handleSave = async () => {
    setSaving(true);
    try {
      const token = localStorage.getItem('token');
      const res = await axios.put('/api/auth/profile', profile, { 
        headers: { Authorization: token } 
      });
      setProfile(res.data);
      
      // Update localStorage user data
      const userData = JSON.parse(localStorage.getItem('user') || '{}');
      userData.name = res.data.name;
      localStorage.setItem('user', JSON.stringify(userData));
      
      setEdit(false);
      setMessage('Profile updated successfully!');
      setTimeout(() => setMessage(''), 3000);
    } catch (err) {
      console.error('Error updating profile:', err);
      setMessage('Failed to update profile');
    } finally {
      setSaving(false);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  if (loading) {
    return (
      <div className="profile-page">
        <div className="loading-spinner">
          <div className="spinner-large"></div>
          <p>Loading profile...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="profile-page">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <div className="header-left">
            <h1 className="dashboard-logo">📅 Appointment Scheduler</h1>
          </div>
          <div className="header-right">
            <button className="btn-icon" onClick={() => navigate('/dashboard')} title="Dashboard">
              🏠
            </button>
            <button className="btn-icon" onClick={handleLogout} title="Logout">
              🚪
            </button>
          </div>
        </div>
      </header>

      {/* Profile Content */}
      <div className="profile-content">
        <div className="profile-card">
          <div className="profile-header">
            <div className="profile-avatar">
              {profile.name?.charAt(0).toUpperCase()}
            </div>
            <h2>{profile.name}</h2>
            <p className="profile-email">{profile.email}</p>
          </div>

          <div className="profile-body">
            {message && (
              <div className={`profile-message ${message.includes('Failed') ? 'error' : 'success'}`}>
                {message}
              </div>
            )}

            <div className="profile-section">
              <h3>Personal Information</h3>
              
              <div className="profile-field">
                <label>Full Name</label>
                {edit ? (
                  <input
                    type="text"
                    name="name"
                    value={profile.name}
                    onChange={handleChange}
                    className="profile-input"
                  />
                ) : (
                  <div className="profile-value">{profile.name}</div>
                )}
              </div>

              <div className="profile-field">
                <label>Email Address</label>
                <div className="profile-value disabled">{profile.email}</div>
                <small className="field-hint">Email cannot be changed</small>
              </div>

              <div className="profile-field">
                <label>Phone Number</label>
                {edit ? (
                  <input
                    type="tel"
                    name="phone"
                    value={profile.phone || ''}
                    onChange={handleChange}
                    placeholder="Enter your phone number"
                    className="profile-input"
                  />
                ) : (
                  <div className="profile-value">
                    {profile.phone || <span className="not-set">Not set</span>}
                  </div>
                )}
              </div>

              <div className="profile-field">
                <label>Bio</label>
                {edit ? (
                  <textarea
                    name="bio"
                    value={profile.bio || ''}
                    onChange={handleChange}
                    placeholder="Tell us about yourself..."
                    className="profile-textarea"
                    rows="4"
                  />
                ) : (
                  <div className="profile-value">
                    {profile.bio || <span className="not-set">Not set</span>}
                  </div>
                )}
              </div>
            </div>

            <div className="profile-actions">
              {edit ? (
                <>
                  <button 
                    className="btn-primary" 
                    onClick={handleSave}
                    disabled={saving}
                  >
                    {saving ? (
                      <>
                        <span className="spinner"></span>
                        Saving...
                      </>
                    ) : (
                      '💾 Save Changes'
                    )}
                  </button>
                  <button 
                    className="btn-secondary" 
                    onClick={() => {
                      setEdit(false);
                      fetchProfile();
                    }}
                    disabled={saving}
                  >
                    Cancel
                  </button>
                </>
              ) : (
                <button className="btn-primary" onClick={() => setEdit(true)}>
                  ✏️ Edit Profile
                </button>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Profile;

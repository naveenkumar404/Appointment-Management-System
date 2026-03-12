import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const navigate = useNavigate();
  const [appointments, setAppointments] = useState([]);
  const [date, setDate] = useState('');
  const [appointmentType, setAppointmentType] = useState('Consultation');
  const [noteEdits, setNoteEdits] = useState({});
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('all');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [stats, setStats] = useState({ total: 0, confirmed: 0, pending: 0, cancelled: 0 });

  useEffect(() => {
    const token = localStorage.getItem('token');
    if (!token) {
      navigate('/login');
      return;
    }

    const userData = localStorage.getItem('user');
    if (userData) {
      setUser(JSON.parse(userData));
    }

    fetchAppointments();
  }, [navigate]);

  const fetchAppointments = async () => {
    try {
      const token = localStorage.getItem('token');
      const res = await axios.get('/api/appointments/my', { 
        headers: { Authorization: token } 
      });
      setAppointments(res.data);
      calculateStats(res.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching appointments:', err);
      if (err.response?.status === 401) {
        navigate('/login');
      }
      setLoading(false);
    }
  };

  const calculateStats = (data) => {
    const stats = {
      total: data.length,
      confirmed: data.filter(a => a.status === 'confirmed').length,
      pending: data.filter(a => a.status === 'pending' || !a.status).length,
      cancelled: data.filter(a => a.status === 'cancelled').length
    };
    setStats(stats);
  };

  const updateStatus = async (id, status) => {
    try {
      await axios.patch(`/api/appointments/update/${id}`, { status });
      fetchAppointments();
    } catch (err) {
      console.error('Error updating status:', err);
    }
  };

  const handleNoteChange = (id, value) => {
    setNoteEdits({ ...noteEdits, [id]: value });
  };

  const saveNote = async (id) => {
    try {
      await axios.patch(`/api/appointments/update/${id}`, { notes: noteEdits[id] });
      fetchAppointments();
      setNoteEdits({ ...noteEdits, [id]: undefined });
    } catch (err) {
      console.error('Error saving note:', err);
    }
  };

  const handleCreate = async (e) => {
    e.preventDefault();
    try {
      const token = localStorage.getItem('token');
      await axios.post('/api/appointments/create', { 
        date, 
        type: appointmentType 
      }, { 
        headers: { Authorization: token } 
      });
      setDate('');
      setAppointmentType('Consultation');
      setShowCreateModal(false);
      fetchAppointments();
    } catch (err) {
      console.error('Error creating appointment:', err);
      alert('Failed to create appointment. Please try again.');
    }
  };

  const deleteAppointment = async (id) => {
    if (!window.confirm('Are you sure you want to delete this appointment slot?')) {
      return;
    }
    try {
      await axios.delete(`/api/appointments/delete/${id}`);
      fetchAppointments();
    } catch (err) {
      console.error('Error deleting appointment:', err);
      alert('Failed to delete appointment.');
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    navigate('/login');
  };

  const copyBookingLink = () => {
    const userId = user?.id;
    const link = `${window.location.origin}/book/${userId}`;
    navigator.clipboard.writeText(link);
    alert('Booking link copied to clipboard!');
  };

  const filterAppointments = () => {
    if (activeTab === 'all') return appointments;
    if (activeTab === 'upcoming') {
      return appointments.filter(a => 
        new Date(a.date) > new Date() && a.status !== 'cancelled'
      );
    }
    if (activeTab === 'booked') {
      return appointments.filter(a => a.clientName);
    }
    if (activeTab === 'available') {
      return appointments.filter(a => !a.clientName);
    }
    return appointments;
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleString('en-US', {
      weekday: 'short',
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getTypeIcon = (type) => {
    const icons = {
      'Consultation': '💬',
      'Demo': '🎯',
      'Support': '🛠️',
      'Meeting': '🤝',
      'Interview': '👔',
      'Training': '📚',
      'Other': '📋'
    };
    return icons[type] || '📋';
  };

  if (loading) {
    return (
      <div className="dashboard-page">
        <div className="loading-spinner">
          <div className="spinner-large"></div>
          <p>Loading dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="dashboard-page">
      {/* Header */}
      <header className="dashboard-header">
        <div className="header-content">
          <div className="header-left">
            <h1 className="dashboard-logo">📅 Appointment Scheduler</h1>
            <p className="welcome-text">Welcome back, {user?.name}!</p>
          </div>
          <div className="header-right">
            <button className="btn-icon" onClick={() => navigate('/profile')} title="Profile">
              👤
            </button>
            <button className="btn-icon" onClick={handleLogout} title="Logout">
              🚪
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="dashboard-content">
        {/* Stats Cards */}
        <div className="stats-grid">
          <div className="stat-card stat-total">
            <div className="stat-icon">📊</div>
            <div className="stat-info">
              <h3>{stats.total}</h3>
              <p>Total Appointments</p>
            </div>
          </div>
          <div className="stat-card stat-confirmed">
            <div className="stat-icon">✅</div>
            <div className="stat-info">
              <h3>{stats.confirmed}</h3>
              <p>Confirmed</p>
            </div>
          </div>
          <div className="stat-card stat-pending">
            <div className="stat-icon">⏳</div>
            <div className="stat-info">
              <h3>{stats.pending}</h3>
              <p>Pending</p>
            </div>
          </div>
          <div className="stat-card stat-cancelled">
            <div className="stat-icon">❌</div>
            <div className="stat-info">
              <h3>{stats.cancelled}</h3>
              <p>Cancelled</p>
            </div>
          </div>
        </div>

        {/* Action Buttons */}
        <div className="action-bar">
          <button className="btn-primary" onClick={() => setShowCreateModal(true)}>
            ➕ Create New Slot
          </button>
          <button className="btn-secondary" onClick={copyBookingLink}>
            🔗 Copy Booking Link
          </button>
        </div>

        {/* Tabs */}
        <div className="tabs">
          <button 
            className={`tab ${activeTab === 'all' ? 'active' : ''}`}
            onClick={() => setActiveTab('all')}
          >
            All
          </button>
          <button 
            className={`tab ${activeTab === 'upcoming' ? 'active' : ''}`}
            onClick={() => setActiveTab('upcoming')}
          >
            Upcoming
          </button>
          <button 
            className={`tab ${activeTab === 'booked' ? 'active' : ''}`}
            onClick={() => setActiveTab('booked')}
          >
            Booked
          </button>
          <button 
            className={`tab ${activeTab === 'available' ? 'active' : ''}`}
            onClick={() => setActiveTab('available')}
          >
            Available
          </button>
        </div>

        {/* Appointments List */}
        <div className="appointments-list">
          {filterAppointments().length === 0 ? (
            <div className="empty-state">
              <div className="empty-icon">📭</div>
              <h3>No appointments found</h3>
              <p>Create your first appointment slot to get started</p>
            </div>
          ) : (
            filterAppointments().map(appointment => (
              <div key={appointment._id} className="appointment-card">
                <div className="appointment-header">
                  <div className="appointment-date">
                    <span className="date-icon">📅</span>
                    <span>{formatDate(appointment.date)}</span>
                  </div>
                  <div className="header-badges">
                    {appointment.type && (
                      <span className="type-badge">
                        {getTypeIcon(appointment.type)} {appointment.type}
                      </span>
                    )}
                    <span className={`status-badge status-${appointment.status || 'pending'}`}>
                      {appointment.status || 'pending'}
                    </span>
                  </div>
                </div>

                {appointment.clientName ? (
                  <div className="appointment-body">
                    <div className="client-info">
                      <div className="info-row">
                        <span className="info-label">👤 Client:</span>
                        <span className="info-value">{appointment.clientName}</span>
                      </div>
                      <div className="info-row">
                        <span className="info-label">📧 Email:</span>
                        <span className="info-value">{appointment.clientEmail}</span>
                      </div>
                    </div>

                    <div className="appointment-actions">
                      <button 
                        className="btn-confirm"
                        onClick={() => updateStatus(appointment._id, 'confirmed')}
                        disabled={appointment.status === 'confirmed'}
                      >
                        ✓ Confirm
                      </button>
                      <button 
                        className="btn-cancel"
                        onClick={() => updateStatus(appointment._id, 'cancelled')}
                        disabled={appointment.status === 'cancelled'}
                      >
                        ✗ Cancel
                      </button>
                      <button 
                        className="btn-delete"
                        onClick={() => deleteAppointment(appointment._id)}
                      >
                        🗑️ Delete
                      </button>
                    </div>

                    <div className="notes-section">
                      <input
                        type="text"
                        className="note-input"
                        placeholder="Add a note..."
                        value={noteEdits[appointment._id] !== undefined 
                          ? noteEdits[appointment._id] 
                          : (appointment.notes || '')}
                        onChange={e => handleNoteChange(appointment._id, e.target.value)}
                      />
                      <button 
                        className="btn-save-note"
                        onClick={() => saveNote(appointment._id)}
                      >
                        💾 Save
                      </button>
                    </div>
                    {appointment.notes && (
                      <div className="saved-note">
                        <strong>Note:</strong> {appointment.notes}
                      </div>
                    )}
                  </div>
                ) : (
                  <div className="appointment-body">
                    <div className="available-slot">
                      <span className="available-icon">✨</span>
                      <span>Available for booking</span>
                    </div>
                    <div className="appointment-actions">
                      <button 
                        className="btn-delete"
                        onClick={() => deleteAppointment(appointment._id)}
                      >
                        🗑️ Delete Slot
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ))
          )}
        </div>
      </div>

      {/* Create Modal */}
      {showCreateModal && (
        <div className="modal-overlay" onClick={() => setShowCreateModal(false)}>
          <div className="modal-content" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>Create New Appointment Slot</h2>
              <button className="modal-close" onClick={() => setShowCreateModal(false)}>
                ✕
              </button>
            </div>
            <form onSubmit={handleCreate} className="modal-form">
              <div className="form-group">
                <label htmlFor="appointmentType">Appointment Type</label>
                <select
                  id="appointmentType"
                  value={appointmentType}
                  onChange={e => setAppointmentType(e.target.value)}
                  required
                  className="modal-select"
                >
                  <option value="Consultation">💬 Consultation</option>
                  <option value="Demo">🎯 Demo</option>
                  <option value="Support">🛠️ Support</option>
                  <option value="Meeting">🤝 Meeting</option>
                  <option value="Interview">👔 Interview</option>
                  <option value="Training">📚 Training</option>
                  <option value="Other">📋 Other</option>
                </select>
              </div>
              <div className="form-group">
                <label htmlFor="datetime">Select Date & Time</label>
                <input
                  type="datetime-local"
                  id="datetime"
                  value={date}
                  onChange={e => setDate(e.target.value)}
                  required
                  min={new Date().toISOString().slice(0, 16)}
                />
              </div>
              <div className="modal-actions">
                <button type="button" className="btn-secondary" onClick={() => setShowCreateModal(false)}>
                  Cancel
                </button>
                <button type="submit" className="btn-primary">
                  Create Slot
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

export default Dashboard;

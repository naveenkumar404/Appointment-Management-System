import React, { useEffect, useState } from 'react';
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

function AdminDashboard() {
  const navigate = useNavigate();
  const [stats, setStats] = useState(null);
  const [users, setUsers] = useState([]);
  const [appointments, setAppointments] = useState([]);
  const [activityLogs, setActivityLogs] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');
  const [admin, setAdmin] = useState(null);
  const [selectedUser, setSelectedUser] = useState(null);
  const [showUserModal, setShowUserModal] = useState(false);

  useEffect(() => {
    const token = localStorage.getItem('adminToken');
    if (!token) {
      navigate('/admin/login');
      return;
    }

    const adminData = localStorage.getItem('admin');
    if (adminData) {
      setAdmin(JSON.parse(adminData));
    }

    fetchData();
  }, [navigate]);

  const fetchData = async () => {
    try {
      const token = localStorage.getItem('adminToken');
      const headers = { Authorization: token };

      const [statsRes, usersRes, appointmentsRes, logsRes] = await Promise.all([
        axios.get('/api/admin/stats', { headers }),
        axios.get('/api/admin/users', { headers }),
        axios.get('/api/admin/appointments', { headers }),
        axios.get('/api/admin/activity-logs', { headers })
      ]);

      setStats(statsRes.data);
      setUsers(usersRes.data);
      setAppointments(appointmentsRes.data);
      setActivityLogs(logsRes.data);
      setLoading(false);
    } catch (err) {
      console.error('Error fetching data:', err);
      if (err.response?.status === 401 || err.response?.status === 403) {
        navigate('/admin/login');
      }
      setLoading(false);
    }
  };

  const handleBlockUser = async (userId) => {
    if (!window.confirm('Are you sure you want to block/unblock this user?')) return;
    
    try {
      const token = localStorage.getItem('adminToken');
      await axios.patch(`/api/admin/users/${userId}/block`, {}, {
        headers: { Authorization: token }
      });
      fetchData();
    } catch (err) {
      console.error('Error blocking user:', err);
      alert('Failed to block/unblock user');
    }
  };

  const handleDeleteUser = async (userId) => {
    if (!window.confirm('Are you sure you want to delete this user? This will also delete all their appointments.')) return;
    
    try {
      const token = localStorage.getItem('adminToken');
      await axios.delete(`/api/admin/users/${userId}`, {
        headers: { Authorization: token }
      });
      fetchData();
    } catch (err) {
      console.error('Error deleting user:', err);
      alert('Failed to delete user');
    }
  };

  const handleUpdateAppointmentStatus = async (appointmentId, status) => {
    try {
      const token = localStorage.getItem('adminToken');
      await axios.patch(`/api/admin/appointments/${appointmentId}/status`, 
        { status },
        { headers: { Authorization: token }}
      );
      fetchData();
    } catch (err) {
      console.error('Error updating appointment:', err);
      alert('Failed to update appointment');
    }
  };

  const handleDeleteAppointment = async (appointmentId) => {
    if (!window.confirm('Are you sure you want to delete this appointment?')) return;
    
    try {
      const token = localStorage.getItem('adminToken');
      await axios.delete(`/api/admin/appointments/${appointmentId}`, {
        headers: { Authorization: token }
      });
      fetchData();
    } catch (err) {
      console.error('Error deleting appointment:', err);
      alert('Failed to delete appointment');
    }
  };

  const viewUserDetails = async (userId) => {
    try {
      const token = localStorage.getItem('adminToken');
      const res = await axios.get(`/api/admin/users/${userId}`, {
        headers: { Authorization: token }
      });
      setSelectedUser(res.data);
      setShowUserModal(true);
    } catch (err) {
      console.error('Error fetching user details:', err);
    }
  };

  const handleLogout = () => {
    localStorage.removeItem('adminToken');
    localStorage.removeItem('admin');
    navigate('/admin/login');
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  if (loading) {
    return (
      <div className="admin-page">
        <div className="loading-spinner">
          <div className="spinner-large"></div>
          <p>Loading admin dashboard...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="admin-page">
      {/* Header */}
      <header className="admin-header">
        <div className="header-content">
          <div className="header-left">
            <h1 className="admin-logo">🔐 Admin Panel</h1>
            <p className="welcome-text">Welcome, {admin?.name}!</p>
          </div>
          <div className="header-right">
            <button className="btn-icon" onClick={handleLogout} title="Logout">
              🚪
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <div className="admin-content">
        {/* Stats Overview */}
        {activeTab === 'overview' && stats && (
          <>
            <h2 className="section-title">Dashboard Overview</h2>
            <div className="stats-grid">
              <div className="stat-card stat-total">
                <div className="stat-icon">👥</div>
                <div className="stat-info">
                  <h3>{stats.users.total}</h3>
                  <p>Total Users</p>
                </div>
              </div>
              <div className="stat-card stat-confirmed">
                <div className="stat-icon">✅</div>
                <div className="stat-info">
                  <h3>{stats.users.active}</h3>
                  <p>Active Users</p>
                </div>
              </div>
              <div className="stat-card stat-cancelled">
                <div className="stat-icon">🚫</div>
                <div className="stat-info">
                  <h3>{stats.users.blocked}</h3>
                  <p>Blocked Users</p>
                </div>
              </div>
              <div className="stat-card stat-pending">
                <div className="stat-icon">📅</div>
                <div className="stat-info">
                  <h3>{stats.appointments.total}</h3>
                  <p>Total Appointments</p>
                </div>
              </div>
            </div>

            <div className="stats-grid">
              <div className="stat-card">
                <div className="stat-icon">⏳</div>
                <div className="stat-info">
                  <h3>{stats.appointments.pending}</h3>
                  <p>Pending</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">✓</div>
                <div className="stat-info">
                  <h3>{stats.appointments.confirmed}</h3>
                  <p>Confirmed</p>
                </div>
              </div>
              <div className="stat-card">
                <div className="stat-icon">✗</div>
                <div className="stat-info">
                  <h3>{stats.appointments.cancelled}</h3>
                  <p>Cancelled</p>
                </div>
              </div>
            </div>

            {/* Recent Activity */}
            <div className="activity-section">
              <h3>Recent Admin Activity</h3>
              <div className="activity-list">
                {activityLogs.slice(0, 10).map((log) => (
                  <div key={log._id} className="activity-item">
                    <div className="activity-icon">
                      {log.action === 'delete' && '🗑️'}
                      {log.action === 'block' && '🚫'}
                      {log.action === 'unblock' && '✅'}
                      {log.action === 'update' && '✏️'}
                      {log.action === 'approve' && '👍'}
                    </div>
                    <div className="activity-details">
                      <p className="activity-text">
                        <strong>{log.admin?.name}</strong> {log.action}d {log.targetType}: {log.targetName}
                      </p>
                      <p className="activity-time">{formatDate(log.timestamp)}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </>
        )}

        {/* Tabs */}
        <div className="admin-tabs">
          <button 
            className={`tab ${activeTab === 'overview' ? 'active' : ''}`}
            onClick={() => setActiveTab('overview')}
          >
            📊 Overview
          </button>
          <button 
            className={`tab ${activeTab === 'users' ? 'active' : ''}`}
            onClick={() => setActiveTab('users')}
          >
            👥 Users ({users.length})
          </button>
          <button 
            className={`tab ${activeTab === 'appointments' ? 'active' : ''}`}
            onClick={() => setActiveTab('appointments')}
          >
            📅 Appointments ({appointments.length})
          </button>
          <button 
            className={`tab ${activeTab === 'logs' ? 'active' : ''}`}
            onClick={() => setActiveTab('logs')}
          >
            📋 Activity Logs
          </button>
        </div>

        {/* Users Tab */}
        {activeTab === 'users' && (
          <div className="admin-table-container">
            <h2 className="section-title">User Management</h2>
            <div className="table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>Name</th>
                    <th>Email</th>
                    <th>Phone</th>
                    <th>Status</th>
                    <th>Joined</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {users.map((user) => (
                    <tr key={user._id}>
                      <td>{user.name}</td>
                      <td>{user.email}</td>
                      <td>{user.phone || 'N/A'}</td>
                      <td>
                        <span className={`status-badge ${user.isBlocked ? 'status-cancelled' : 'status-confirmed'}`}>
                          {user.isBlocked ? 'Blocked' : 'Active'}
                        </span>
                      </td>
                      <td>{formatDate(user.createdAt)}</td>
                      <td>
                        <div className="table-actions">
                          <button 
                            className="btn-table btn-view"
                            onClick={() => viewUserDetails(user._id)}
                            title="View Details"
                          >
                            👁️
                          </button>
                          <button 
                            className={`btn-table ${user.isBlocked ? 'btn-unblock' : 'btn-block'}`}
                            onClick={() => handleBlockUser(user._id)}
                            title={user.isBlocked ? 'Unblock' : 'Block'}
                          >
                            {user.isBlocked ? '✅' : '🚫'}
                          </button>
                          <button 
                            className="btn-table btn-delete-table"
                            onClick={() => handleDeleteUser(user._id)}
                            title="Delete"
                          >
                            🗑️
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Appointments Tab */}
        {activeTab === 'appointments' && (
          <div className="admin-table-container">
            <h2 className="section-title">Appointment Management</h2>
            <div className="table-wrapper">
              <table className="admin-table">
                <thead>
                  <tr>
                    <th>User</th>
                    <th>Client</th>
                    <th>Type</th>
                    <th>Date</th>
                    <th>Status</th>
                    <th>Actions</th>
                  </tr>
                </thead>
                <tbody>
                  {appointments.map((apt) => (
                    <tr key={apt._id}>
                      <td>{apt.user?.name || 'Unknown'}</td>
                      <td>{apt.clientName || 'Available'}</td>
                      <td>{apt.type || 'N/A'}</td>
                      <td>{formatDate(apt.date)}</td>
                      <td>
                        <select
                          className={`status-select status-${apt.status}`}
                          value={apt.status}
                          onChange={(e) => handleUpdateAppointmentStatus(apt._id, e.target.value)}
                        >
                          <option value="pending">Pending</option>
                          <option value="confirmed">Confirmed</option>
                          <option value="cancelled">Cancelled</option>
                        </select>
                      </td>
                      <td>
                        <div className="table-actions">
                          <button 
                            className="btn-table btn-delete-table"
                            onClick={() => handleDeleteAppointment(apt._id)}
                            title="Delete"
                          >
                            🗑️
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {/* Activity Logs Tab */}
        {activeTab === 'logs' && (
          <div className="admin-table-container">
            <h2 className="section-title">Activity Logs</h2>
            <div className="activity-list">
              {activityLogs.map((log) => (
                <div key={log._id} className="activity-item-detailed">
                  <div className="activity-header">
                    <div className="activity-icon-large">
                      {log.action === 'delete' && '🗑️'}
                      {log.action === 'block' && '🚫'}
                      {log.action === 'unblock' && '✅'}
                      {log.action === 'update' && '✏️'}
                      {log.action === 'approve' && '👍'}
                    </div>
                    <div className="activity-info">
                      <p className="activity-admin">{log.admin?.name} ({log.admin?.email})</p>
                      <p className="activity-time">{formatDate(log.timestamp)}</p>
                    </div>
                  </div>
                  <div className="activity-body">
                    <p><strong>Action:</strong> {log.action}</p>
                    <p><strong>Target:</strong> {log.targetType} - {log.targetName}</p>
                    {log.details && <p><strong>Details:</strong> {log.details}</p>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </div>

      {/* User Details Modal */}
      {showUserModal && selectedUser && (
        <div className="modal-overlay" onClick={() => setShowUserModal(false)}>
          <div className="modal-content modal-large" onClick={e => e.stopPropagation()}>
            <div className="modal-header">
              <h2>User Details</h2>
              <button className="modal-close" onClick={() => setShowUserModal(false)}>
                ✕
              </button>
            </div>
            <div className="modal-body">
              <div className="user-details">
                <div className="detail-row">
                  <strong>Name:</strong> {selectedUser.user.name}
                </div>
                <div className="detail-row">
                  <strong>Email:</strong> {selectedUser.user.email}
                </div>
                <div className="detail-row">
                  <strong>Phone:</strong> {selectedUser.user.phone || 'N/A'}
                </div>
                <div className="detail-row">
                  <strong>Bio:</strong> {selectedUser.user.bio || 'N/A'}
                </div>
                <div className="detail-row">
                  <strong>Status:</strong> 
                  <span className={`status-badge ${selectedUser.user.isBlocked ? 'status-cancelled' : 'status-confirmed'}`}>
                    {selectedUser.user.isBlocked ? 'Blocked' : 'Active'}
                  </span>
                </div>
                <div className="detail-row">
                  <strong>Joined:</strong> {formatDate(selectedUser.user.createdAt)}
                </div>
              </div>

              <h3 style={{marginTop: '2rem', marginBottom: '1rem'}}>User's Appointments ({selectedUser.appointments.length})</h3>
              <div className="appointments-list">
                {selectedUser.appointments.map((apt) => (
                  <div key={apt._id} className="appointment-card-small">
                    <div><strong>Date:</strong> {formatDate(apt.date)}</div>
                    <div><strong>Type:</strong> {apt.type || 'N/A'}</div>
                    <div><strong>Status:</strong> <span className={`status-badge status-${apt.status}`}>{apt.status}</span></div>
                    {apt.clientName && <div><strong>Client:</strong> {apt.clientName}</div>}
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default AdminDashboard;

import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { bookingsAPI, servicesAPI } from '../services/api';
import { useAuth } from '../contexts/AuthContext';
import './AdminDashboard.css';

const AdminDashboard = () => {
  const [bookings, setBookings] = useState([]);
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('bookings');
  const [statusFilter, setStatusFilter] = useState('all');
  const [dateFilter, setDateFilter] = useState('all');
  const navigate = useNavigate();
  const { logout, adminUser } = useAuth();

  const handleLogout = () => {
    if (window.confirm('Are you sure you want to logout?')) {
      logout();
      navigate('/admin/login');
    }
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [bookingsResponse, servicesResponse] = await Promise.all([
          bookingsAPI.getAll(),
          servicesAPI.getAll()
        ]);
        setBookings(bookingsResponse.data);
        setServices(servicesResponse.data);
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  const handleStatusUpdate = async (bookingId, newStatus) => {
    try {
      await bookingsAPI.updateStatus(bookingId, newStatus);
      setBookings(bookings.map(booking => 
        booking.id === bookingId ? { ...booking, status: newStatus } : booking
      ));
    } catch (error) {
      console.error('Error updating booking status:', error);
    }
  };

  const handleDeleteBooking = async (bookingId) => {
    if (window.confirm('Are you sure you want to delete this booking?')) {
      try {
        await bookingsAPI.delete(bookingId);
        setBookings(bookings.filter(booking => booking.id !== bookingId));
      } catch (error) {
        console.error('Error deleting booking:', error);
      }
    }
  };

  const filteredBookings = bookings.filter(booking => {
    if (statusFilter !== 'all' && booking.status !== statusFilter) return false;
    
    if (dateFilter === 'today') {
      const today = new Date().toISOString().split('T')[0];
      return booking.bookingDate === today;
    }
    if (dateFilter === 'upcoming') {
      const today = new Date().toISOString().split('T')[0];
      return booking.bookingDate >= today;
    }
    if (dateFilter === 'past') {
      const today = new Date().toISOString().split('T')[0];
      return booking.bookingDate < today;
    }
    
    return true;
  });

  const getStatusBadgeClass = (status) => {
    switch (status) {
      case 'confirmed': return 'status-confirmed';
      case 'pending': return 'status-pending';
      case 'completed': return 'status-completed';
      case 'cancelled': return 'status-cancelled';
      default: return 'status-pending';
    }
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('en-US', {
      year: 'numeric',
      month: 'short',
      day: 'numeric'
    });
  };

  const formatTime = (timeString) => {
    return new Date(`2000-01-01T${timeString}`).toLocaleTimeString('en-US', {
      hour: 'numeric',
      minute: '2-digit',
      hour12: true
    });
  };

  if (loading) {
    return <div className="loading">Loading admin dashboard...</div>;
  }

  return (
    <div className="admin-dashboard">
      <div className="admin-header">
        <div className="container">
          <div className="admin-header-content">
            <div className="admin-title">
              <h1>Admin Dashboard</h1>
              <p>Manage bookings and services</p>
            </div>
            <div className="admin-user-info">
              <span className="welcome-text">Welcome, {adminUser?.username || 'Admin'}</span>
              <button onClick={handleLogout} className="logout-btn">
                Logout
              </button>
            </div>
          </div>
        </div>
      </div>

      <div className="admin-content">
        <div className="container">
          <div className="admin-tabs">
            <button 
              className={`tab-button ${activeTab === 'bookings' ? 'active' : ''}`}
              onClick={() => setActiveTab('bookings')}
            >
              Bookings ({bookings.length})
            </button>
            <button 
              className={`tab-button ${activeTab === 'overview' ? 'active' : ''}`}
              onClick={() => setActiveTab('overview')}
            >
              Overview
            </button>
          </div>

          {activeTab === 'overview' && (
            <div className="overview-section">
              <div className="stats-grid">
                <div className="stat-card">
                  <h3>Total Bookings</h3>
                  <div className="stat-number">{bookings.length}</div>
                </div>
                <div className="stat-card">
                  <h3>Pending</h3>
                  <div className="stat-number pending">
                    {bookings.filter(b => b.status === 'pending').length}
                  </div>
                </div>
                <div className="stat-card">
                  <h3>Confirmed</h3>
                  <div className="stat-number confirmed">
                    {bookings.filter(b => b.status === 'confirmed').length}
                  </div>
                </div>
                <div className="stat-card">
                  <h3>Completed</h3>
                  <div className="stat-number completed">
                    {bookings.filter(b => b.status === 'completed').length}
                  </div>
                </div>
              </div>

              <div className="services-overview">
                <h3>Services Overview</h3>
                <div className="services-list">
                  {services.map(service => (
                    <div key={service.id} className="service-item">
                      <span className="service-name">{service.name}</span>
                      <span className="service-price">${service.price}</span>
                      <span className="service-bookings">
                        {bookings.filter(b => b.serviceId === service.id).length} bookings
                      </span>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}

          {activeTab === 'bookings' && (
            <div className="bookings-section">
              <div className="filters">
                <div className="filter-group">
                  <label>Status:</label>
                  <select 
                    value={statusFilter} 
                    onChange={(e) => setStatusFilter(e.target.value)}
                    className="filter-select"
                  >
                    <option value="all">All Status</option>
                    <option value="pending">Pending</option>
                    <option value="confirmed">Confirmed</option>
                    <option value="completed">Completed</option>
                    <option value="cancelled">Cancelled</option>
                  </select>
                </div>
                <div className="filter-group">
                  <label>Date:</label>
                  <select 
                    value={dateFilter} 
                    onChange={(e) => setDateFilter(e.target.value)}
                    className="filter-select"
                  >
                    <option value="all">All Dates</option>
                    <option value="today">Today</option>
                    <option value="upcoming">Upcoming</option>
                    <option value="past">Past</option>
                  </select>
                </div>
              </div>

              <div className="bookings-table-container">
                <table className="bookings-table">
                  <thead>
                    <tr>
                      <th>ID</th>
                      <th>Service</th>
                      <th>Date & Time</th>
                      <th>Pet Info</th>
                      <th>Status</th>
                      <th>Notes</th>
                      <th>Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {filteredBookings.map(booking => {
                      const service = services.find(s => s.id === booking.serviceId);
                      return (
                        <tr key={booking.id}>
                          <td>#{booking.id}</td>
                          <td>
                            <div className="service-info">
                              <div className="service-name">{service?.name || 'Unknown Service'}</div>
                              <div className="service-price">${service?.price || 'N/A'}</div>
                            </div>
                          </td>
                          <td>
                            <div className="datetime-info">
                              <div className="date">{formatDate(booking.bookingDate)}</div>
                              <div className="time">{formatTime(booking.bookingTime)}</div>
                            </div>
                          </td>
                          <td>
                            <div className="pet-info">
                              <div className="pet-name">Pet ID: {booking.petId}</div>
                              <div className="owner-name">User ID: {booking.userId}</div>
                            </div>
                          </td>
                          <td>
                            <span className={`status-badge ${getStatusBadgeClass(booking.status)}`}>
                              {booking.status || 'pending'}
                            </span>
                          </td>
                          <td>
                            <div className="notes-cell">
                              {booking.notes ? booking.notes.substring(0, 50) + (booking.notes.length > 50 ? '...' : '') : 'No notes'}
                            </div>
                          </td>
                          <td>
                            <div className="actions">
                              <select 
                                value={booking.status || 'pending'}
                                onChange={(e) => handleStatusUpdate(booking.id, e.target.value)}
                                className="status-select"
                              >
                                <option value="pending">Pending</option>
                                <option value="confirmed">Confirmed</option>
                                <option value="completed">Completed</option>
                                <option value="cancelled">Cancelled</option>
                              </select>
                              <button 
                                onClick={() => handleDeleteBooking(booking.id)}
                                className="delete-btn"
                                title="Delete booking"
                              >
                                🗑️
                              </button>
                            </div>
                          </td>
                        </tr>
                      );
                    })}
                  </tbody>
                </table>

                {filteredBookings.length === 0 && (
                  <div className="no-bookings">
                    <p>No bookings found matching the selected filters.</p>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;

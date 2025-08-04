import { useState, useEffect } from 'react';
import { servicesAPI, bookingsAPI } from '../services/api';
import './Booking.css';

const Booking = () => {
  const [services, setServices] = useState([]);
  const [formData, setFormData] = useState({
    petType: '',
    petName: '',
    serviceId: '',
    bookingDate: '',
    bookingTime: '',
    ownerName: '',
    ownerEmail: '',
    ownerPhone: '',
    notes: ''
  });
  const [loading, setLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitStatus, setSubmitStatus] = useState(null);

  useEffect(() => {
    const fetchServices = async () => {
      try {
        console.log('Fetching services...');
        const response = await servicesAPI.getAll();
        console.log('Services response:', response.data);
        setServices(response.data);
      } catch (error) {
        console.error('Error fetching services:', error);
        setServices([]); // Set empty array as fallback
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, []);

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsSubmitting(true);
    setSubmitStatus(null);

    try {
      console.log('Submitting booking form...');
      
      // Validate required fields
      if (!formData.serviceId || !formData.petName || !formData.petType || 
          !formData.bookingDate || !formData.bookingTime || 
          !formData.ownerName || !formData.ownerEmail) {
        setSubmitStatus('error');
        alert('Please fill in all required fields.');
        return;
      }

      // In a real app, you'd handle user creation/authentication first
      const bookingData = {
        serviceId: formData.serviceId,
        bookingDate: formData.bookingDate,
        bookingTime: formData.bookingTime,
        notes: formData.notes,
        ownerName: formData.ownerName,
        ownerEmail: formData.ownerEmail,
        ownerPhone: formData.ownerPhone,
        petName: formData.petName,
        petType: formData.petType
      };

      console.log('Booking data:', bookingData);
      const response = await bookingsAPI.create(bookingData);
      console.log('Booking response:', response);
      
      setSubmitStatus('success');
      setFormData({
        petType: '',
        petName: '',
        serviceId: '',
        bookingDate: '',
        bookingTime: '',
        ownerName: '',
        ownerEmail: '',
        ownerPhone: '',
        notes: ''
      });
    } catch (error) {
      console.error('Error creating booking:', error);
      setSubmitStatus('error');
    } finally {
      setIsSubmitting(false);
    }
  };

  if (loading) {
    return <div className="loading">Loading booking form...</div>;
  }

  return (
    <div className="booking-page">
      <section className="booking-hero">
        <div className="container">
          <h1>Book a Service</h1>
          <p>Schedule professional pet care for your furry friend</p>
        </div>
      </section>

      <section className="booking-content">
        <div className="container">
          <div className="booking-form-container">
            {submitStatus === 'success' && (
              <div className="alert alert-success" style={{
                backgroundColor: '#d4edda',
                border: '1px solid #c3e6cb',
                color: '#155724',
                padding: '1rem',
                borderRadius: '5px',
                marginBottom: '1rem',
                fontWeight: 'bold'
              }}>
                ✅ Booking request submitted successfully! We'll contact you within 24 hours to confirm.
              </div>
            )}
            
            {submitStatus === 'error' && (
              <div className="alert alert-error" style={{
                backgroundColor: '#f8d7da',
                border: '1px solid #f5c6cb',
                color: '#721c24',
                padding: '1rem',
                borderRadius: '5px',
                marginBottom: '1rem',
                fontWeight: 'bold'
              }}>
                ❌ There was an error submitting your booking. Please try again or call us directly.
              </div>
            )}

            {isSubmitting && (
              <div className="alert alert-info" style={{
                backgroundColor: '#d1ecf1',
                border: '1px solid #bee5eb',
                color: '#0c5460',
                padding: '1rem',
                borderRadius: '5px',
                marginBottom: '1rem',
                fontWeight: 'bold'
              }}>
                ⏳ Submitting your booking request...
              </div>
            )}

            <form onSubmit={handleSubmit} className="booking-form">
              <div className="form-section">
                <h3>Pet Information</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="petName">Pet Name *</label>
                    <input
                      type="text"
                      id="petName"
                      name="petName"
                      value={formData.petName}
                      onChange={handleChange}
                      required
                      className="form-control"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="petType">Pet Type *</label>
                    <select
                      id="petType"
                      name="petType"
                      value={formData.petType}
                      onChange={handleChange}
                      required
                      className="form-control"
                    >
                      <option value="">Select pet type</option>
                      <option value="dog">Dog</option>
                      <option value="cat">Cat</option>
                      <option value="bird">Bird</option>
                      <option value="rabbit">Rabbit</option>
                      <option value="other">Other</option>
                    </select>
                  </div>
                </div>
              </div>

              <div className="form-section">
                <h3>Service Selection</h3>
                <div className="form-group">
                  <label htmlFor="serviceId">Service *</label>
                  <select
                    id="serviceId"
                    name="serviceId"
                    value={formData.serviceId}
                    onChange={handleChange}
                    required
                    className="form-control"
                  >
                    <option value="">Select a service</option>
                    {services && services.length > 0 ? (
                      services.map((service) => (
                        <option key={service.id} value={service.id}>
                          {service.name} - ${service.price}
                        </option>
                      ))
                    ) : (
                      <option value="" disabled>No services available</option>
                    )}
                  </select>
                  {services && services.length === 0 && !loading && (
                    <small className="text-muted">
                      No services found. Please contact support.
                    </small>
                  )}
                </div>
              </div>

              <div className="form-section">
                <h3>Schedule</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="bookingDate">Date *</label>
                    <input
                      type="date"
                      id="bookingDate"
                      name="bookingDate"
                      value={formData.bookingDate}
                      onChange={handleChange}
                      required
                      className="form-control"
                      min={new Date().toISOString().split('T')[0]}
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="bookingTime">Time *</label>
                    <input
                      type="time"
                      id="bookingTime"
                      name="bookingTime"
                      value={formData.bookingTime}
                      onChange={handleChange}
                      required
                      className="form-control"
                    />
                  </div>
                </div>
              </div>

              <div className="form-section">
                <h3>Contact Information</h3>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="ownerName">Your Name *</label>
                    <input
                      type="text"
                      id="ownerName"
                      name="ownerName"
                      value={formData.ownerName}
                      onChange={handleChange}
                      required
                      className="form-control"
                    />
                  </div>
                  <div className="form-group">
                    <label htmlFor="ownerEmail">Email *</label>
                    <input
                      type="email"
                      id="ownerEmail"
                      name="ownerEmail"
                      value={formData.ownerEmail}
                      onChange={handleChange}
                      required
                      className="form-control"
                    />
                  </div>
                </div>
                <div className="form-group">
                  <label htmlFor="ownerPhone">Phone Number *</label>
                  <input
                    type="tel"
                    id="ownerPhone"
                    name="ownerPhone"
                    value={formData.ownerPhone}
                    onChange={handleChange}
                    required
                    className="form-control"
                  />
                </div>
              </div>

              <div className="form-section">
                <h3>Additional Notes</h3>
                <div className="form-group">
                  <label htmlFor="notes">Special Instructions</label>
                  <textarea
                    id="notes"
                    name="notes"
                    value={formData.notes}
                    onChange={handleChange}
                    rows="4"
                    className="form-control"
                    placeholder="Any special instructions or information about your pet..."
                  ></textarea>
                </div>
              </div>

              <button
                type="submit"
                disabled={isSubmitting}
                className="btn btn-primary btn-large"
              >
                {isSubmitting ? 'Submitting...' : 'Book Service'}
              </button>
            </form>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Booking;

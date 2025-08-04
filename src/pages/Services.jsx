import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { servicesAPI } from '../services/api';
import './Services.css';

const Services = () => {
  const [services, setServices] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { value: 'all', label: 'All Services' },
    { value: 'walking', label: 'Dog Walking' },
    { value: 'feeding', label: 'Pet Feeding' },
    { value: 'grooming', label: 'Grooming' },
    { value: 'vet_visits', label: 'Vet Visits' },
    { value: 'training', label: 'Training' },
    { value: 'boarding', label: 'Boarding' }
  ];

  useEffect(() => {
    const fetchServices = async () => {
      try {
        let response;
        if (selectedCategory === 'all') {
          response = await servicesAPI.getAll();
        } else {
          response = await servicesAPI.getByCategory(selectedCategory);
        }
        setServices(response.data);
      } catch (error) {
        console.error('Error fetching services:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchServices();
  }, [selectedCategory]);

  const getServiceIcon = (category) => {
    const icons = {
      walking: '🚶‍♂️',
      feeding: '🍽️',
      grooming: '✂️',
      vet_visits: '🏥',
      training: '🎓',
      boarding: '🏠'
    };
    return icons[category] || '🐾';
  };

  if (loading) {
    return <div className="loading">Loading services...</div>;
  }

  return (
    <div className="services-page">
      {/* Hero Section */}
      <section className="services-hero">
        <div className="container">
          <h1>Our Pet Care Services</h1>
          <p>Comprehensive care solutions for your beloved pets</p>
        </div>
      </section>

      {/* Services Content */}
      <section className="services-content">
        <div className="container">
          {/* Category Filter */}
          <div className="category-filter">
            {categories.map((category) => (
              <button
                key={category.value}
                className={`filter-btn ${selectedCategory === category.value ? 'active' : ''}`}
                onClick={() => setSelectedCategory(category.value)}
              >
                {category.label}
              </button>
            ))}
          </div>

          {/* Services Grid */}
          <div className="services-grid">
            {services.map((service) => (
              <div key={service.id} className="service-card">
                <div className="service-header">
                  <div className="service-icon">
                    {getServiceIcon(service.category)}
                  </div>
                  <div className="service-price">
                    ${service.price}
                    <span className="price-duration">
                      /{Math.floor(service.duration / 60)}h {service.duration % 60}m
                    </span>
                  </div>
                </div>
                
                <h3 className="service-title">{service.name}</h3>
                <p className="service-description">{service.description}</p>
                
                <div className="service-details">
                  <div className="detail-item">
                    <span className="detail-label">Duration:</span>
                    <span className="detail-value">
                      {Math.floor(service.duration / 60)}h {service.duration % 60}m
                    </span>
                  </div>
                  <div className="detail-item">
                    <span className="detail-label">Category:</span>
                    <span className="detail-value">{service.category.replace('_', ' ')}</span>
                  </div>
                </div>

                <div className="service-actions">
                  <Link 
                    to="/booking" 
                    state={{ selectedService: service }}
                    className="btn btn-primary"
                  >
                    Book Now
                  </Link>
                  <button className="btn btn-outline">Learn More</button>
                </div>
              </div>
            ))}
          </div>

          {services.length === 0 && (
            <div className="no-services">
              <p>No services found for the selected category.</p>
            </div>
          )}
        </div>
      </section>

      {/* Why Choose Us Section */}
      <section className="why-choose-us">
        <div className="container">
          <h2>Why Choose Paws & Whisker Haven?</h2>
          <div className="features-grid">
            <div className="feature-card">
              <div className="feature-icon">👨‍⚕️</div>
              <h4>Professional Staff</h4>
              <p>All our caregivers are trained, insured, and passionate about pet care.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">📱</div>
              <h4>Real-time Updates</h4>
              <p>Get photo updates and progress reports throughout your pet's care session.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🏆</div>
              <h4>Quality Guarantee</h4>
              <p>We're committed to providing the highest quality care for your furry friends.</p>
            </div>
            <div className="feature-card">
              <div className="feature-icon">🕒</div>
              <h4>Flexible Scheduling</h4>
              <p>Book services that fit your schedule, with same-day and recurring options.</p>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};

export default Services;

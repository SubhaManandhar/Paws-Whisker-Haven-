import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { servicesAPI, testimonialsAPI } from '../services/api';
import './Home.css';

const Home = () => {
  const [featuredServices, setFeaturedServices] = useState([]);
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [servicesResponse, testimonialsResponse] = await Promise.all([
          servicesAPI.getAll(),
          testimonialsAPI.getAll()
        ]);
        
        setFeaturedServices(servicesResponse.data.slice(0, 4));
        setTestimonials(testimonialsResponse.data.slice(0, 3));
      } catch (error) {
        console.error('Error fetching data:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  if (loading) {
    return <div className="loading">Loading...</div>;
  }

  return (
    <div className="home">
      {/* Hero Section */}
      <section className="hero">
        <div className="hero-content">
          <div className="hero-text">
            <h1 className="hero-title">
              Welcome to <span className="brand-name">Paws & Whisker Haven</span>
            </h1>
            <p className="hero-subtitle">
              Your trusted partner in pet care. We provide loving, professional care 
              for your furry friends when you can't be there.
            </p>
            <div className="hero-buttons">
              <Link to="/booking" className="btn btn-primary">
                Book a Service
              </Link>
              <Link to="/services" className="btn btn-secondary">
                View Services
              </Link>
            </div>
          </div>
          <div className="hero-image">
            <img 
              src="https://images.unsplash.com/photo-1601758228041-f3b2795255f1?w=600&h=400&fit=crop" 
              alt="Happy pets with caregiver"
            />
          </div>
        </div>
      </section>

      {/* Services Preview */}
      <section className="services-preview">
        <div className="container">
          <h2 className="section-title">Our Pet Care Services</h2>
          <div className="services-grid">
            {featuredServices.map((service) => (
              <div key={service.id} className="service-card">
                <div className="service-icon">
                  {getServiceIcon(service.category)}
                </div>
                <h3>{service.name}</h3>
                <p>{service.description}</p>
                <div className="service-price">${service.price}</div>
                <Link to="/booking" className="btn btn-outline">
                  Book Now
                </Link>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/services" className="btn btn-primary">
              View All Services
            </Link>
          </div>
        </div>
      </section>

      {/* Testimonials Preview */}
      <section className="testimonials-preview">
        <div className="container">
          <h2 className="section-title">What Our Customers Say</h2>
          <div className="testimonials-grid">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="testimonial-card">
                <div className="stars">
                  {'★'.repeat(testimonial.rating)}
                </div>
                <p className="testimonial-text">"{testimonial.message}"</p>
                <div className="testimonial-author">
                  <strong>{testimonial.authorName}</strong>
                  {testimonial.petName && (
                    <span className="pet-name">- {testimonial.petName}'s Parent</span>
                  )}
                </div>
              </div>
            ))}
          </div>
          <div className="text-center">
            <Link to="/testimonials" className="btn btn-primary">
              Read More Reviews
            </Link>
          </div>
        </div>
      </section>

      {/* Call to Action */}
      <section className="cta">
        <div className="container">
          <div className="cta-content">
            <h2>Ready to Give Your Pet the Best Care?</h2>
            <p>Join thousands of happy pet parents who trust us with their furry family members.</p>
            <Link to="/booking" className="btn btn-primary btn-large">
              Book Your First Service Today
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
};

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

export default Home;

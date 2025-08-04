import { useEffect, useState } from 'react';
import { testimonialsAPI } from '../services/api';
import './Testimonials.css';

const Testimonials = () => {
  const [testimonials, setTestimonials] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    const fetchTestimonials = async () => {
      try {
        const response = await testimonialsAPI.getAll();
        setTestimonials(response.data);
      } catch (error) {
        console.error('Error fetching testimonials:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchTestimonials();
  }, []);

  if (loading) {
    return <div className="loading">Loading testimonials...</div>;
  }

  return (
    <div className="testimonials-page">
      <section className="testimonials-hero">
        <div className="container">
          <h1>What Our Customers Say</h1>
          <p>Real stories from happy pet parents</p>
        </div>
      </section>

      <section className="testimonials-content">
        <div className="container">
          <div className="testimonials-grid">
            {testimonials.map((testimonial) => (
              <div key={testimonial.id} className="testimonial-card">
                <div className="stars">
                  {'★'.repeat(testimonial.rating)}{'☆'.repeat(5 - testimonial.rating)}
                </div>
                <blockquote>"{testimonial.message}"</blockquote>
                <div className="testimonial-author">
                  <strong>{testimonial.authorName}</strong>
                  {testimonial.petName && (
                    <span className="pet-name"> - {testimonial.petName}'s Parent</span>
                  )}
                  {testimonial.serviceUsed && (
                    <div className="service-used">Service: {testimonial.serviceUsed}</div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
};

export default Testimonials;

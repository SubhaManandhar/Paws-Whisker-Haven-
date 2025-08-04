import { useEffect, useState } from 'react';
import { galleryAPI } from '../services/api';
import './Gallery.css';

const Gallery = () => {
  const [galleryItems, setGalleryItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedCategory, setSelectedCategory] = useState('all');

  const categories = [
    { value: 'all', label: 'All Photos' },
    { value: 'dogs', label: 'Dogs' },
    { value: 'cats', label: 'Cats' },
    { value: 'birds', label: 'Birds' },
    { value: 'rabbits', label: 'Rabbits' },
    { value: 'services', label: 'Our Services' }
  ];

  useEffect(() => {
    const fetchGallery = async () => {
      try {
        let response;
        if (selectedCategory === 'all') {
          response = await galleryAPI.getAll();
        } else {
          response = await galleryAPI.getByCategory(selectedCategory);
        }
        setGalleryItems(response.data);
      } catch (error) {
        console.error('Error fetching gallery:', error);
      } finally {
        setLoading(false);
      }
    };

    fetchGallery();
  }, [selectedCategory]);

  if (loading) {
    return <div className="loading">Loading gallery...</div>;
  }

  return (
    <div className="gallery-page">
      <section className="gallery-hero">
        <div className="container">
          <h1>Pet Gallery</h1>
          <p>Beautiful moments captured with our furry friends</p>
        </div>
      </section>

      <section className="gallery-content">
        <div className="container">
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

          <div className="gallery-grid">
            {galleryItems.map((item) => (
              <div key={item.id} className="gallery-item">
                <img src={item.imageUrl} alt={item.altText} />
                <div className="gallery-overlay">
                  <h4>{item.title}</h4>
                  {item.description && <p>{item.description}</p>}
                </div>
              </div>
            ))}
          </div>

          {galleryItems.length === 0 && (
            <div className="no-items">
              <p>No photos found for the selected category.</p>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};

export default Gallery;

import axios from 'axios';

const API_URL = 'http://localhost:3000/api';

const api = axios.create({
  baseURL: API_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Services API
export const servicesAPI = {
  getAll: () => api.get('/services'),
  getByCategory: (category) => api.get(`/services/category/${category}`),
  getById: (id) => api.get(`/services/${id}`),
};

// Bookings API
export const bookingsAPI = {
  getAll: () => api.get('/bookings'),
  getByUser: (userId) => api.get(`/bookings/user/${userId}`),
  create: (bookingData) => api.post('/bookings', bookingData),
  update: (id, bookingData) => api.put(`/bookings/${id}`, bookingData),
  updateStatus: (id, status) => api.patch(`/bookings/${id}/status`, { status }),
  delete: (id) => api.delete(`/bookings/${id}`),
};

// Testimonials API
export const testimonialsAPI = {
  getAll: () => api.get('/testimonials'),
  create: (testimonialData) => api.post('/testimonials', testimonialData),
  update: (id, testimonialData) => api.put(`/testimonials/${id}`, testimonialData),
  delete: (id) => api.delete(`/testimonials/${id}`),
};

// FAQs API
export const faqsAPI = {
  getAll: () => api.get('/faqs'),
  getByCategory: (category) => api.get(`/faqs/category/${category}`),
  create: (faqData) => api.post('/faqs', faqData),
  update: (id, faqData) => api.put(`/faqs/${id}`, faqData),
  delete: (id) => api.delete(`/faqs/${id}`),
};

// Contact API
export const contactAPI = {
  getAll: () => api.get('/contact'),
  submit: (contactData) => api.post('/contact', contactData),
  update: (id, contactData) => api.put(`/contact/${id}`, contactData),
  delete: (id) => api.delete(`/contact/${id}`),
};

// Gallery API
export const galleryAPI = {
  getAll: () => api.get('/gallery'),
  getByCategory: (category) => api.get(`/gallery/category/${category}`),
  create: (galleryData) => api.post('/gallery', galleryData),
  update: (id, galleryData) => api.put(`/gallery/${id}`, galleryData),
  delete: (id) => api.delete(`/gallery/${id}`),
};

// Auth API
export const authAPI = {
  register: (userData) => api.post('/auth/register', userData),
  login: (credentials) => api.post('/auth/login', credentials),
};

export default api;

const express = require('express');
const { Testimonial } = require('../models');

const router = express.Router();

// Get all approved testimonials
router.get('/', async (req, res) => {
  try {
    const testimonials = await Testimonial.findAll({
      where: { 
        isApproved: true,
        isVisible: true 
      },
      order: [['createdAt', 'DESC']]
    });
    res.json(testimonials);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get all testimonials (admin view)
router.get('/admin', async (req, res) => {
  try {
    const testimonials = await Testimonial.findAll({
      order: [['createdAt', 'DESC']]
    });
    res.json(testimonials);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new testimonial
router.post('/', async (req, res) => {
  try {
    const { authorName, authorEmail, message, rating, petName, serviceUsed } = req.body;
    
    const testimonial = await Testimonial.create({
      authorName,
      authorEmail,
      message,
      rating,
      petName,
      serviceUsed
    });

    res.status(201).json(testimonial);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update testimonial (approve/reject)
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { isApproved, isVisible } = req.body;

    const testimonial = await Testimonial.findByPk(id);
    if (!testimonial) {
      return res.status(404).json({ message: 'Testimonial not found' });
    }

    await testimonial.update({ isApproved, isVisible });
    res.json(testimonial);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete testimonial
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const testimonial = await Testimonial.findByPk(id);
    
    if (!testimonial) {
      return res.status(404).json({ message: 'Testimonial not found' });
    }

    await testimonial.destroy();
    res.json({ message: 'Testimonial deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

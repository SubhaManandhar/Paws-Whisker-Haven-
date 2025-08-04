const express = require('express');
const { Service } = require('../models');

const router = express.Router();

// Get all services
router.get('/', async (req, res) => {
  try {
    const services = await Service.findAll({
      where: { isActive: true },
      order: [['name', 'ASC']]
    });
    res.json(services);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get services by category
router.get('/category/:category', async (req, res) => {
  try {
    const { category } = req.params;
    const services = await Service.findAll({
      where: { 
        category,
        isActive: true 
      },
      order: [['name', 'ASC']]
    });
    res.json(services);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get single service
router.get('/:id', async (req, res) => {
  try {
    const service = await Service.findByPk(req.params.id);
    if (!service) {
      return res.status(404).json({ message: 'Service not found' });
    }
    res.json(service);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create service (admin only - simplified for demo)
router.post('/', async (req, res) => {
  try {
    const { name, description, price, duration, category } = req.body;
    const service = await Service.create({
      name,
      description,
      price,
      duration,
      category
    });
    res.status(201).json(service);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

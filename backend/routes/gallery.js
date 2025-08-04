const express = require('express');
const { Gallery } = require('../models');

const router = express.Router();

// Get all visible gallery items
router.get('/', async (req, res) => {
  try {
    const gallery = await Gallery.findAll({
      where: { isVisible: true },
      order: [['order', 'ASC'], ['createdAt', 'DESC']]
    });
    res.json(gallery);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get gallery items by category
router.get('/category/:category', async (req, res) => {
  try {
    const { category } = req.params;
    const gallery = await Gallery.findAll({
      where: { 
        category,
        isVisible: true 
      },
      order: [['order', 'ASC'], ['createdAt', 'DESC']]
    });
    res.json(gallery);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new gallery item
router.post('/', async (req, res) => {
  try {
    const { title, description, imageUrl, altText, category, order } = req.body;
    
    const galleryItem = await Gallery.create({
      title,
      description,
      imageUrl,
      altText,
      category,
      order: order || 0
    });

    res.status(201).json(galleryItem);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update gallery item
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { title, description, imageUrl, altText, category, order, isVisible } = req.body;

    const galleryItem = await Gallery.findByPk(id);
    if (!galleryItem) {
      return res.status(404).json({ message: 'Gallery item not found' });
    }

    await galleryItem.update({ title, description, imageUrl, altText, category, order, isVisible });
    res.json(galleryItem);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete gallery item
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const galleryItem = await Gallery.findByPk(id);
    
    if (!galleryItem) {
      return res.status(404).json({ message: 'Gallery item not found' });
    }

    await galleryItem.destroy();
    res.json({ message: 'Gallery item deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

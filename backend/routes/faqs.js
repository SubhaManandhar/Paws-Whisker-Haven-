const express = require('express');
const { FAQ } = require('../models');

const router = express.Router();

// Get all visible FAQs
router.get('/', async (req, res) => {
  try {
    const faqs = await FAQ.findAll({
      where: { isVisible: true },
      order: [['order', 'ASC'], ['createdAt', 'ASC']]
    });
    res.json(faqs);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get FAQs by category
router.get('/category/:category', async (req, res) => {
  try {
    const { category } = req.params;
    const faqs = await FAQ.findAll({
      where: { 
        category,
        isVisible: true 
      },
      order: [['order', 'ASC'], ['createdAt', 'ASC']]
    });
    res.json(faqs);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Create new FAQ
router.post('/', async (req, res) => {
  try {
    const { question, answer, category, order } = req.body;
    
    const faq = await FAQ.create({
      question,
      answer,
      category,
      order: order || 0
    });

    res.status(201).json(faq);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Update FAQ
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { question, answer, category, order, isVisible } = req.body;

    const faq = await FAQ.findByPk(id);
    if (!faq) {
      return res.status(404).json({ message: 'FAQ not found' });
    }

    await faq.update({ question, answer, category, order, isVisible });
    res.json(faq);
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Delete FAQ
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const faq = await FAQ.findByPk(id);
    
    if (!faq) {
      return res.status(404).json({ message: 'FAQ not found' });
    }

    await faq.destroy();
    res.json({ message: 'FAQ deleted successfully' });
  } catch (error) {
    console.error(error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;

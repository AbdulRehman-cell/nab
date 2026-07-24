const express = require('express');
const router = express.Router();
const Testimonial = require('../models/Testimonial');

// GET /api/testimonials - List all testimonials
router.get('/', async (req, res) => {
  try {
    const testimonials = await Testimonial.find({});
    res.json(testimonials);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch testimonials.' });
  }
});

// GET /api/testimonials/:id - Get a single testimonial
router.get('/:id', async (req, res) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id);
    if (!testimonial) {
      return res.status(404).json({ error: 'Testimonial not found.' });
    }
    res.json(testimonial);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(404).json({ error: 'Testimonial not found.' });
    }
    res.status(500).json({ error: 'Failed to fetch testimonial.' });
  }
});

// POST /api/testimonials - Create a new testimonial
router.post('/', async (req, res) => {
  try {
    const { author, text, avatarUrl } = req.body;
    if (!author || typeof author !== 'string' || !text || typeof text !== 'string') {
      return res.status(400).json({ error: 'Author and text are required.' });
    }
    const testimonial = new Testimonial({
      author,
      text,
      avatarUrl: avatarUrl || ''
    });
    await testimonial.save();
    res.status(201).json(testimonial);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create testimonial.' });
  }
});

// PUT /api/testimonials/:id - Update a testimonial
router.put('/:id', async (req, res) => {
  try {
    const { author, text, avatarUrl } = req.body;
    // Validation
    if (
      (author && typeof author !== 'string') ||
      (text && typeof text !== 'string') ||
      (avatarUrl && typeof avatarUrl !== 'string')
    ) {
      return res.status(400).json({ error: 'Invalid data.' });
    }
    const testimonial = await Testimonial.findById(req.params.id);
    if (!testimonial) {
      return res.status(404).json({ error: 'Testimonial not found.' });
    }
    // Update fields
    if (author !== undefined) testimonial.author = author;
    if (text !== undefined) testimonial.text = text;
    if (avatarUrl !== undefined) testimonial.avatarUrl = avatarUrl;

    await testimonial.save();
    res.json(testimonial);
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(404).json({ error: 'Testimonial not found.' });
    }
    res.status(500).json({ error: 'Failed to update testimonial.' });
  }
});

// DELETE /api/testimonials/:id - Delete a testimonial
router.delete('/:id', async (req, res) => {
  try {
    const testimonial = await Testimonial.findById(req.params.id);
    if (!testimonial) {
      return res.status(404).json({ error: 'Testimonial not found.' });
    }
    await Testimonial.deleteOne({ _id: req.params.id });
    res.json({ message: 'Testimonial deleted.' });
  } catch (err) {
    if (err.name === 'CastError') {
      return res.status(404).json({ error: 'Testimonial not found.' });
    }
    res.status(500).json({ error: 'Failed to delete testimonial.' });
  }
});

module.exports = router;
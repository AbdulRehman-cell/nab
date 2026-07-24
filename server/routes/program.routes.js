const express = require('express');
const router = express.Router();
const mongoose = require('mongoose');
const Program = require('../models/Program');

// GET /api/programs - list all programs
router.get('/', async (req, res) => {
  try {
    const programs = await Program.find();
    res.json(programs);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch programs.' });
  }
});

// GET /api/programs/:id - get program by ID
router.get('/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(404).json({ error: 'Program not found.' });
    }
    const program = await Program.findById(req.params.id);
    if (!program) {
      return res.status(404).json({ error: 'Program not found.' });
    }
    res.json(program);
  } catch (err) {
    res.status(500).json({ error: 'Failed to fetch program.' });
  }
});

// POST /api/programs - create new program
router.post('/', async (req, res) => {
  const { name, description, imageUrl } = req.body;
  if (!name || !description || !imageUrl) {
    return res.status(400).json({ error: 'Name, description and imageUrl are required.' });
  }
  try {
    const program = new Program({ name, description, imageUrl });
    await program.save();
    res.status(201).json(program);
  } catch (err) {
    res.status(500).json({ error: 'Failed to create program.' });
  }
});

// PUT /api/programs/:id - update existing program
router.put('/:id', async (req, res) => {
  const { name, description, imageUrl } = req.body;
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(404).json({ error: 'Program not found.' });
    }
    const program = await Program.findById(req.params.id);
    if (!program) {
      return res.status(404).json({ error: 'Program not found.' });
    }
    if (name) program.name = name;
    if (description) program.description = description;
    if (imageUrl) program.imageUrl = imageUrl;
    await program.save();
    res.json(program);
  } catch (err) {
    res.status(500).json({ error: 'Failed to update program.' });
  }
});

// DELETE /api/programs/:id - delete program
router.delete('/:id', async (req, res) => {
  try {
    if (!mongoose.Types.ObjectId.isValid(req.params.id)) {
      return res.status(404).json({ error: 'Program not found.' });
    }
    const program = await Program.findById(req.params.id);
    if (!program) {
      return res.status(404).json({ error: 'Program not found.' });
    }
    await Program.findByIdAndDelete(req.params.id);
    res.json({ message: 'Program deleted successfully.' });
  } catch (err) {
    res.status(500).json({ error: 'Failed to delete program.' });
  }
});

module.exports = router;
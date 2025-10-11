const express = require('express');
const router = express.Router();
const Paper = require('../models/Paper');

// CREATE paper
router.post('/', async (req, res) => {
  try {
    const newPaper = new Paper(req.body);
    const savedPaper = await newPaper.save();
    res.status(201).json(savedPaper);
  } catch (err) {
    res.status(500).json(err);
  }
});

// READ all papers
router.get('/', async (req, res) => {
  try {
    const papers = await Paper.find();
    res.status(200).json(papers);
  } catch (err) {
    res.status(500).json(err);
  }
});

// READ single paper
router.get('/:id', async (req, res) => {
  try {
    const paper = await Paper.findById(req.params.id);
    res.status(200).json(paper);
  } catch (err) {
    res.status(500).json(err);
  }
});

// UPDATE paper
router.put('/:id', async (req, res) => {
  try {
    const updatedPaper = await Paper.findByIdAndUpdate(req.params.id, req.body, { new: true });
    res.status(200).json(updatedPaper);
  } catch (err) {
    res.status(500).json(err);
  }
});

// DELETE paper
router.delete('/:id', async (req, res) => {
  try {
    await Paper.findByIdAndDelete(req.params.id);
    res.status(200).json({ message: 'Paper deleted' });
  } catch (err) {
    res.status(500).json(err);
  }
});

module.exports = router;

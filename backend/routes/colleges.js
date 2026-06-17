const express = require('express');
const router = express.Router();
const College = require('../models/College');
const staticData = require('../data/colleges');

// Helper: use DB if connected, else static data
const isDbConnected = () => require('mongoose').connection.readyState === 1;

// GET /api/colleges — list all with optional ?state=&type= filters
router.get('/', async (req, res) => {
  try {
    const { state, type } = req.query;
    if (isDbConnected()) {
      const filter = {};
      if (state) filter.state = new RegExp(state, 'i');
      if (type)  filter.type  = new RegExp(type, 'i');
      const colleges = await College.find(filter).select('-years -__v').sort({ overall_placement_rate: -1 });
      return res.json({ success: true, count: colleges.length, data: colleges });
    }
    // Fallback to static data
    let data = staticData;
    if (state) data = data.filter(c => c.state.toLowerCase().includes(state.toLowerCase()));
    if (type)  data = data.filter(c => c.type.toLowerCase().includes(type.toLowerCase()));
    res.json({ success: true, count: data.length, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/colleges/:slug — single college with full year data
router.get('/:slug', async (req, res) => {
  try {
    if (isDbConnected()) {
      const college = await College.findOne({ slug: req.params.slug });
      if (!college) return res.status(404).json({ success: false, error: 'College not found' });
      return res.json({ success: true, data: college });
    }
    const college = staticData.find(c => c.slug === req.params.slug);
    if (!college) return res.status(404).json({ success: false, error: 'College not found' });
    res.json({ success: true, data: college });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// POST /api/colleges — add new college (admin use)
router.post('/', async (req, res) => {
  try {
    if (!isDbConnected()) return res.status(503).json({ success: false, error: 'DB not connected' });
    const college = new College(req.body);
    await college.save();
    res.status(201).json({ success: true, data: college });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

// PUT /api/colleges/:slug — update college
router.put('/:slug', async (req, res) => {
  try {
    if (!isDbConnected()) return res.status(503).json({ success: false, error: 'DB not connected' });
    const college = await College.findOneAndUpdate({ slug: req.params.slug }, req.body, { new: true, runValidators: true });
    if (!college) return res.status(404).json({ success: false, error: 'College not found' });
    res.json({ success: true, data: college });
  } catch (err) {
    res.status(400).json({ success: false, error: err.message });
  }
});

module.exports = router;

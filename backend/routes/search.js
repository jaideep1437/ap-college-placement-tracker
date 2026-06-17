const express = require('express');
const router = express.Router();
const College = require('../models/College');
const staticData = require('../data/colleges');

const isDbConnected = () => require('mongoose').connection.readyState === 1;

// GET /api/search?q=jntu
router.get('/', async (req, res) => {
  try {
    const { q } = req.query;
    if (!q || q.trim().length < 2)
      return res.status(400).json({ success: false, error: 'Query must be at least 2 characters' });

    const query = q.toLowerCase().trim();

    if (isDbConnected()) {
      const results = await College.find({ $text: { $search: query } })
        .select('-__v')
        .limit(10);
      if (results.length > 0) return res.json({ success: true, count: results.length, data: results });
      // fallback regex search
      const regex = new RegExp(query, 'i');
      const regexResults = await College.find({
        $or: [{ college: regex }, { location: regex }, { slug: regex }]
      }).select('-__v').limit(10);
      return res.json({ success: true, count: regexResults.length, data: regexResults });
    }

    // Static data search
    const results = staticData.filter(c => {
      const haystack = `${c.college} ${c.location} ${c.slug} ${c.type}`.toLowerCase();
      return query.split(' ').some(word => word.length > 2 && haystack.includes(word));
    });
    res.json({ success: true, count: results.length, data: results });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;

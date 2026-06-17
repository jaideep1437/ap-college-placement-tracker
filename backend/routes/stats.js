const express = require('express');
const router = express.Router();
const College = require('../models/College');
const staticData = require('../data/colleges');

const isDbConnected = () => require('mongoose').connection.readyState === 1;

// GET /api/stats/summary — overall platform stats
router.get('/summary', async (req, res) => {
  try {
    let data = staticData;
    if (isDbConnected()) {
      data = await College.find().lean();
    }
    const totalColleges = data.length;
    const avgRate = Math.round(data.reduce((s, c) => s + c.overall_placement_rate, 0) / totalColleges);
    const topCollege = data.reduce((a, b) => a.overall_placement_rate > b.overall_placement_rate ? a : b);
    const highestPkg = data.reduce((a, b) => a.highest_package_lpa > b.highest_package_lpa ? a : b);

    res.json({
      success: true,
      data: {
        total_colleges: totalColleges,
        avg_placement_rate: avgRate,
        top_college: topCollege.college,
        highest_package_college: highestPkg.college,
        highest_package_lpa: highestPkg.highest_package_lpa
      }
    });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

// GET /api/stats/compare?slugs=jntu-kakinada,kl-university
router.get('/compare', async (req, res) => {
  try {
    const slugs = (req.query.slugs || '').split(',').map(s => s.trim()).filter(Boolean);
    if (slugs.length < 2) return res.status(400).json({ success: false, error: 'Provide at least 2 college slugs' });

    let data;
    if (isDbConnected()) {
      data = await College.find({ slug: { $in: slugs } }).lean();
    } else {
      data = staticData.filter(c => slugs.includes(c.slug));
    }
    res.json({ success: true, count: data.length, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
});

module.exports = router;

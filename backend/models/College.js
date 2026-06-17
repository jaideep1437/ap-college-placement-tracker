const mongoose = require('mongoose');

const YearDataSchema = new mongoose.Schema({
  year: { type: String, required: true },
  placed: { type: Number, required: true },
  total_eligible: { type: Number, required: true },
  avg_lpa: { type: Number, required: true },
  highest_lpa: { type: Number, required: true },
  top_companies: [{ type: String }]
}, { _id: false });

const CollegeSchema = new mongoose.Schema({
  slug: { type: String, required: true, unique: true, lowercase: true },
  college: { type: String, required: true },
  location: { type: String, required: true },
  state: { type: String, required: true, default: 'Andhra Pradesh' },
  type: {
    type: String,
    enum: ['IIT', 'NIT (Central)', 'State University', 'Deemed', 'Private', 'Central University'],
    required: true
  },
  summary: { type: String },
  overall_placement_rate: { type: Number, min: 0, max: 100 },
  avg_package_lpa: { type: Number },
  highest_package_lpa: { type: Number },
  years: [YearDataSchema],
  top_recruiters: [{ type: String }],
  insight: { type: String },
  logo_url: { type: String, default: '' },
  website: { type: String, default: '' }
}, { timestamps: true });

CollegeSchema.index({ college: 'text', location: 'text', state: 'text' });

module.exports = mongoose.model('College', CollegeSchema);

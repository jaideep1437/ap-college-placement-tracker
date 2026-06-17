// Run once to seed MongoDB: node backend/data/seed.js
require('dotenv').config({ path: '../.env' });
const mongoose = require('mongoose');
const College = require('../models/College');
const colleges = require('./colleges');

async function seed() {
  try {
    await mongoose.connect(process.env.MONGO_URI || 'mongodb://localhost:27017/collegePlacements');
    console.log('Connected to MongoDB');
    await College.deleteMany({});
    console.log('Cleared existing data');
    const inserted = await College.insertMany(colleges);
    console.log(`✅ Seeded ${inserted.length} colleges`);
    process.exit(0);
  } catch (err) {
    console.error('Seed failed:', err.message);
    process.exit(1);
  }
}

seed();

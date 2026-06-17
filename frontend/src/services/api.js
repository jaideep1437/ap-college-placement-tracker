import axios from 'axios';

const API = axios.create({
  baseURL: process.env.REACT_APP_API_URL || '/api',
  timeout: 10000,
});

// ── Colleges ────────────────────────────────────────────────
export const getAllColleges = (filters = {}) =>
  API.get('/colleges', { params: filters }).then(r => r.data);

export const getCollegeBySlug = (slug) =>
  API.get(`/colleges/${slug}`).then(r => r.data);

// ── Search ──────────────────────────────────────────────────
export const searchColleges = (q) =>
  API.get('/search', { params: { q } }).then(r => r.data);

// ── Stats ───────────────────────────────────────────────────
export const getSummaryStats = () =>
  API.get('/stats/summary').then(r => r.data);

export const compareColleges = (slugs = []) =>
  API.get('/stats/compare', { params: { slugs: slugs.join(',') } }).then(r => r.data);

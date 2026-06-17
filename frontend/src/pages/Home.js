import React, { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getAllColleges, getSummaryStats } from '../services/api';
import CollegeCard from '../components/CollegeCard';
import './Home.css';

const QUICK = ['JNTU Kakinada', 'KL University', 'NIT AP', 'GITAM', 'VIT AP'];

export default function Home() {
  const [query, setQuery] = useState('');
  const [colleges, setColleges] = useState([]);
  const [stats, setStats]     = useState(null);
  const [loading, setLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    Promise.all([getAllColleges(), getSummaryStats()])
      .then(([col, st]) => {
        setColleges(col.data || []);
        setStats(st.data);
      })
      .catch(() => {})
      .finally(() => setLoading(false));
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    if (query.trim()) navigate(`/colleges?q=${encodeURIComponent(query.trim())}`);
  };

  const topColleges = colleges.slice(0, 6);

  return (
    <div className="home">
      {/* Hero */}
      <section className="hero">
        <div className="container hero-inner">
          <h1>Find the best college <br /> for your future</h1>
          <p>Explore year-wise placement data, salary trends, and top recruiters<br />for engineering colleges across Andhra Pradesh.</p>
          <form className="search-form" onSubmit={handleSearch}>
            <input
              type="text"
              value={query}
              onChange={e => setQuery(e.target.value)}
              placeholder="Search college name..."
              className="search-input"
            />
            <button type="submit" className="btn btn-primary">Search →</button>
          </form>
          <div className="quick-chips">
            {QUICK.map(q => (
              <span key={q} className="chip" onClick={() => navigate(`/colleges?q=${encodeURIComponent(q)}`)}>{q}</span>
            ))}
          </div>
        </div>
      </section>

      {/* Stats bar */}
      {stats && (
        <section className="stats-bar">
          <div className="container stats-inner">
            <div className="stat-item"><span className="stat-num">{stats.total_colleges}+</span><span className="stat-lbl">Colleges</span></div>
            <div className="stat-item"><span className="stat-num">{stats.avg_placement_rate}%</span><span className="stat-lbl">Avg Placement Rate</span></div>
            <div className="stat-item"><span className="stat-num">₹{stats.highest_package_lpa} Cr</span><span className="stat-lbl">Highest Package</span></div>
            <div className="stat-item"><span className="stat-num">5 Yrs</span><span className="stat-lbl">Data Coverage</span></div>
          </div>
        </section>
      )}

      {/* Top colleges */}
      <section className="top-section">
        <div className="container">
          <div className="section-header">
            <h2>Top Colleges by Placement</h2>
            <a href="/colleges" className="view-all">View all →</a>
          </div>
          {loading ? (
            <div className="loading-spinner"><div className="dot-pulse"><span/><span/><span/></div></div>
          ) : (
            <div className="college-grid">
              {topColleges.map(c => <CollegeCard key={c.slug} college={c} />)}
            </div>
          )}
        </div>
      </section>
    </div>
  );
}

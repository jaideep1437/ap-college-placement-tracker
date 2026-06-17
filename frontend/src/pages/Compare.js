import React, { useState, useEffect } from 'react';
import { compareColleges, getAllColleges } from '../services/api';
import { BarChart, Bar, XAxis, YAxis, CartesianGrid, Tooltip, Legend, ResponsiveContainer } from 'recharts';
import './Compare.css';

const COLORS = ['#185FA5', '#1D9E75', '#BA7517'];

export default function Compare() {
  const [allColleges, setAllColleges] = useState([]);
  const [selected, setSelected]       = useState([]);
  const [result, setResult]           = useState([]);
  const [loading, setLoading]         = useState(false);

  useEffect(() => {
    getAllColleges().then(d => setAllColleges(d.data || []));
  }, []);

  const toggle = (slug) => {
    setSelected(prev =>
      prev.includes(slug) ? prev.filter(s => s !== slug) : prev.length < 3 ? [...prev, slug] : prev
    );
  };

  const handleCompare = async () => {
    if (selected.length < 2) return;
    setLoading(true);
    try {
      const data = await compareColleges(selected);
      setResult(data.data || []);
    } finally {
      setLoading(false);
    }
  };

  // Build chart data: avg package by year
  const chartData = result.length > 0
    ? result[0].years?.map(y => {
        const row = { year: y.year };
        result.forEach(c => {
          const yr = c.years?.find(yy => yy.year === y.year);
          row[c.college] = yr?.avg_lpa || 0;
        });
        return row;
      }).reverse()
    : [];

  return (
    <div className="compare-page">
      <div className="container">
        <h1 className="page-title">Compare Colleges</h1>
        <p className="compare-sub">Select 2–3 colleges to compare side by side</p>

        {/* Selector */}
        <div className="selector-grid">
          {allColleges.map((c, i) => (
            <div
              key={c.slug}
              className={`selector-item ${selected.includes(c.slug) ? 'selected' : ''}`}
              onClick={() => toggle(c.slug)}
            >
              <span className="selector-name">{c.college}</span>
              <span className="selector-rate">{c.overall_placement_rate}%</span>
            </div>
          ))}
        </div>

        <button
          className="btn btn-primary compare-btn"
          onClick={handleCompare}
          disabled={selected.length < 2 || loading}
        >
          {loading ? 'Comparing...' : `Compare ${selected.length} College${selected.length !== 1 ? 's' : ''} →`}
        </button>

        {/* Results */}
        {result.length > 0 && (
          <>
            {/* Side by side stats */}
            <div className="compare-grid" style={{ gridTemplateColumns: `repeat(${result.length}, 1fr)` }}>
              {result.map((c, idx) => (
                <div key={c.slug} className="compare-col card" style={{ borderTop: `3px solid ${COLORS[idx]}` }}>
                  <h3 className="cmp-name">{c.college}</h3>
                  <p className="cmp-loc">{c.location}</p>
                  <div className="cmp-stat"><span>Placement Rate</span><strong style={{color: COLORS[idx]}}>{c.overall_placement_rate}%</strong></div>
                  <div className="cmp-stat"><span>Avg Package</span><strong>₹{c.avg_package_lpa} LPA</strong></div>
                  <div className="cmp-stat"><span>Highest Pkg</span><strong>₹{c.highest_package_lpa} Cr</strong></div>
                  <div className="cmp-stat"><span>Type</span><strong>{c.type}</strong></div>
                  <div className="cmp-stat"><span>2024 Placed</span><strong>{c.years?.[0]?.placed?.toLocaleString()}</strong></div>
                </div>
              ))}
            </div>

            {/* Chart */}
            <div className="card" style={{ marginTop: '1rem' }}>
              <p className="section-title">Avg Package Trend (LPA)</p>
              <ResponsiveContainer width="100%" height={260}>
                <BarChart data={chartData} margin={{ top: 5, right: 10, left: 0, bottom: 5 }}>
                  <CartesianGrid strokeDasharray="3 3" stroke="#E2E8F0" />
                  <XAxis dataKey="year" tick={{ fontSize: 12 }} />
                  <YAxis tick={{ fontSize: 12 }} />
                  <Tooltip />
                  <Legend />
                  {result.map((c, idx) => (
                    <Bar key={c.slug} dataKey={c.college} fill={COLORS[idx]} radius={[4,4,0,0]} />
                  ))}
                </BarChart>
              </ResponsiveContainer>
            </div>
          </>
        )}
      </div>
    </div>
  );
}

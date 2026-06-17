import React, { useState, useEffect } from 'react';
import { useParams, Link } from 'react-router-dom';
import { getCollegeBySlug } from '../services/api';
import { PlacedBarChart, PackageTrendChart } from '../components/PlacementChart';
import './CollegeDetail.css';

export default function CollegeDetail() {
  const { slug } = useParams();
  const [college, setCollege] = useState(null);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('overview');

  useEffect(() => {
    getCollegeBySlug(slug)
      .then(d => setCollege(d.data))
      .catch(() => setCollege(null))
      .finally(() => setLoading(false));
  }, [slug]);

  if (loading) return <div className="loading-spinner container"><div className="dot-pulse"><span/><span/><span/></div></div>;
  if (!college) return <div className="container" style={{padding:'3rem'}}><p>College not found. <Link to="/colleges">← Back</Link></p></div>;

  const latestYear = college.years?.[0];

  return (
    <div className="college-detail">
      <div className="container">
        {/* Back */}
        <Link to="/colleges" className="back-link">← Back to colleges</Link>

        {/* Header */}
        <div className="detail-header card">
          <div className="detail-header-top">
            <div>
              <h1 className="detail-name">{college.college}</h1>
              <p className="detail-meta">📍 {college.location} &nbsp;·&nbsp; {college.type}</p>
              {college.website && <a href={college.website} target="_blank" rel="noreferrer" className="detail-website">🌐 Official Website →</a>}
            </div>
            <div className="detail-rate-badge">
              <span className="rate-num">{college.overall_placement_rate}%</span>
              <span className="rate-lbl">Placed</span>
            </div>
          </div>
          <p className="detail-summary">{college.summary}</p>

          {/* Stat boxes */}
          <div className="detail-stats">
            <div className="dstat"><span className="dstat-lbl">Avg Package</span><span className="dstat-val">₹{college.avg_package_lpa} LPA</span></div>
            <div className="dstat"><span className="dstat-lbl">Highest Package</span><span className="dstat-val primary">₹{college.highest_package_lpa} Cr</span></div>
            {latestYear && <div className="dstat"><span className="dstat-lbl">2024 Placed</span><span className="dstat-val">{latestYear.placed?.toLocaleString()}</span></div>}
            {latestYear && <div className="dstat"><span className="dstat-lbl">2024 Eligible</span><span className="dstat-val">{latestYear.total_eligible?.toLocaleString()}</span></div>}
          </div>
        </div>

        {/* Tabs */}
        <div className="tabs">
          {['overview','charts','recruiters'].map(t => (
            <button key={t} className={`tab ${activeTab === t ? 'active' : ''}`} onClick={() => setActiveTab(t)}>
              {t.charAt(0).toUpperCase() + t.slice(1)}
            </button>
          ))}
        </div>

        {activeTab === 'overview' && (
          <div className="card">
            <p className="section-title">Year-wise Placement Data</p>
            <div className="year-table-wrap">
              <table className="year-table">
                <thead>
                  <tr><th>Year</th><th>Placed</th><th>Eligible</th><th>Rate</th><th>Avg Pkg</th><th>Highest</th><th>Top Companies</th></tr>
                </thead>
                <tbody>
                  {college.years?.map(y => (
                    <tr key={y.year}>
                      <td><strong>{y.year}</strong></td>
                      <td>{y.placed?.toLocaleString()}</td>
                      <td>{y.total_eligible?.toLocaleString()}</td>
                      <td>
                        <div className="rate-bar-wrap">
                          <div className="rate-bar" style={{width: `${Math.round(y.placed/y.total_eligible*100)}%`}}></div>
                          <span>{Math.round(y.placed/y.total_eligible*100)}%</span>
                        </div>
                      </td>
                      <td>₹{y.avg_lpa} LPA</td>
                      <td>₹{y.highest_lpa} Cr</td>
                      <td className="companies-cell">{y.top_companies?.join(', ')}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            {college.insight && (
              <div className="insight-box">💡 {college.insight}</div>
            )}
          </div>
        )}

        {activeTab === 'charts' && college.years && (
          <div className="charts-grid">
            <div className="card">
              <p className="section-title">Students Placed vs Eligible</p>
              <PlacedBarChart years={college.years} />
            </div>
            <div className="card">
              <p className="section-title">Package Trend (LPA)</p>
              <PackageTrendChart years={college.years} />
            </div>
          </div>
        )}

        {activeTab === 'recruiters' && (
          <div className="card">
            <p className="section-title">Top Recruiters</p>
            <div className="recruiters-grid">
              {college.top_recruiters?.map(r => (
                <div key={r} className="recruiter-item">{r}</div>
              ))}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}

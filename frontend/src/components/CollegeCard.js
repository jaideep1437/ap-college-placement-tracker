import React from 'react';
import { Link } from 'react-router-dom';
import './CollegeCard.css';

export default function CollegeCard({ college }) {
  const rateColor =
    college.overall_placement_rate >= 85 ? 'green' :
    college.overall_placement_rate >= 70 ? 'orange' : 'red';

  return (
    <Link to={`/colleges/${college.slug}`} className="college-card-link">
      <div className="college-card-item">
        <div className="college-card-top">
          <div>
            <h3 className="college-card-name">{college.college}</h3>
            <p className="college-card-loc">📍 {college.location}</p>
          </div>
          <span className={`badge badge-${rateColor === 'green' ? 'green' : rateColor === 'orange' ? 'orange' : 'red'}`}>
            {college.overall_placement_rate}% placed
          </span>
        </div>
        <div className="college-card-stats">
          <div className="cc-stat">
            <span className="cc-stat-label">Avg Package</span>
            <span className="cc-stat-value">₹{college.avg_package_lpa} LPA</span>
          </div>
          <div className="cc-stat">
            <span className="cc-stat-label">Highest</span>
            <span className="cc-stat-value">₹{college.highest_package_lpa} Cr</span>
          </div>
          <div className="cc-stat">
            <span className="cc-stat-label">Type</span>
            <span className="cc-stat-value">{college.type}</span>
          </div>
        </div>
      </div>
    </Link>
  );
}
